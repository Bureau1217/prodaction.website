import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { component, componentDirs, cssName, read, reference, resolve, ROOT, semantic, themeOrange, TIERS, type Token } from './lib.ts'
import { buildRegistry, outputs as registryOutputs } from './registry-output.ts'
import { outputs as tokenOutputs } from './tokens-output.ts'

/** Garde-fou du système : chaque message dit quoi corriger. Sortie 1 s'il reste une erreur. */
const errors: string[] = []
const warnings: string[] = []

// 1. Fichiers générés à jour
for (const [path, content] of Object.entries({ ...tokenOutputs(), ...await registryOutputs() })) {
  if (!existsSync(join(ROOT, path)) || read(path) !== content) errors.push(`${path} : périmé. Lancer « pnpm run build ».`)
}

// 2. Styles des composants
const known = new Set([...semantic, ...component].map(token => cssName(token.path)))
for (const token of [...semantic, ...themeOrange]) resolve(token)
for (const token of themeOrange) if (!known.has(cssName(token.path))) errors.push(`theme-orange : ${token.path} n’existe pas dans semantic.tokens.json`)

const files = [
  ...componentDirs().map(({ dir, name }) => `${dir}/${name}.vue`),
  ...readdirSync(join(ROOT, 'app/docs-pages')).filter(file => file.endsWith('.vue')).map(file => `app/docs-pages/${file}`),
]
const RULES: [RegExp, string][] = [
  [/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i, 'couleur en dur. Utiliser var(--ds-color-*).'],
  [/(?<![\w-])(?!0px)\d*\.?\d+px\b/, 'dimension en px. Utiliser var(--ds-space-*), var(--ds-size-*) ou var(--ds-border-width-*).'],
  [/\bfont-(?:size|weight|family)\s*:|\bline-height\s*:|\bletter-spacing\s*:/, 'typographie composée à la main. Utiliser DsText ou une classe g-ds-*.'],
  [/@media[^{]*width/, '@media sur la fenêtre. Utiliser @container et $ds-breakpoint-*.'],
  [/z-index\s*:\s*-?\d/, 'z-index en dur. Utiliser var(--ds-layer-*).'],
]
for (const file of files) {
  const source = read(file)
  const styleAt = source.indexOf('<style')
  if (styleAt < 0) continue
  const offset = source.slice(0, styleAt).split('\n').length
  const css = source.slice(styleAt).replace(/\/\*[\s\S]*?\*\//g, comment => comment.replace(/[^\n]/g, ' '))
  css.split('\n').forEach((text, index) => {
    const at = `${file}:${offset + index}`
    for (const [, name] of text.matchAll(/var\((--ds-[\w-]+)/g)) if (name && !known.has(name)) errors.push(`${at} ${name} n’existe pas. Voir docs/tokens.md.`)
    if (/ds-allow: \S/.test(text)) return
    for (const [rule, message] of RULES) if (rule.test(text)) errors.push(`${at} ${message}`)
  })
}

// 3. Architecture
const registry = await buildRegistry()
const level = new Map(componentDirs().map(({ name, tier }) => [name, TIERS.indexOf(tier)]))
const kebab = (name: string): string => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()
for (const entry of registry) {
  const own = level.get(entry.path.split('/').at(-2) ?? '') ?? 0
  if (entry.name !== entry.path.split('/').at(-2)) errors.push(`${entry.path} : meta.name vaut « ${entry.name} »`)
  if (`${entry.tier}s` !== TIERS[own]) errors.push(`${entry.name} : tier « ${entry.tier} » mais rangé dans ${TIERS[own]}/`)
  for (const dependency of entry.dependsOn) {
    const other = level.get(dependency)
    if (other === undefined) errors.push(`${entry.name} utilise ${dependency}, qui n’existe pas`)
    else if (other > own) errors.push(`${entry.name} (${TIERS[own]}) ne peut pas utiliser ${dependency} (${TIERS[other]}) : dépendance vers le haut`)
  }
  if (!read(entry.path).includes(`v-${kebab(entry.name)}`)) errors.push(`${entry.name} : classe racine v-${kebab(entry.name)} attendue`)
}

// 4. Contraste WCAG des couples texte / fond
const PAIRS: [text: string, surface: string, minimum: number][] = [
  ['text.primary', 'surface.page', 4.5], ['text.muted', 'surface.page', 4.5], ['text.brand', 'surface.page', 4.5],
  ['text.placeholder', 'surface.page', 4.5], ['text.on-panel', 'surface.panel', 4.5], ['text.on-panel-label', 'surface.panel', 4.5],
  ['text.on-rail', 'surface.rail', 4.5], ['text.on-selected', 'surface.selected', 4.5], ['text.primary', 'surface.selected', 4.5],
  ['text.on-menu', 'surface.menu', 4.5], ['text.on-banner', 'surface.banner', 4.5], ['text.on-tag', 'surface.tag', 4.5],
  ['text.on-tag-stage', 'surface.tag-stage', 4.5],
  ['action.on-primary', 'action.primary', 4.5], ['action.on-accent', 'action.accent', 4.5], ['action.on-neutral', 'action.neutral', 4.5],
  ...['success', 'warning', 'danger', 'info', 'neutral'].map((name): [string, string, number] => [`status.${name}`, `status.${name}-surface`, 4.5]),
]
/** Écarts connus, choisis dans Figma : signalés sans bloquer. Retirer la ligne une fois la couleur corrigée. */
const ACCEPTED = new Set([
  'rose text.placeholder', 'orange text.placeholder', 'rose text.on-tag-stage', 'orange text.on-tag-stage',
  'orange text.on-selected', 'orange text.on-tag', 'orange action.on-primary', 'orange action.on-accent',
])
const luminance = (hex: string): number => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  .reduce((sum, c, i) => sum + c * ([0.2126, 0.7152, 0.0722][i] ?? 0), 0)
for (const [theme, overrides] of [['rose', []], ['orange', themeOrange]] as [string, Token[]][]) {
  const hex = (path: string): string => {
    const token = [...overrides, ...semantic].find(item => item.path === `color.${path}`)
    if (!token) throw new Error(`Couple de contraste inconnu : color.${path}`)
    return resolve(token)
  }
  for (const [text, surface, minimum] of PAIRS) {
    const [light = 0, dark = 0] = [luminance(hex(text)), luminance(hex(surface))].sort((a, b) => b - a)
    const ratio = (light + 0.05) / (dark + 0.05)
    if (ratio < minimum) (ACCEPTED.has(`${theme} ${text}`) ? warnings : errors).push(`Contraste ${theme} : ${text} sur ${surface} = ${ratio.toFixed(2)}:1, minimum ${minimum}:1`)
  }
}

// 5. Tokens de référence jamais utilisés
const used = new Set([...semantic, ...themeOrange].map(token => String(token.value).slice(1, -1)))
const unused = reference.filter(token => /^(color|space|radius)\./.test(token.path) && !used.has(token.path)).map(token => token.path)
if (unused.length) warnings.push(`Références sans usage sémantique : ${unused.join(', ')}`)

for (const warning of warnings) console.warn(`⚠ ${warning}`)
for (const error of errors) console.error(`✗ ${error}`)
console.log(errors.length ? `\n${errors.length} erreur(s)` : `✓ ${registry.length} composants, ${known.size} tokens, 0 erreur`)
process.exitCode = errors.length ? 1 : 0
