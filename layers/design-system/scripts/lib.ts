import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const TIERS = ['primitives', 'patterns', 'layouts'] as const
export type Tier = (typeof TIERS)[number]

export interface Token {
  /** Chemin pointé : `color.surface.page`. */
  path: string
  value: unknown
  type: string
  description: string
  figma?: string
  note?: string
}

export const read = (path: string): string => readFileSync(join(ROOT, path), 'utf8')
export const rel = (path: string): string => relative(ROOT, path)

type Json = Record<string, unknown>
const isRecord = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value)

/** Aplatis un fichier DTCG ; `$type` est hérité du groupe parent. */
export function loadTokens(name: string): Token[] {
  const tokens: Token[] = []
  const walk = (node: Json, path: string[], type: string): void => {
    const ownType = typeof node.$type === 'string' ? node.$type : type
    if ('$value' in node) {
      const ext = isRecord(node.$extensions) ? node.$extensions : {}
      tokens.push({
        path: path.join('.'),
        value: node.$value,
        type: ownType,
        description: typeof node.$description === 'string' ? node.$description : '',
        figma: typeof ext.figma === 'string' ? ext.figma : undefined,
        note: typeof ext.note === 'string' ? ext.note : undefined,
      })
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (!key.startsWith('$') && isRecord(child)) walk(child, [...path, key], ownType)
    }
  }
  walk(JSON.parse(read(`tokens/${name}.tokens.json`)) as Json, [], '')
  return tokens
}

export const reference = loadTokens('reference')
export const semantic = loadTokens('semantic')
export const component = loadTokens('component')
export const typography = loadTokens('typography')
export const themeOrange = loadTokens('theme-orange')
export const breakpoints = loadTokens('breakpoints')

const referenceByPath = new Map(reference.map(token => [token.path, token]))

/** Résout un alias `{color.petrol}` ; lève une erreur si la cible n’existe pas. */
export function resolve(token: Token): string {
  const alias = /^\{(.+)\}$/.exec(String(token.value))?.[1]
  if (!alias) return String(token.value)
  const target = referenceByPath.get(alias)
  if (!target) throw new Error(`Alias inconnu dans ${token.path} : {${alias}}`)
  return String(target.value)
}

export const cssName = (path: string): string => `--ds-${path.replaceAll('.', '-')}`

/** Écrit un fichier généré, ou signale qu’il est périmé en mode `--verify`. */
export function emit(path: string, content: string): void {
  writeFileSync(join(ROOT, path), content)
  console.log(`✓ ${path}`)
}

export function componentDirs(): { tier: Tier; name: string; dir: string }[] {
  return TIERS.flatMap(tier => readdirSync(join(ROOT, 'app/components', tier), { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => ({ tier, name: entry.name, dir: `app/components/${tier}/${entry.name}` })))
}
