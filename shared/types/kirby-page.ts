import type { KirbyBlockAny } from './kirby-blocks'

/** Page Kirby telle que renvoyée par `useKirbyPage` (blueprint pages/default.yml). */
export interface KirbyPage {
  title: string
  uri: string
  intendedTemplate: string
  /** Champ `content` (type `blocks`) du blueprint. */
  blocks: KirbyBlockAny[]
}
