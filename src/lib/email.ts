import { Resend } from 'resend'

const resendKey = process.env.RESEND_API_KEY
const from = process.env.EMAIL_FROM || 'Afilados <no-reply@example.com>'
const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'

let resend: Resend | null = null
if (resendKey) resend = new Resend(resendKey)

export async function sendVerificationEmail(to: string, token: string) {
  if (!resend) return false
  const verifyUrl = `${baseUrl}/verify?token=${encodeURIComponent(token)}`
  const subject = 'Verifica tu email / Verify your email'
  const html = `<p>Por favor verifica tu email para Afilados:</p><p><a href="${verifyUrl}">Verificar</a></p><hr/><p>Please verify your email for Afilados:</p><p><a href="${verifyUrl}">Verify</a></p>`
  await resend.emails.send({ from, to, subject, html })
  return true
}

export async function sendPasswordResetEmail(to: string, token: string) {
  if (!resend) return false
  const url = `${baseUrl}/reset-password?token=${encodeURIComponent(token)}`
  const subject = 'Restablecer contraseña / Reset your password'
  const html = `<p>Para restablecer tu contraseña:</p><p><a href="${url}">Restablecer</a></p><hr/><p>To reset your password:</p><p><a href="${url}">Reset</a></p>`
  await resend.emails.send({ from, to, subject, html })
  return true
}
