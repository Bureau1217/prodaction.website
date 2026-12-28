<template>
  <div
    v-show="visible"
    class="v-ds-cursor-tag"
    :style="{ translate: `${x}px ${y}px` }"
    aria-hidden="true"
  >
    <DsTag><slot /></DsTag>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  /** Zone suivie par l'étiquette. */
  target: HTMLElement | null
}>()

const x = ref(0)
const y = ref(0)
const visible = ref(false)

function onMove(event: PointerEvent): void {
  if (event.pointerType !== 'mouse') return
  visible.value = true
  x.value = event.clientX
  y.value = event.clientY
}

function onLeave(): void {
  visible.value = false
}

watch(() => props.target, (element, _previous, onCleanup) => {
  element?.addEventListener('pointermove', onMove)
  element?.addEventListener('pointerleave', onLeave)
  onCleanup(() => {
    element?.removeEventListener('pointermove', onMove)
    element?.removeEventListener('pointerleave', onLeave)
  })
}, { immediate: true })
</script>

<style lang="scss" scoped>
.v-ds-cursor-tag {
  position: fixed;
  z-index: var(--ds-layer-cursor);
  inset: 0 auto auto 0;
  padding: var(--ds-space-inset-xl) 0 0 var(--ds-space-inset-xl);
  pointer-events: none;
}
</style>
