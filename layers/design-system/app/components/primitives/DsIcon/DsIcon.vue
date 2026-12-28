<template>
  <svg
    class="v-ds-icon"
    :class="`v-ds-icon--${size}`"
    :viewBox="shape.viewBox"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      :d="shape.d"
      :fill="shape.stroke ? 'none' : 'currentColor'"
      :stroke="shape.stroke ? 'currentColor' : 'none'"
      :stroke-width="shape.stroke"
    />
  </svg>
</template>

<script lang="ts" setup>
import { DS_ICONS, type DsIconName, type DsIconShape } from '../../../design-system/icons'

const props = withDefaults(defineProps<{
  name: DsIconName
  /** s 10 px, m 16 px, l 32 px. */
  size?: 's' | 'm' | 'l'
}>(), { size: 's' })

const shape = computed<DsIconShape>(() => DS_ICONS[props.name])
</script>

<style lang="scss" scoped>
.v-ds-icon { display: block; flex: none; overflow: visible; }
.v-ds-icon--s { width: var(--ds-size-icon-s); height: var(--ds-size-icon-s); }
.v-ds-icon--m { width: var(--ds-size-icon-m); height: var(--ds-size-icon-m); }
.v-ds-icon--l { width: var(--ds-size-icon-l); height: var(--ds-size-icon-l); }
</style>
