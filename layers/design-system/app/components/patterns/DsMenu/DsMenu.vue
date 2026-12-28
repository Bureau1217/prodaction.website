<template>
  <dialog
    ref="dialog"
    class="v-ds-menu"
    aria-label="Menu"
    @close="open = false"
  >
    <div class="v-ds-menu__bar">
      <DsPill
        icon="close"
        @click="open = false"
      >Fermer</DsPill>
    </div>
    <ul class="v-ds-menu__list">
      <li
        v-for="link in links"
        :key="link.to"
        class="v-ds-menu__item"
      >
        <NuxtLink
          class="v-ds-menu__link g-ds-title-item"
          :to="link.to"
          :aria-current="link.to === current ? 'page' : undefined"
          @click="open = false"
        >
          {{ link.label }}
          <DsIcon
            v-if="link.to === current"
            name="dot"
            size="m"
          />
        </NuxtLink>
      </li>
    </ul>
    <div class="v-ds-menu__extra">
      <DsButton
        v-if="action"
        :to="action.to"
        width="fill"
        size="xl"
        icon="arrow-right"
      >{{ action.label }}</DsButton>
      <DsSocialLinks
        v-if="social?.length"
        :links="social"
      />
    </div>
    <div class="v-ds-menu__logo"><DsLogo /></div>
  </dialog>
</template>

<script lang="ts" setup>
import type { DsLink, DsSocialLink } from '../../../types/ds'

defineProps<{
  links: DsLink[]
  current?: string
  action?: DsLink
  social?: DsSocialLink[]
}>()

const open = defineModel<boolean>('open', { default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')

// <dialog> natif : focus piégé, Échap et arrière-plan inerte sans code.
watch(open, (value) => {
  if (value) dialog.value?.showModal()
  else dialog.value?.close()
})
</script>

<style lang="scss" scoped>
.v-ds-menu {
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  padding: 0;
  border: 0;
  background: var(--ds-color-surface-menu);
  color: var(--ds-color-text-on-menu);

  &[open] { display: flex; flex-direction: column; }
}

.v-ds-menu__bar { padding: var(--ds-space-gutter-screen); }
.v-ds-menu__list { margin-block-start: var(--ds-space-stack-l); border-block-start: var(--ds-border-width-hairline) solid var(--ds-color-border-strong); list-style: none; }
.v-ds-menu__item { border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong); }

.v-ds-menu__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  padding: var(--ds-space-inset-l) var(--ds-space-gutter-page);
  color: inherit;
  text-decoration: none;
}

.v-ds-menu__extra { display: grid; gap: var(--ds-space-stack-l); padding: var(--ds-space-stack-l) var(--ds-space-gutter-screen); }
.v-ds-menu__logo { width: var(--ds-size-logo-footer); margin-block-start: auto; padding: var(--ds-space-gutter-screen); box-sizing: content-box; }
</style>
