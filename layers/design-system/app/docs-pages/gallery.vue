<template>
  <div class="v-ds-gallery">
    <header class="v-ds-gallery__header">
      <div class="v-ds-gallery__logo"><DsLogo /></div>
      <DsText
        variant="title-page"
        as="h1"
      >Design system</DsText>
      <nav
        class="v-ds-gallery__screens"
        aria-label="Écrans de référence"
      >
        <DsPill
          v-for="name in screens"
          :key="name"
          :to="`/design-system/ecrans/${name}`"
        >{{ name }}</DsPill>
        <DsPill
          :icon="theme === 'orange' ? 'dot' : undefined"
          @click="theme = theme === 'orange' ? 'rose' : 'orange'"
        >Thème {{ theme }}</DsPill>
      </nav>
    </header>

    <section class="v-ds-gallery__section">
      <DsText
        variant="title-panel"
        as="h2"
      >Tokens</DsText>
      <div
        v-for="group in tokenGroups"
        :key="group.name"
        class="v-ds-gallery__tokens"
      >
        <DsText
          variant="title-detail"
          as="h3"
        >{{ group.name }}</DsText>
        <ul class="v-ds-gallery__token-list">
          <li
            v-for="token in group.tokens"
            :key="token.name"
            class="v-ds-gallery__token"
          >
            <span
              class="v-ds-gallery__swatch"
              :style="swatch(token.name)"
            />
            <span>
              <code>{{ token.name }}</code>
              <DsText
                variant="data"
                tone="muted"
              >{{ token.alias || token.value }}<template v-if="token.description"> · {{ token.description }}</template></DsText>
            </span>
          </li>
        </ul>
      </div>
    </section>

    <section
      v-for="tier in tiers"
      :key="tier.id"
      class="v-ds-gallery__section"
    >
      <DsText
        variant="title-panel"
        as="h2"
      >{{ tier.label }}</DsText>
      <article
        v-for="{ meta, component } in entries.filter(entry => entry.meta.tier === tier.id)"
        :id="meta.name"
        :key="meta.name"
        class="v-ds-gallery__component"
      >
        <div>
          <DsText
            variant="title-detail"
            as="h3"
          >{{ meta.name }}</DsText>
          <DsText>{{ meta.summary }}</DsText>
        </div>
        <DsText
          v-if="!meta.examples.length"
          variant="data"
          tone="muted"
        >Visible dans les écrans de référence.</DsText>
        <figure
          v-for="example in meta.examples"
          :key="example.title"
        >
          <figcaption class="g-ds-data">{{ example.title }}</figcaption>
          <div
            class="v-ds-gallery__preview"
            :class="`v-ds-gallery__preview--${example.surface ?? 'page'}`"
          >
            <component
              :is="component"
              v-bind="example.props"
            >
              <template
                v-for="(text, slot) in example.slots"
                :key="slot"
                #[slot]
              >{{ text }}</template>
            </component>
          </div>
        </figure>
      </article>
    </section>
  </div>
</template>

<script lang="ts" setup>
import type { DsComponentModule, DsMeta } from '../design-system/meta'
import { DS_TOKENS } from '../design-system/tokens.generated'

// Les contrats *.meta.ts alimentent la galerie : un composant ajouté y apparaît sans autre code.
const metas = import.meta.glob<{ default: DsMeta }>('../components/**/*.meta.ts', { eager: true })
const modules = import.meta.glob<DsComponentModule>('../components/**/*.vue', { eager: true })

const entries = Object.entries(metas).map(([path, module]) => ({
  meta: module.default,
  component: modules[path.replace('.meta.ts', '.vue')]?.default,
}))
const tiers = [{ id: 'primitive', label: 'Primitives' }, { id: 'pattern', label: 'Patterns' }, { id: 'layout', label: 'Layouts' }] as const
const screens = ['accueil', 'services', 'artistes', 'artiste', 'a-propos', 'contact']
const theme = ref<'rose' | 'orange'>('rose')

const tokenGroups = computed(() => {
  const groups = new Map<string, typeof DS_TOKENS[number][]>()
  for (const token of DS_TOKENS) {
    const name = token.name.replace('--ds-', '').split('-').slice(0, /--ds-(color|space)/.test(token.name) ? 2 : 1).join(' ')
    groups.set(name, [...groups.get(name) ?? [], token])
  }
  return [...groups].map(([name, tokens]) => ({ name, tokens }))
})

function swatch(name: string): Record<string, string> {
  const value = `var(${name})`
  if (name.startsWith('--ds-color')) return { background: value }
  if (name.startsWith('--ds-space')) return { width: value, background: 'var(--ds-color-surface-selected)' }
  if (name.startsWith('--ds-radius')) return { borderRadius: value }
  return { display: 'none' }
}

useHead({ title: 'Design system', htmlAttrs: { 'lang': 'fr', 'data-ds-theme': theme } })
</script>

<style lang="scss" scoped>
.v-ds-gallery { display: grid; gap: var(--ds-space-stack-xl); padding: var(--ds-space-gutter-panel); background: var(--ds-color-surface-page); color: var(--ds-color-text-primary); }
.v-ds-gallery__header { display: grid; gap: var(--ds-space-stack-m); }
.v-ds-gallery__logo { width: var(--ds-size-logo-footer); }
.v-ds-gallery__screens { display: flex; flex-wrap: wrap; gap: var(--ds-space-inline-s); }
.v-ds-gallery__section { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ds-space-stack-xl); padding-block-start: var(--ds-space-stack-m); border-block-start: var(--ds-border-width-hairline) solid var(--ds-color-border-strong); }
.v-ds-gallery__tokens { display: grid; gap: var(--ds-space-stack-m); }
.v-ds-gallery__token-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr)); gap: var(--ds-space-stack-m); list-style: none; }
.v-ds-gallery__token { display: flex; align-items: start; gap: var(--ds-space-inline-l); }
.v-ds-gallery__swatch { flex: none; width: var(--ds-size-icon-l); height: var(--ds-size-icon-l); border: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle); }
.v-ds-gallery__component { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ds-space-stack-m); max-width: calc(var(--ds-size-measure) + 6rem); }
.v-ds-gallery__component figcaption { margin-block-end: var(--ds-space-stack-s); color: var(--ds-color-text-muted); }
.v-ds-gallery__preview { container: ds-form / inline-size; padding: var(--ds-space-inset-l); border: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle); }
.v-ds-gallery__preview--panel { background: var(--ds-color-surface-panel); color: var(--ds-color-text-on-panel); }
.v-ds-gallery__preview--rail { background: var(--ds-color-surface-rail); color: var(--ds-color-text-on-rail); }
.v-ds-gallery__preview--media { background: var(--ds-color-surface-media); color: var(--ds-color-text-on-media); }
.v-ds-gallery__preview--menu { background: var(--ds-color-surface-menu); color: var(--ds-color-text-on-menu); }
</style>
