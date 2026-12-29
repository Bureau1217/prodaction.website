/** Formes de données attendues par le design system. Aucune ne dépend de Kirby. */

export interface DsLink {
  label: string
  to: string
}

export interface DsSocialLink extends DsLink {
  icon: 'at' | 'instagram' | 'linkedin'
}

export interface DsIndexItem {
  /** Identifiant stable, sert de valeur à `v-model`. */
  id: string
  title: string
  meta?: string
  /** Si présent, la ligne est un lien ; sinon c'est un bouton de sélection. */
  to?: string
}

export interface DsDetailItem {
  label: string
  /** Une chaîne par ligne. */
  value: string | string[]
  note?: string
  href?: string
  /** Affiche la valeur comme un nom (30 px, capitales). Vue `comfortable` uniquement. */
  isName?: boolean
}

export interface DsMediaItem {
  src: string
  alt: string
  caption?: string
  /** Ex. « Photo © Nom » : à la suite de la légende en format large, dessous en format étroit. */
  credit?: string
  /** Point à garder visible au recadrage, valeur CSS `object-position`, ex. « 50% 30% ». */
  focus?: string
}

export interface DsOption {
  value: string
  label: string
}
