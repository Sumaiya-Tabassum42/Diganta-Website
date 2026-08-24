const RECIPIENT_EMAIL = "support@digantaai.com"

type ContactPayload = {
  name?: unknown
  email?: unknown
  message?: unknown
}

function cleanText(value: unknown, maxLength: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength)
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function POST(request: Request) {
  let payload: ContactPayload

  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 })
  }

  const name = cleanText(payload.name, 120)
  const email = cleanText(payload.email, 160).toLowerCase()
  const message = cleanText(payload.message, 4000)

  if (!name || !email || !message) {
    return Response.json({ message: "Name, email, and message are required." }, { status: 400 })
  }

  if (!isEmail(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !fromEmail) {
    return Response.json({ message: "Email delivery is not configured yet." }, { status: 503 })
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />")

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: RECIPIENT_EMAIL,
      reply_to: email,
      subject: `Diganta AI inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
    }),
  })

  if (!resendResponse.ok) {
    return Response.json({ message: "We could not send your message right now." }, { status: 502 })
  }

  return Response.json({ message: "Your message has been sent." })
}
