/**
 * Icônes du système. `viewBox` propre à chaque tracé, couleur héritée (`currentColor`).
 * Les flèches et signes remplacent les glyphes de police utilisés dans la maquette (→ ↓ ▴ ✕ +),
 * instables d'une police à l'autre.
 * `at`, `instagram` et `linkedin` forment une série : grille de 16, trait de 1.4. Redessinées, car
 * les tracés de Figma (1033:1782) mêlaient lettres remplies et anneau épais.
 */
export interface DsIconShape {
  viewBox: string
  d: string
  /** Épaisseur du trait ; absent : le tracé est rempli. */
  stroke?: number
}

export const DS_ICONS = {
  'arrow-right': { viewBox: '0 0 10 10', d: 'M0.5 5H9M5.5 1.5L9 5L5.5 8.5', stroke: 1.3 },
  'arrow-left': { viewBox: '0 0 10 10', d: 'M9.5 5H1M4.5 1.5L1 5L4.5 8.5', stroke: 1.3 },
  'arrow-down': { viewBox: '0 0 10 10', d: 'M5 0.5V9M1.5 5.5L5 9L8.5 5.5', stroke: 1.3 },
  'chevron-left': { viewBox: '0 0 17 35', d: 'M15.5 1.5L1.5 17.5L15.5 33.5', stroke: 3 },
  'chevron-right': { viewBox: '0 0 17 35', d: 'M1.5 1.5L15.5 17.5L1.5 33.5', stroke: 3 },
  'close': { viewBox: '0 0 10 10', d: 'M1 1L9 9M9 1L1 9', stroke: 1.3 },
  'plus': { viewBox: '0 0 10 10', d: 'M5 1V9M1 5H9', stroke: 1.3 },
  'minus': { viewBox: '0 0 10 10', d: 'M1 5H9', stroke: 1.3 },
  'caret-down': { viewBox: '0 0 10 10', d: 'M2 3.5H8L5 7Z' },
  'dot': { viewBox: '0 0 10 10', d: 'M5 0A5 5 0 1 0 5 10A5 5 0 1 0 5 0Z' },
  'at': { viewBox: '0 0 16 16', d: 'M10.6 8A2.6 2.6 0 1 1 5.4 8A2.6 2.6 0 1 1 10.6 8ZM10.6 5.4V8.65A1.95 1.95 0 0 0 14.5 8.65V8A6.5 6.5 0 1 0 11.95 13.16', stroke: 1.4 },
  'instagram': { viewBox: '0 0 16 16', d: 'M5.2 1.7H10.8A3.5 3.5 0 0 1 14.3 5.2V10.8A3.5 3.5 0 0 1 10.8 14.3H5.2A3.5 3.5 0 0 1 1.7 10.8V5.2A3.5 3.5 0 0 1 5.2 1.7ZM10.9 8A2.9 2.9 0 1 1 5.1 8A2.9 2.9 0 1 1 10.9 8ZM11.75 4.6A0.35 0.35 0 1 1 11.05 4.6A0.35 0.35 0 1 1 11.75 4.6Z', stroke: 1.4 },
  'linkedin': { viewBox: '0 0 16 16', d: 'M3 6.2V13.6M3.35 3.2A0.35 0.35 0 1 1 2.65 3.2A0.35 0.35 0 1 1 3.35 3.2ZM7 6.2V13.6M7 9.3A3.1 3.1 0 0 1 13.2 9.3V13.6', stroke: 1.4 },
} as const satisfies Record<string, DsIconShape>

export type DsIconName = keyof typeof DS_ICONS
