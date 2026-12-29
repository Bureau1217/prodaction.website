import { defineHandler, HTTPError } from 'nitro/h3'
import { CONTACT_MAX_FILE_SIZE, CONTACT_TOKEN_FIELD, CONTACT_TRAP_FIELD, parseContactForm } from '#shared/utils/contact-form'
import { contactMail } from '../../utils/contact-mail'
import { containsLink, formTokenProblem } from '../../utils/form-guard'
import { kirbyQuery } from '../../utils/kirby'
import { kirbyContactRecipientQuery } from '../../utils/kirby-queries'
import { sendMail } from '../../utils/send-mail'

/** Place laissée aux champs de texte, en plus de la pièce jointe. */
const MAX_BODY_SIZE = CONTACT_MAX_FILE_SIZE + 256 * 1024

/** POST /api/contact : envoie la demande à l'adresse réglée dans Kirby. */
export default defineHandler(async (event): Promise<{ ok: true }> => {
  if (Number(event.req.headers.get('content-length')) > MAX_BODY_SIZE) {
    throw new HTTPError({ status: 413, message: 'Demande trop lourde.' })
  }
  const form = await event.req.formData().catch(() => {
    throw new HTTPError({ status: 400, message: 'Formulaire illisible.' })
  })

  const { data, errors } = parseContactForm(form)

  // Robot certain : on répond comme si tout allait bien, sans rien envoyer.
  if (form.get(CONTACT_TRAP_FIELD) || containsLink(data.name, data.phone)) {
    console.warn('[contact] spam filtré')
    return { ok: true }
  }

  // Un vrai visiteur peut avoir un jeton expiré : on le lui dit, pour ne pas perdre sa demande.
  const problem = await formTokenProblem(form.get(CONTACT_TOKEN_FIELD))
  if (problem) {
    console.warn(`[contact] refus : ${problem}`)
    throw new HTTPError({ status: 403, message: 'Jeton refusé.' })
  }

  if (Object.keys(errors).length) throw new HTTPError({ status: 422, message: 'Demande incomplète.' })
  if (data.file && await data.file.slice(0, 5).text() !== '%PDF-') {
    throw new HTTPError({ status: 422, message: 'Le fichier n’est pas un PDF.' })
  }

  const recipient = await kirbyQuery<{ form_email: string | null, email: string | null }>(kirbyContactRecipientQuery)
  const to = recipient.form_email || recipient.email
  try {
    if (!to) throw new Error('aucune adresse de réception dans Kirby')
    await sendMail(await contactMail(data, to))
  }
  catch (error) {
    console.error('[contact] envoi impossible :', error)
    throw new HTTPError({ status: 502, message: 'Envoi impossible.' })
  }
  return { ok: true }
})
