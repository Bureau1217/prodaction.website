import { useRuntimeConfig } from 'nitro/runtime-config'

export interface MailAttachment {
  filename: string
  /** Contenu en base64. */
  content: string
}

export interface MailOptions {
  to: string
  subject: string
  text: string
  html: string
  replyTo?: string
  attachments?: MailAttachment[]
}

/**
 * Envoie un mail par l'API Resend (NUXT_RESEND_API_KEY).
 * L'expéditeur, NUXT_MAIL_FROM, doit appartenir à un domaine vérifié dans Resend.
 */
export async function sendMail({ replyTo, ...mail }: MailOptions): Promise<void> {
  const { resend, mailFrom } = useRuntimeConfig()
  if (!resend.apiKey || !mailFrom) throw new Error('Envoi de mails non configuré (NUXT_RESEND_API_KEY, NUXT_MAIL_FROM)')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resend.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...mail, from: mailFrom, reply_to: replyTo }),
    signal: AbortSignal.timeout(20_000),
  })
  if (!response.ok) throw new Error(`Resend ${response.status} : ${await response.text()}`)
}
