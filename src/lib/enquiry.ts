/*
 * Sends a contact form enquiry by email through EmailJS (https://www.emailjs.com).
 * One enquiry sends two emails:
 *   1. "notify": the full enquiry to the studio. Your own address is set inside the EmailJS template,
 *      so it never appears in this site's code.
 *   2. "reply": an automatic "we have received it" email to the client.
 *
 * Setup steps and the text for both templates: docs/email-setup.md.
 * The four values below are public by design (EmailJS is called from the browser). They come from
 * .env.local when running locally, and from the repository's Actions variables when deployed.
 */

const config = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  notifyTemplate: import.meta.env.VITE_EMAILJS_NOTIFY_TEMPLATE as string | undefined,
  replyTemplate: import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE as string | undefined,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
}

/** True when the form can send by itself. Otherwise the form falls back to opening the visitor's email app. */
export const canSend = Boolean(config.serviceId && config.notifyTemplate && config.publicKey)

export type Enquiry = {
  name: string
  email: string
  business: string
  website: string
  need: string
  budget: string
  message: string
}

const ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send"

async function send(templateId: string, params: Record<string, string>) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service_id: config.serviceId, template_id: templateId, user_id: config.publicKey, template_params: params }),
  })
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text().catch(() => "")}`)
}

/**
 * Sends the enquiry to the studio, then the automatic reply to the client.
 * Throws only when the studio's copy fails: a failed auto reply must not tell the client their enquiry was lost.
 */
export async function sendEnquiry(e: Enquiry) {
  const params = {
    from_name: e.name,
    from_email: e.email,
    reply_to: e.email,
    business: e.business || "Not given",
    website: e.website || "Not given",
    need: e.need,
    budget: e.budget || "Not given",
    message: e.message,
    first_name: e.name.split(/\s+/)[0],
    sent_at: new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
  }
  await send(config.notifyTemplate!, params)
  if (config.replyTemplate) {
    try {
      await send(config.replyTemplate, params)
    } catch (err) {
      console.warn("The enquiry arrived, but the automatic reply failed.", err)
    }
  }
}
