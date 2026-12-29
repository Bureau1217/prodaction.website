import type { ContactErrors } from '#shared/utils/contact-form'
import { CONTACT_TOKEN_FIELD, parseContactForm } from '#shared/utils/contact-form'

/**
 * Envoi du formulaire de contact en `multipart/form-data` vers `endpoint`.
 * `endpoint/token` délivre le jeton anti-spam, demandé à l'ouverture de la page.
 */
export function useContactForm(endpoint = '/api/contact') {
  const type = ref('')
  const file = ref<File | null>(null)
  const pending = ref(false)
  const status = ref('')
  const errors = ref<ContactErrors>({})
  let token: string | null = null

  async function loadToken(): Promise<void> {
    token = await $fetch<{ token: string }>(`${endpoint}/token`).then(result => result.token, () => null)
  }
  onMounted(loadToken)

  async function submit(event: Event): Promise<void> {
    const form = event.target
    if (!(form instanceof HTMLFormElement) || pending.value) return
    status.value = ''

    const body = new FormData(form)
    const { errors: found } = parseContactForm(body)
    errors.value = found ?? {}
    if (found) return

    pending.value = true
    try {
      if (!token) await loadToken()
      body.set(CONTACT_TOKEN_FIELD, token ?? '')
      await $fetch(endpoint, { method: 'POST', body })
      form.reset()
      type.value = ''
      file.value = null
      status.value = 'Votre demande est envoyée. Réponse sous 3 jours ouvrables.'
    }
    catch {
      // Le jeton a pu expirer : le prochain essai part avec un nouveau.
      await loadToken()
      status.value = 'Votre demande n’a pas pu être envoyée. Réessayez dans quelques secondes, ou écrivez-nous par e-mail.'
    }
    finally {
      pending.value = false
    }
  }

  return { type, file, pending, status, errors, submit }
}
