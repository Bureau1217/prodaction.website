/** Poids maximal d'une pièce jointe (10 Mo), à revérifier côté serveur. */
const MAX_FILE_SIZE = 10 * 1024 * 1024

/**
 * Envoi du formulaire de contact en `multipart/form-data` vers `endpoint`.
 * La route serveur n'existe pas encore : tant qu'elle manque, l'envoi échoue
 * et le visiteur voit le message d'erreur, jamais une fausse confirmation.
 */
export function useContactForm(endpoint = '/api/contact') {
  const type = ref('')
  const file = ref<File | null>(null)
  const pending = ref(false)
  const status = ref('')
  const errors = reactive<{ type?: string, file?: string }>({})

  /** Les autres champs sont contrôlés par la validation native du navigateur. */
  function validate(): boolean {
    errors.type = type.value ? undefined : 'Choisissez un type de demande'
    errors.file = file.value && file.value.size > MAX_FILE_SIZE ? 'Le fichier dépasse 10 Mo' : undefined
    return !errors.type && !errors.file
  }

  async function submit(event: Event): Promise<void> {
    const form = event.target
    if (!(form instanceof HTMLFormElement) || pending.value) return
    status.value = ''
    if (!validate()) return

    pending.value = true
    try {
      await $fetch(endpoint, { method: 'POST', body: new FormData(form) })
      form.reset()
      type.value = ''
      file.value = null
      status.value = 'Votre demande est envoyée. Réponse sous 3 jours ouvrables.'
    }
    catch {
      status.value = 'Votre demande n’a pas pu être envoyée. Réessayez, ou écrivez-nous par e-mail.'
    }
    finally {
      pending.value = false
    }
  }

  return { type, file, pending, status, errors, submit }
}
