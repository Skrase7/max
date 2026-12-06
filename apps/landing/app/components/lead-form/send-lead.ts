"use server"

import type { LeadFormState } from "./lead-form.types"

const emailPattern = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/
const success: LeadFormState = {
  status: "success",
  message: "Заявка отправлена. Мы свяжемся с вами по указанной почте.",
}
const unavailable: LeadFormState = {
  status: "error",
  message: "Не удалось отправить заявку. Попробуйте ещё раз позже.",
}

export async function sendLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const name = formData.get("name")
  const email = formData.get("email")
  const website = formData.get("website")

  if (website) return success

  if (
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.length > 100 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !emailPattern.test(email.trim())
  ) {
    return { status: "error", message: "Укажите имя и корректный адрес электронной почты." }
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.LANDING_EMAIL_FROM
  const to = process.env.LANDING_EMAIL_TO
  if (!apiKey || !from || !to) return unavailable

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.trim(),
        subject: "Новая заявка с лендинга MAX",
        text: `Имя: ${name.trim()}\nEmail: ${email.trim()}`,
      }),
      signal: AbortSignal.timeout(8000),
    })
    return response.ok ? success : unavailable
  } catch {
    return unavailable
  }
}
