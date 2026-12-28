import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { babelParse, parse } from 'vue/compiler-sfc'
import type { DsMeta } from '../app/design-system/meta.ts'
import { componentDirs, read, ROOT } from './lib.ts'

export interface PropDoc { name: string; type: string; required: boolean; default?: string; description?: string }
export interface RegistryEntry extends Omit<DsMeta, 'examples'> {
  path: string
  props: PropDoc[]
  models: string[]
  slots: string[]
  emits: string[]
  /** Composants Ds* utilisés dans le template. */
  dependsOn: string[]
}

/** Nœud Babel réduit à ce qui est lu ici : `vue` ne réexporte pas les types de l'AST. */
type Node = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

/** Lit le contrat réel dans le .vue : la documentation ne peut pas diverger du code. */
function readContract(source: string, file: string): Pick<RegistryEntry, 'props' | 'models' | 'slots' | 'emits' | 'dependsOn'> {
  const { descriptor } = parse(source, { filename: file })
  const code = descriptor.scriptSetup?.content ?? ''
  const template = descriptor.template?.content ?? ''
  const calls: Node[] = []
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(visit)
    if (typeof node !== 'object' || node === null) return
    const current = node as Node
    if (current.type === 'CallExpression') calls.push(current)
    for (const [key, child] of Object.entries(current)) if (!/^(loc|.*[cC]omments)$/.test(key)) visit(child)
  }
  if (code) visit(babelParse(code, { sourceType: 'module', plugins: ['typescript'] }).program.body)

  const slice = (node: Node): string => code.slice(node.start, node.end).replace(/\s+/g, ' ')
  const call = (name: string): Node | undefined => calls.find(item => item.callee?.name === name)
  const typeArg = (node?: Node): Node | undefined => (node?.typeParameters ?? node?.typeArguments)?.params?.[0]
  const members = (node?: Node): Node[] => {
    const type = typeArg(node)
    if (!type) return []
    if (type.type !== 'TSTypeLiteral') throw new Error(`${file} : déclarer le type en ligne dans ${node?.callee.name}<{ … }>()`)
    return type.members as Node[]
  }

  const defaults = new Map<string, string>()
  for (const property of call('withDefaults')?.arguments?.[1]?.properties ?? []) defaults.set(property.key.name, slice(property.value))

  const props = members(call('defineProps')).map((member): PropDoc => ({
    name: member.key.name,
    type: slice(member.typeAnnotation.typeAnnotation),
    required: !member.optional,
    default: defaults.get(member.key.name),
    description: member.leadingComments?.at(-1)?.value.replace(/^\*+|\s*\n\s*\*?/g, ' ').trim() || undefined,
  }))
  const models = calls.filter(item => item.callee?.name === 'defineModel').map((item) => {
    const first = item.arguments[0]
    return `v-model${first?.type === 'StringLiteral' ? `:${first.value}` : ''} : ${slice(typeArg(item) ?? item)}`
  })
  const slots = [...template.matchAll(/<slot(?=[\s/>])([^>]*)>/g)].map(match => /name="([^"]+)"/.exec(match[1] ?? '')?.[1] ?? 'default')
  return {
    props,
    models,
    slots: [...new Set(slots)],
    emits: members(call('defineEmits')).map(member => member.key.name as string),
    dependsOn: [...new Set([...template.matchAll(/<(Ds[A-Za-z]+)/g)].map(match => match[1] ?? ''))].sort(),
  }
}

export async function buildRegistry(): Promise<RegistryEntry[]> {
  const entries: RegistryEntry[] = []
  for (const { name, dir } of componentDirs()) {
    const vue = `${dir}/${name}.vue`
    const metaPath = join(ROOT, dir, `${name}.meta.ts`)
    if (!existsSync(join(ROOT, vue))) throw new Error(`${dir} : ${name}.vue manquant (le dossier et le fichier portent le même nom)`)
    if (!existsSync(metaPath)) throw new Error(`${dir} : ${name}.meta.ts manquant`)
    const { examples: _examples, ...meta } = (await import(pathToFileURL(metaPath).href) as { default: DsMeta }).default
    entries.push({ ...meta, path: vue, ...readContract(read(vue), vue) })
  }
  return entries
}

export async function outputs(): Promise<Record<string, string>> {
  const entries = await buildRegistry()
  const plural = { primitive: 'Primitives', pattern: 'Patterns', layout: 'Layouts' } as const
  const doc = (entry: RegistryEntry): string => [
    `### ${entry.name}`,
    entry.summary,
    `- Utiliser : ${entry.use.join(' ')}`,
    `- Éviter : ${entry.avoid.join(' ')}`,
    entry.props.length ? `\n| Prop | Type | Défaut | Note |\n|---|---|---|---|\n${entry.props.map(prop => `| \`${prop.name}\`${prop.required ? ' *' : ''} | \`${prop.type.replaceAll('|', '\\|')}\` | ${prop.default ? `\`${prop.default}\`` : ''} | ${prop.description ?? ''} |`).join('\n')}\n` : '',
    entry.models.length ? `- Modèle : ${entry.models.map(model => `\`${model}\``).join(', ')}` : '',
    entry.slots.length ? `- Slots : ${entry.slots.map(slot => `\`${slot}\``).join(', ')}` : '',
    entry.emits.length ? `- Événements : ${entry.emits.map(event => `\`${event}\``).join(', ')}` : '',
    entry.figma.length ? `- Figma : ${entry.figma.join(', ')}` : '',
  ].filter(Boolean).join('\n')
  return {
    'registry.json': `${JSON.stringify({ $comment: 'GÉNÉRÉ — pnpm run build', figmaFile: 'NxvKvdwgTWu8ZDpz5hgvnh', components: entries }, null, 2)}\n`,
    'docs/components.md': `<!-- GÉNÉRÉ depuis les .vue et .meta.ts — pnpm run build -->\n# Composants\n\n\\* : prop obligatoire.\n\n${(['primitive', 'pattern', 'layout'] as const).map(tier => `## ${plural[tier]}\n\n${entries.filter(entry => entry.tier === tier).map(doc).join('\n\n')}`).join('\n\n')}\n`,
  }
}
