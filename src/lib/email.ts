import { Resend } from 'resend'

let resendInstance: Resend | null = null;

function getResend() {
  if (!resendInstance) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    resendInstance = new Resend(process.env.RESEND_API_KEY);
  }
  return resendInstance;
}

export async function sendContactNotification(data: {
  name: string
  email: string
  phone?: string
  company?: string
  type: string
  message: string
  budget?: string
  serviceInterest?: string
}) {
  const { error } = await getResend().emails.send({
    from: 'BRC STAR <noreply@brcstar.in>',
    to: process.env.CONTACT_EMAIL || 'contact@brcstar.in',
    subject: `New ${data.type.replace('_', ' ')} Enquiry from ${data.name}`,
    html: `
      <h2>New Contact Enquiry</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
      <p><strong>Type:</strong> ${data.type}</p>
      ${data.budget ? `<p><strong>Budget:</strong> ${data.budget}</p>` : ''}
      ${data.serviceInterest ? `<p><strong>Service Interest:</strong> ${data.serviceInterest}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  })

  if (error) {
    console.error('Failed to send email:', error)
    throw new Error('Failed to send email notification')
  }
}

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`
  
  const { error } = await getResend().emails.send({
    from: 'BRC STAR <noreply@brcstar.in>',
    to: email,
    subject: 'Reset Your Password — BRC STAR',
    html: `
      <h2>Password Reset Request</h2>
      <p>You requested a password reset for your BRC STAR account.</p>
      <p><a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #0A1628; color: #ffffff; text-decoration: none; border-radius: 6px;">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you did not request this, please ignore this email.</p>
    `,
  })

  if (error) {
    console.error('Failed to send reset email:', error)
    throw new Error('Failed to send password reset email')
  }
}

export async function sendProjectNotification(data: {
  to: string
  projectTitle: string
  status: string
  message: string
}) {
  const { error } = await getResend().emails.send({
    from: 'BRC STAR <noreply@brcstar.in>',
    to: data.to,
    subject: `Project Update: ${data.projectTitle}`,
    html: `
      <h2>Project Update</h2>
      <p><strong>Project:</strong> ${data.projectTitle}</p>
      <p><strong>Status:</strong> ${data.status}</p>
      <p>${data.message}</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/portal">View in Portal</a></p>
    `,
  })

  if (error) {
    console.error('Failed to send project notification:', error)
  }
}
