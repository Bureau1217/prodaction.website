/** Longueur au-delà de laquelle Google tronque une description. */
const DESCRIPTION_MAX = 160

/** Texte brut d'un HTML simple (champ `writer` de Kirby). */
export function htmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, '\u00A0')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, '’')
    .replace(/&amp;/g, '&')
}

/** Première source non vide, en texte brut, coupée entre deux mots. */
export function metaDescription(...sources: (string | null | undefined)[]): string | undefined {
  const source = sources.map(text => htmlToText(text ?? '').replace(/[ \n\t]+/g, ' ').trim()).find(hasText)
  if (!source || source.length <= DESCRIPTION_MAX) return source
  return `${source.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, '')}…`
}
