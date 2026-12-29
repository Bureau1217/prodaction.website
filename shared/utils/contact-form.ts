import * as z from 'zod'

/**
 * Contrat du formulaire de contact : champs, limites et validation.
 * Le navigateur et la route `/api/contact` lisent le même schéma Zod.
 */

export const CONTACT_REQUEST_TYPES = [
  { value: 'devis', label: 'Demande de devis' },
  { value: 'administration', label: 'Administration & comptabilité' },
  { value: 'budget', label: 'Budget & recherche de fonds' },
  { value: 'diffusion', label: 'Diffusion & tournées' },
  { value: 'conseil', label: 'Accompagnement & conseil' },
  { value: 'intranet', label: 'Accès à l’intranet / notes de frais' },
  { value: 'autre', label: 'Autre demande' },
] as const

/** Poids maximal de la pièce jointe : 10 Mo. */
export const CONTACT_MAX_FILE_SIZE = 10 * 1024 * 1024

/** Champ piège, invisible pour les visiteurs. Son nom évite le remplissage automatique du navigateur. */
export const CONTACT_TRAP_FIELD = 'reference'
/** Jeton délivré par `/api/contact/token`. */
export const CONTACT_TOKEN_FIELD = 'token'

/** Texte facultatif : un champ absent vaut une chaîne vide. */
const text = (max: number) => z.string().trim().max(max, `${max} caractères au maximum`).default('')

const contactSchema = z.object({
  name: text(200),
  organization: text(200),
  email: z.string('Vérifiez l’adresse e-mail').trim().max(254, '254 caractères au maximum').pipe(z.email('Vérifiez l’adresse e-mail')),
  phone: text(50),
  message: text(10_000),
  type: z.enum(CONTACT_REQUEST_TYPES.map(({ value }) => value), 'Choisissez un type de demande'),
  // Un champ de fichier laissé vide arrive comme un fichier sans nom ni contenu.
  file: z.preprocess(
    value => value instanceof File && !value.name && !value.size ? undefined : value,
    z.file('Le fichier est illisible')
      .max(CONTACT_MAX_FILE_SIZE, 'Le fichier dépasse 10 Mo')
      .refine(file => /\.pdf$/i.test(file.name), 'Le fichier doit être un PDF')
      .optional(),
  ),
  consent: z.literal('on', 'Votre accord est nécessaire'),
})

/** Demande validée. */
export type ContactRequest = z.infer<typeof contactSchema>
/** Premier message d'erreur de chaque champ. */
export type ContactErrors = Partial<Record<keyof ContactRequest, string>>

export type ContactResult =
  | { data: ContactRequest, errors: null }
  | { data: null, errors: ContactErrors }

/** Lit et contrôle le formulaire. */
export function parseContactForm(form: FormData): ContactResult {
  const result = contactSchema.safeParse(Object.fromEntries(form))
  if (result.success) return { data: result.data, errors: null }

  const errors: ContactErrors = {}
  for (const { path, message } of result.error.issues) errors[path[0] as keyof ContactRequest] ??= message
  return { data: null, errors }
}
