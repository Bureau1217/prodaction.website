import { breakpoints, component, cssName, resolve, semantic, themeOrange, typography, reference, type Token } from './lib.ts'

const rem = (px: number): string => `${+(px / 16).toFixed(4)}rem`
/** L’espacement suit la taille de texte de l’utilisateur ; les filets, rayons et dimensions restent en px. */
const cssValue = (token: Token): string => {
  const value = resolve(token)
  const px = /^(\d+)px$/.exec(value)?.[1]
  return token.path.startsWith('space.') && px ? rem(Number(px)) : value
}
const line = (token: Token): string => `  ${cssName(token.path)}: ${cssValue(token)};`

interface TypeValue { family: string; weight: string; size: number; min?: number; fluid?: string; line: number; tracking: number; case?: string }
const ref = (path: string): string => String(reference.find(token => token.path === path)?.value)
const typeName = (token: Token): string => token.path.replace('typography.', '')

function typeVars(token: Token): string {
  const t = token.value as TypeValue
  const size = t.fluid && t.min ? `clamp(${rem(t.min)}, ${t.fluid}, ${rem(t.size)})` : rem(t.size)
  return `{
  font: ${ref(`font-weight.${t.weight}`)} ${size} / ${t.line} ${ref(`font-family.${t.family}`)};
  letter-spacing: ${t.tracking ? `${t.tracking}em` : 'normal'};
  text-transform: ${t.case ?? 'none'};
}`
}

const HEADER = 'GÉNÉRÉ depuis tokens/*.tokens.json — ne pas modifier. Commande : pnpm run build (dans layers/design-system).'

export function outputs(): Record<string, string> {
  const names = [...semantic, ...component].map(token => cssName(token.path))
  const typeNames = typography.map(typeName)
  const list = (values: string[]): string => values.map(value => `  '${value}',`).join('\n')
  return {
    'app/assets/scss/_tokens.generated.scss': `// ${HEADER}\n\n:root {\n${[...semantic, ...component].map(line).join('\n')}\n}\n\n[data-ds-theme='orange'] {\n${themeOrange.map(line).join('\n')}\n}\n`,
    'app/assets/scss/_typography.generated.scss': `// ${HEADER}\n\n${typography.map(token => `.g-ds-${typeName(token)} ${typeVars(token)}`).join('\n\n')}\n`,
    'app/assets/scss/_type.generated.scss': `// ${HEADER}\n// Uniquement pour un style de texte qui change avec le format. Sinon : DsText ou une classe g-ds-*.\n\n${typography.map(token => `@mixin ${typeName(token)} ${typeVars(token)}`).join('\n\n')}\n`,
    'app/assets/scss/_breakpoints.generated.scss': `// ${HEADER}\n\n${breakpoints.map(token => `// ${token.description}\n$ds-${token.path.replaceAll('.', '-')}: ${token.value};`).join('\n')}\n`,
    'app/design-system/tokens.generated.ts': `// ${HEADER}\n\n/** Styles de texte, acceptés par \`<DsText variant>\`. */\nexport const DS_TEXT_VARIANTS = [\n${list(typeNames)}\n] as const\nexport type DsTextVariant = (typeof DS_TEXT_VARIANTS)[number]\n\nexport interface DsTokenDoc { name: string; value: string; alias: string; description: string }\n\n/** Tokens autorisés dans les composants (niveaux 2 et 3). */\nexport const DS_TOKENS: readonly DsTokenDoc[] = [\n${[...semantic, ...component].map(token => `  { name: '${cssName(token.path)}', value: ${JSON.stringify(cssValue(token))}, alias: '${/^\{(.+)\}$/.exec(String(token.value))?.[1] ?? ''}', description: ${JSON.stringify(token.description)} },`).join('\n')}\n]\n`,
    'docs/tokens.md': `<!-- ${HEADER} -->\n# Tokens utilisables\n\n${table(names)}\n\n## Styles de texte\n\nClasse \`g-ds-{nom}\` ou \`<DsText variant="{nom}">\`.\n\n| Nom | Taille | Usage | Figma |\n|---|---|---|---|\n${typography.map(token => { const t = token.value as TypeValue; return `| \`${typeName(token)}\` | ${t.min ? `${t.min}–` : ''}${t.size}px / ${t.line} | ${token.description} | ${token.figma ?? '—'} |` }).join('\n')}\n`,
  }
}

function table(names: string[]): string {
  const rows = [...semantic, ...component].map((token, index) => {
    const orange = themeOrange.find(item => item.path === token.path)
    return { group: token.path.split('.').slice(0, token.path.split('.').length > 2 ? 2 : 1).join('.'), row: `| \`${names[index]}\` | ${resolve(token)} | ${orange ? resolve(orange) : ''} | ${token.description} | ${token.figma ?? '—'} |` }
  })
  return [...new Set(rows.map(row => row.group))].map(group => `## ${group}\n\n| Variable | Valeur | Thème orange | Usage | Figma |\n|---|---|---|---|---|\n${rows.filter(row => row.group === group).map(row => row.row).join('\n')}`).join('\n\n')
}
