<template>
  <dialog
    ref="dialog"
    class="v-ds-menu"
    :class="{ 'v-ds-menu--closing': closing }"
    aria-label="Menu"
    @cancel.prevent="open = false"
    @close="open = false"
  >
    <div class="v-ds-menu__content">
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
            @click="closeIfCurrent(link.to)"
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
          variant="accent"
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
    </div>
    <DsMenuBar
      class="v-ds-menu__bar"
      open
      :link="link"
      @toggle="open = false"
    />
  </dialog>
</template>

<script lang="ts" setup>
import type { DsLink, DsSocialLink } from '../../../types/ds'

defineProps<{
  links: DsLink[]
  current?: string
  action?: DsLink
  /** Accès intranet, repris dans la barre. */
  link?: DsLink
  social?: DsSocialLink[]
}>()

const open = defineModel<boolean>('open', { default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')

const closing = ref(false)
const route = useRoute()

/**
 * Lien vers la page affichée : aucune navigation, le menu se referme. Sinon il reste ouvert,
 * et remonte pendant la transition vers la nouvelle page (voir design-system.scss).
 */
function closeIfCurrent(to: string): void {
  if (to === route.path) open.value = false
}

// D'une fiche à son index, la page ne change pas : le menu se referme lui-même.
watch(() => route.path, () => { open.value = false })

// <dialog> natif : focus piégé, Échap et arrière-plan inerte sans code.
watch(open, async (value) => {
  const element = dialog.value
  if (!element) return
  if (value) {
    closing.value = false
    if (!element.open) element.showModal()
    return
  }
  if (!element.open) return
  closing.value = true
  await nextTick()
  await Promise.allSettled(element.getAnimations().map(animation => animation.finished))
  // Rouvert pendant la fermeture : on le laisse ouvert.
  if (open.value) return
  element.close()
  closing.value = false
})
</script>

<style lang="scss" scoped>
/* Comme la bande en format large : la barre glisse et le menu entre collé à elle.
   Position de départ : la barre du menu recouvre exactement celle de la page. */
@keyframes v-ds-menu-slide { from { translate: 0 calc(var(--ds-size-rail-bar) - 100%); } }

.v-ds-menu {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: transparent;
  color: var(--ds-color-text-on-menu);

  &[open] { display: flex; flex-direction: column; animation: v-ds-menu-slide var(--ds-motion-layout) both; }
  &::backdrop { background: transparent; }
}

/* Autre nom d'animation : la même, inversée, ne repartirait pas. */
@keyframes v-ds-menu-slide-back { to { translate: 0 calc(var(--ds-size-rail-bar) - 100%); } }

.v-ds-menu--closing[open] { animation-name: v-ds-menu-slide-back; }

.v-ds-menu__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  background: var(--ds-color-surface-menu);
}

.v-ds-menu[open] {
  .v-ds-menu__content { view-transition-name: ds-menu; }
  .v-ds-menu__bar { flex: none; view-transition-name: ds-rail; }
}

.v-ds-menu__list { list-style: none; }
.v-ds-menu__item { border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-on-menu); }

.v-ds-menu__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  min-height: var(--ds-size-menu-row);
  padding: var(--ds-space-inset-l) var(--ds-space-gutter-page);
  color: inherit;
  text-decoration: none;
}

.v-ds-menu__extra :deep(.v-ds-social-links) { gap: var(--ds-space-inline-m); }
.v-ds-menu__extra { display: grid; gap: var(--ds-space-stack-l); padding: var(--ds-space-stack-l) var(--ds-space-gutter-screen); }
.v-ds-menu__logo { width: var(--ds-size-logo-footer); margin-block-start: auto; padding: var(--ds-space-gutter-screen); box-sizing: content-box; }
</style>
