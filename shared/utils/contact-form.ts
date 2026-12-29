/**
 * Contrat du formulaire de contact : champs, limites et validation.
 * Le navigateur et la route `/api/contact` lisent les mêmes règles.
 */

export const CONTACT_REQUEST_TYPES = [
  { value: 'devis', label: 'Demande de devis' },
  { value: 'administration', label: 'Administration & comptabilité' },
  { value: 'budget', label: 'Budget & recherche de fonds' },
  { value: 'diffusion', label: 'Diffusion & tournées' },
  { value: 'conseil', label: 'Accompagnement & conseil' },
  { value: 'intranet', label: 'Accès à l’intranet / notes de frais' },
  { value: 'autre', label: 'Autre demande' },
]

/** Poids maximal de la pièce jointe : 10 Mo. */
export const CONTACT_MAX_FILE_SIZE = 10 * 1024 * 1024

/** Champ piège, invisible pour les visiteurs. Son nom évite le remplissage automatique du navigateur. */
export const CONTACT_TRAP_FIELD = 'reference'
/** Jeton délivré par `/api/contact/token`. */
export const CONTACT_TOKEN_FIELD = 'token'

const MAX_LENGTH = { name: 200, organization: 200, email: 254, phone: 50, message: 10_000 } as const

type ContactTextField = keyof typeof MAX_LENGTH

export interface ContactRequest extends Record<ContactTextField, string> {
  /** Une valeur de `CONTACT_REQUEST_TYPES`. */
  type: string
  file: File | null
}

export type ContactErrors = Partial<Record<keyof ContactRequest | 'consent', string>>

/** Lit et contrôle le formulaire. La demande est valide si `errors` est vide. */
export function parseContactForm(form: FormData): { data: ContactRequest, errors: ContactErrors } {
  const text = (name: string): string => {
    const value = form.get(name)
    return typeof value === 'string' ? value.trim() : ''
  }
  // Un champ de fichier laissé vide arrive comme un fichier sans nom ni contenu.
  const upload = form.get('file')
  const file = upload instanceof File && (upload.name || upload.size) ? upload : null

  const data: ContactRequest = {
    name: text('name'),
    organization: text('organization'),
    email: text('email'),
    phone: text('phone'),
    message: text('message'),
    type: text('type'),
    file,
  }

  const errors: ContactErrors = {}
  for (const field of Object.keys(MAX_LENGTH) as ContactTextField[]) {
    if (data[field].length > MAX_LENGTH[field]) errors[field] = `${MAX_LENGTH[field]} caractères au maximum`
  }
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]+$/.test(data.email)) errors.email = 'Vérifiez l’adresse e-mail'
  if (!CONTACT_REQUEST_TYPES.some(({ value }) => value === data.type)) errors.type = 'Choisissez un type de demande'
  if (file && file.size > CONTACT_MAX_FILE_SIZE) errors.file = 'Le fichier dépasse 10 Mo'
  else if (file && !/\.pdf$/i.test(file.name)) errors.file = 'Le fichier doit être un PDF'
  if (!form.has('consent')) errors.consent = 'Votre accord est nécessaire'

  return { data, errors }
}
