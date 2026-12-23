'use server'

import nodemailer from 'nodemailer'

export type ContactResult = { ok: true } | { ok: false; error: string }

// ── Input hygiene ────────────────────────────────────────────────────────────
// Everything a visitor types is untrusted. It is HTML-escaped before it goes
// into the email body (otherwise a visitor could plant links or images in a
// message that arrives looking like it came from our own site), flattened to
// one line before it goes into a header, and capped in length.
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  )
const oneLine = (s: string, max = 200) => s.replace(/[\r\n]+/g, ' ').slice(0, max)
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/

export async function sendContactEmail(
  _prev: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const name         = (formData.get('name')         as string | null)?.trim() ?? ''
  const email        = (formData.get('email')        as string | null)?.trim() ?? ''
  const businessType = (formData.get('businessType') as string | null)?.trim() ?? ''
  const message      = (formData.get('message')      as string | null)?.trim() ?? ''

  if (!name || !email || !message) {
    return { ok: false, error: 'Please fill in your name, email, and message.' }
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  if (name.length > 200 || businessType.length > 200 || message.length > 5000) {
    return { ok: false, error: 'That message is too long — please shorten it.' }
  }

  const user    = process.env.GMAIL_USER
  const pass    = process.env.GMAIL_APP_PASSWORD
  const toEmail = process.env.CONTACT_RECIPIENT ?? process.env.GMAIL_USER

  if (!user || !pass) {
    console.error('GMAIL_USER or GMAIL_APP_PASSWORD not set in .env.local')
    return { ok: false, error: 'Mail not configured — please email us directly.' }
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  })

  await transporter.sendMail({
    from:    `"Sailfish Financial Website" <${user}>`,
    to:      toEmail,
    replyTo: email,
    subject: `New inquiry from ${oneLine(name)}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;color:#1a1a1a">
        <h2 style="margin:0 0 24px;color:#0C7A94">New message from your website</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px 0;color:#666;width:120px">Name</td><td style="padding:8px 0;font-weight:600">${esc(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#666">Email</td><td style="padding:8px 0"><a href="mailto:${esc(email)}" style="color:#0C7A94">${esc(email)}</a></td></tr>
          ${businessType ? `<tr><td style="padding:8px 0;color:#666">Business type</td><td style="padding:8px 0">${esc(businessType)}</td></tr>` : ''}
        </table>
        <hr style="border:none;border-top:1px solid #eee;margin:24px 0" />
        <p style="white-space:pre-wrap;line-height:1.7">${esc(message)}</p>
        <hr style="border:none;border-top:1px solid #eee;margin:24px 0" />
        <p style="color:#999;font-size:12px">Hit reply to respond directly to ${esc(name)}.</p>
      </div>
    `,
  })

  return { ok: true }
}
