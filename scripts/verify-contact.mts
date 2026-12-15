import assert from 'node:assert/strict'
import { submitContactForm } from '../app/actions/contact.ts'

// This script runs in its own process. Never contact the provider or use real settings.
let calls = 0
let response: Response | undefined
globalThis.fetch = async () => {
  calls++
  if (!response) throw new Error('Simulated network outage')
  return response
}

const settings = {
  RESEND_API_KEY: 'test-only',
  RESEND_FROM_EMAIL: 'sender@example.org',
  CONTACT_EMAIL: 'recipient@example.org',
}
Object.assign(process.env, settings)

const form = new FormData()
const submit = () => submitContactForm({ success: false, message: '' }, form)
assert.ok((await submit()).errors)
form.set('name', 'Test visitor')
form.set('email', 'visitor@example.org')
form.set('message', 'Test message for the portfolio')
form.set('name', 'Test\r\nVisitor')
assert.ok((await submit()).errors?.name)
form.set('name', 'Test visitor')
form.set('company_website', 'spam')
assert.equal((await submit()).success, false)
form.delete('company_website')

for (const [key, value] of Object.entries(settings)) {
  delete process.env[key]
  assert.equal((await submit()).success, false)
  process.env[key] = value
}
assert.equal(calls, 0)

assert.equal((await submit()).success, false)
response = Response.json({ message: 'Rejected' }, { status: 403 })
assert.equal((await submit()).success, false)
response = Response.json({})
assert.equal((await submit()).success, false)
response = Response.json({ id: 'test-id' })
assert.equal((await submit()).success, true)
assert.equal(calls, 4)
console.log('Contact checks passed for invalid input, spam, missing settings, failures and acceptance.')
