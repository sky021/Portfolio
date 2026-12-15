'use server'

import { z } from 'zod'

const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).regex(/^[^\r\n]+$/, 'Enter a single-line name'),
  email: z.string().trim().email('Enter a valid email address').max(254),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
})

export type ContactFormState = {
  success: boolean
  message: string
  errors?: {
    name?: string[]
    email?: string[]
    message?: string[]
  }
}

const unavailable = {
  success: false,
  message: 'I couldn’t confirm submission. Please email me directly.',
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  if (formData.get('company_website')) return unavailable

  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Please check the highlighted fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { name, email, message } = validatedFields.data

  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.RESEND_FROM_EMAIL?.trim()
  const to = process.env.CONTACT_EMAIL?.trim()
  if (!key || !from || !to) {
    return { success: false, message: 'The form is offline. Please email me directly.' }
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(key)
    const { data, error } = await resend.emails.send({
      from,
      to,
      reply_to: email,
      subject: `Portfolio contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    if (error || !data?.id) return unavailable
    return { success: true, message: 'Thanks! The email service accepted your message for delivery.' }
  } catch {
    return unavailable
  }
}
