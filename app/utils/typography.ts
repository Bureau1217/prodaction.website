/**
 * Typographie française, usage romand : espace fine insécable devant ; : ! ? » et après «.
 * Fonctions pures, sans dépendance. Elles corrigent les espaces saisies, elles n'en ajoutent pas :
 * une adresse web ou une heure « 12:30 » reste intacte.
 */
const NBSP = '\u00A0'
const THIN = '\u202F'

/** Espaces ordinaires et insécables, hors retours à la ligne. */
const SPACE = '[ \\u00A0\\u202F]'

const RULES: [RegExp, string][] = [
  [/\.\.\./g, '…'],
  // Choix du client : jamais de tiret long, y compris dans les textes saisis dans Kirby.
  [/[–—]/g, '-'],
  [/(\p{L})'(?=\p{L})/gu, '$1’'],
  // Ponctuation double et guillemets.
  // Un « : » suivi d'une parenthèse est une émoticône.
  [new RegExp(`${SPACE}+([;:!?»])(?![()])`, 'g'), `${THIN}$1`],
  [new RegExp(`«${SPACE}*`, 'g'), `«${THIN}`],
  // Tiret d'incise ou de séparation : jamais en début de ligne.
  [new RegExp(`${SPACE}+([-·])(?=${SPACE})`, 'g'), `${NBSP}$1`],
  // Intervalle : « 9h - 17h » reste entier.
  [new RegExp(`(\\d\\p{L}?)${SPACE}(-)${SPACE}(?=\\d)`, 'gu'), `$1${NBSP}$2${NBSP}`],
  // Milliers, monnaie, unité, tarif horaire.
  [new RegExp(`(\\d)${SPACE}(?=\\d{3}(?!\\d))`, 'g'), `$1${THIN}`],
  [new RegExp(`\\b(CHF|EUR|N°|n°)${SPACE}(?=\\d)`, 'g'), `$1${NBSP}`],
  [new RegExp(`(\\d)${SPACE}(?=(?:%|€|CHF|francs|Mo|km|h|min|heures?|jours?|mois|ans?)(?!\\p{L}))`, 'gu'), `$1${NBSP}`],
  [new RegExp(`${SPACE}/${SPACE}`, 'g'), `${NBSP}/${NBSP}`],
  // « & » reste avec le mot qui suit.
  [new RegExp(`(&|&amp;)${SPACE}`, 'g'), `$1${NBSP}`],
]

/** Longueur maximale des deux derniers mots liés : au-delà, le risque de débordement dépasse le gain. */
const MAX_BOUND = 22

/** Lie les deux derniers mots d'un texte d'au moins cinq mots : pas de mot seul sur la dernière ligne. */
function bindLastWords(text: string): string {
  if (text.trim().split(/\s+/).length < 5) return text
  return text.replace(/(\S+) (\S+)(\s*)$/, (match, before: string, last: string, end: string) =>
    before.length + last.length < MAX_BOUND ? `${before}${NBSP}${last}${end}` : match)
}

/** Corrige un texte simple, ligne par ligne. */
export function frenchTypography(text: string): string {
  const spaced = RULES.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text)
  return spaced.split('\n').map(bindLastWords).join('\n')
}

/** Corrige un HTML : seuls les textes changent, jamais les balises ni leurs attributs. */
export function frenchTypographyHtml(html: string): string {
  return html.split(/(<[^>]+>)/).map((part, index, parts) => {
    if (part.startsWith('<')) return part
    const spaced = RULES.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), part)
    return /^<\/(?:p|li|h[1-6]|blockquote)>/i.test(parts[index + 1] ?? '') ? bindLastWords(spaced) : spaced
  }).join('')
}

/**
 * Applique la correction à tous les textes d'une donnée, en profondeur.
 * `isTechnical` écarte les clés qui ne sont pas lues par un visiteur (adresses, identifiants…).
 */
export function withFrenchTypography<T>(data: T, isTechnical: (key: string) => boolean): T {
  if (typeof data === 'string') {
    return (/<[a-z][^>]*>/i.test(data) ? frenchTypographyHtml(data) : frenchTypography(data)) as T
  }
  if (Array.isArray(data)) return data.map(item => withFrenchTypography<unknown>(item, isTechnical)) as T
  if (typeof data === 'object' && data !== null) {
    return Object.fromEntries(Object.entries(data).map(([key, value]) =>
      [key, isTechnical(key) ? value : withFrenchTypography<unknown>(value, isTechnical)])) as T
  }
  return data
}
