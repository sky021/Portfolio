'use client'

import { useActionState, useState } from 'react'
import {
  submitContactForm,
  type ContactFormState,
} from '@/app/actions/contact'
import { profile } from '@/content/work'
import {
  ArrowRightIcon,
  CheckIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '@/components/icons'

const fieldClass =
  'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-400 transition-colors focus:border-accent-500 focus:outline-none dark:border-ink-800 dark:bg-ink-900/60 dark:text-ink-100 dark:placeholder:text-ink-600'

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages || messages.length === 0) return null
  return (
    <p id={id} className="mt-1.5 text-[13px] text-rose-700 dark:text-rose-400">{messages[0]}</p>
  )
}

export default function Contact() {
  const [draft, setDraft] = useState({ name: '', email: '', message: '' })
  const [edited, setEdited] = useState(false)
  const [response, formAction, isPending] = useActionState<ContactFormState, FormData>(
    async (previous, data) => {
      setEdited(false)
      try {
        const result = await submitContactForm(previous, data)
        if (result.success) setDraft({ name: '', email: '', message: '' })
        return result
      } catch {
        return { success: false, message: 'Couldn’t confirm submission. Please email me directly.' }
      }
    },
    { success: false, message: '' }
  )

  const state: ContactFormState = edited || isPending ? { success: false, message: '' } : response

  return (
    <section id="contact" className="border-t border-ink-200 py-20 dark:border-ink-800 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="label-mono">Contact</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 text-balance dark:text-ink-50 sm:text-4xl">
              Let&apos;s Build Something Meaningful
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-600 dark:text-ink-400">
              I&apos;m open to software engineering opportunities where I can solve challenging problems,
              take ownership, and build products that deliver real value. If my experience aligns
              with what your team is building, I&apos;d love to connect and learn more.
            </p>

            <ul className="mt-8 space-y-3">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 text-[15px] text-ink-700 transition-colors hover:text-accent-700 dark:text-ink-300 dark:hover:text-accent-300"
                >
                  <MailIcon className="h-4 w-4 text-ink-400" />
                  {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-[15px] text-ink-700 dark:text-ink-300">
                <MapPinIcon className="h-4 w-4 text-ink-400" />
                {profile.location}
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-4 !py-2.5 !text-[13px]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-4 !py-2.5 !text-[13px]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-4 !py-2.5 !text-[13px]"
              >
                Resume
              </a>
            </div>
          </div>

          <form action={formAction} onChange={() => setEdited(true)} className="space-y-4">
            <div>
              <label htmlFor="name" className="label-mono mb-1.5 block">
                Name
              </label>
              <input
                id="name"
                minLength={2}
                maxLength={100}
                aria-describedby={state.errors?.name ? 'name-error' : undefined}
                value={draft.name}
                readOnly={isPending}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
                aria-invalid={Boolean(state.errors?.name)}
              />
              <FieldError id="name-error" messages={state.errors?.name} />
            </div>

            <div>
              <label htmlFor="email" className="label-mono mb-1.5 block">
                Email
              </label>
              <input
                id="email"
                maxLength={254}
                aria-describedby={state.errors?.email ? 'email-error' : undefined}
                value={draft.email}
                readOnly={isPending}
                onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={fieldClass}
                aria-invalid={Boolean(state.errors?.email)}
              />
              <FieldError id="email-error" messages={state.errors?.email} />
            </div>

            <div>
              <label htmlFor="message" className="label-mono mb-1.5 block">
                Message
              </label>
              <textarea
                id="message"
                minLength={10}
                maxLength={2000}
                aria-describedby={state.errors?.message ? 'message-error' : undefined}
                value={draft.message}
                readOnly={isPending}
                onChange={(event) => setDraft({ ...draft, message: event.target.value })}
                name="message"
                required
                rows={6}
                placeholder="What would you like to talk about?"
                className={`${fieldClass} resize-y`}
                aria-invalid={Boolean(state.errors?.message)}
              />
              <FieldError id="message-error" messages={state.errors?.message} />
            </div>

            {/* Honeypot: positioned off-screen rather than display:none so that
                bots which skip hidden inputs still fill it. */}
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="company_website">Company website</label>
              <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" disabled={isPending} className="btn-primary w-full">
              {isPending ? 'Sending…' : 'Send message'}
              {!isPending && <ArrowRightIcon className="h-4 w-4" />}
            </button>

            <div role="status" aria-atomic="true">
              {state.message && (
                <p
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-[14px] ${
                    state.success
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {state.success && <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>
                    {state.message}{' '}
                    {!state.success && (
                      <a className="break-all underline" href={`mailto:${profile.email}`}>{profile.email}</a>
                    )}
                  </span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
