import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { name, email, message } = data

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    // Basic lightweight validation
    const emailOk = typeof email === 'string' && email.includes('@')
    if (!emailOk) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // In a real deployment, wire this to an email service (e.g., nodemailer, SendGrid) or a database.
    // For MVP, just acknowledge receipt and log to server console.
    console.info('Contact form submission', { name, email, message })

    return NextResponse.json({ ok: true, message: 'Thanks for reaching out! I will get back to you soon.' })
  } catch (err) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }
}
