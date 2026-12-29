import type { ContactRequest } from '#shared/utils/contact-form'
import { CONTACT_REQUEST_TYPES } from '#shared/utils/contact-form'
import type { MailOptions } from './send-mail'

/** Mail reçu par l'équipe pour une demande déjà validée. « Répondre » écrit au visiteur. */
export async function contactMail(request: ContactRequest, to: string): Promise<MailOptions> {
  const { file } = request
  const typeLabel = CONTACT_REQUEST_TYPES.find(({ value }) => value === request.type)?.label ?? request.type
  const rows = [
    ['Type de demande', typeLabel],
    ['Nom, prénom', request.name],
    ['Structure', request.organization],
    ['E-mail', request.email],
    ['Téléphone', request.phone],
    ['Message', request.message],
    ['Pièce jointe', file?.name ?? ''],
  ].filter((row): row is [string, string] => Boolean(row[1]))

  return {
    to,
    replyTo: request.email,
    subject: `${typeLabel} - ${request.name || request.email}`.replace(/\s+/g, ' '),
    text: rows.map(([label, value]) => `${label} : ${value}`).join('\n'),
    html: `<table cellpadding="8" style="font-family: sans-serif; text-align: left; vertical-align: top">${
      rows.map(([label, value]) => `<tr><th>${label}</th><td style="white-space: pre-wrap">${escapeHtml(value)}</td></tr>`).join('')
    }</table>`,
    attachments: file
      ? [{ filename: file.name.replace(/[/\\\p{Cc}]/gu, '_'), content: await toBase64(file) }]
      : undefined,
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)
}

async function toBase64(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  let binary = ''
  // Par tranches : une fonction n'accepte pas des millions d'arguments.
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(binary)
}
