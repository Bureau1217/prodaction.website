import type { Component } from 'vue'

export type DsTier = 'primitive' | 'pattern' | 'layout'
/** Fond sur lequel l'exemple est présenté dans la galerie. */
export type DsSurface = 'page' | 'panel' | 'rail' | 'media' | 'menu'

export interface DsExample {
  title: string
  props?: Record<string, unknown>
  /** Contenu texte des slots. */
  slots?: Record<string, string>
  surface?: DsSurface
}

/** Contrat d'un composant, lu par la galerie, par `registry.json` et par les agents. */
export interface DsMeta {
  name: `Ds${string}`
  tier: DsTier
  /** Une phrase : ce que c'est. */
  summary: string
  /** Quand l'utiliser. */
  use: string[]
  /** Quand NE PAS l'utiliser, et quoi prendre à la place. */
  avoid: string[]
  /** Nœuds Figma de référence (fichier NxvKvdwgTWu8ZDpz5hgvnh). Vide : pas de source Figma. */
  figma: string[]
  /** Un exemple par variante utile. Pas d'exemple : voir les écrans de référence. */
  examples: DsExample[]
}

export type DsComponentModule = { default: Component }
