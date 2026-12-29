<template>
  <DsField
    :label="label"
    :label-id="`${id}-label`"
    :error-id="`${id}-error`"
    :required="required"
    :error="error"
    :active="open"
  >
    <div
      ref="root"
      class="v-ds-select"
      @focusout="onFocusOut"
    >
      <input
        type="hidden"
        :name="name"
        :value="model"
      >
      <button
        :id="id"
        class="v-ds-select__trigger"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="open"
        :aria-controls="`${id}-list`"
        :aria-labelledby="`${id}-label ${id}`"
        :aria-activedescendant="open ? `${id}-${cursor}` : undefined"
        :aria-required="required"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? `${id}-error` : undefined"
        @click="toggle"
        @keydown="onKeydown"
      >
        <span>{{ selected?.label ?? placeholder }}</span>
        <DsIcon
          class="v-ds-select__caret"
          :class="{ 'v-ds-select__caret--open': open }"
          name="caret-down"
        />
      </button>

      <ul
        v-show="open"
        :id="`${id}-list`"
        class="v-ds-select__list"
        role="listbox"
        :aria-labelledby="`${id}-label`"
      >
        <li
          v-for="(option, index) in options"
          :id="`${id}-${index}`"
          :key="option.value"
          class="v-ds-select__option g-ds-label"
          :class="{ 'v-ds-select__option--cursor': index === cursor }"
          role="option"
          :aria-selected="option.value === model"
          @mousedown.prevent
          @mousemove="cursor = index"
          @click="choose(index)"
        >
          <span>{{ option.label }}</span>
          <DsIcon
            v-if="option.value === model"
            name="dot"
          />
        </li>
      </ul>
    </div>
  </DsField>
</template>

<script lang="ts" setup>
import type { DsOption } from '../../../types/ds'

const props = withDefaults(defineProps<{
  label: string
  name: string
  options: DsOption[]
  /** Texte affiché avant tout choix. */
  placeholder?: string
  required?: boolean
  error?: string
}>(), { placeholder: 'Choisir' })

const model = defineModel<string>({ default: '' })
const id = useId()
const root = useTemplateRef<HTMLElement>('root')
const open = ref(false)
const cursor = ref(0)
const selected = computed<DsOption | undefined>(() => props.options.find(option => option.value === model.value))

function show(): void {
  cursor.value = Math.max(0, props.options.findIndex(option => option.value === model.value))
  open.value = true
}

function toggle(): void {
  if (open.value) open.value = false
  else show()
}

function choose(index: number): void {
  const option = props.options[index]
  if (option) model.value = option.value
  open.value = false
}

function onFocusOut(event: FocusEvent): void {
  if (!root.value?.contains(event.relatedTarget as Node | null)) open.value = false
}

function onKeydown(event: KeyboardEvent): void {
  const last = props.options.length - 1
  if (!open.value) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault()
      show()
    }
    return
  }
  const moves: Record<string, () => void> = {
    'ArrowDown': () => { cursor.value = Math.min(last, cursor.value + 1) },
    'ArrowUp': () => { cursor.value = Math.max(0, cursor.value - 1) },
    'Home': () => { cursor.value = 0 },
    'End': () => { cursor.value = last },
    'Enter': () => choose(cursor.value),
    ' ': () => choose(cursor.value),
    'Escape': () => { open.value = false },
  }
  const move = moves[event.key]
  if (move) {
    event.preventDefault()
    move()
  }
}
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;
@use '../../../assets/scss/type.generated' as type;

.v-ds-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  width: 100%;
  min-height: var(--ds-space-inset-xl);
  padding: 0;
  border: 0;
  border-radius: var(--ds-radius-none);
  background: transparent;
  color: var(--ds-color-text-brand);
  text-align: start;
  cursor: pointer;

  @include type.body;

  &:focus-visible { outline: 0; box-shadow: none; }

  &:focus-visible[aria-expanded='false'] {
    box-shadow: inset 0 calc(var(--ds-border-width-focus) * -1) 0 var(--ds-color-text-on-selected);
  }
}

.v-ds-select__caret { transition: rotate var(--ds-motion-feedback); }
.v-ds-select__caret--open { rotate: 180deg; }

.v-ds-select__list {
  position: absolute;
  z-index: var(--ds-layer-popover);
  inset-block-start: 100%;
  inset-inline: auto 0;
  /* S'aligne sur la colonne du contrôle, quelle que soit la disposition du champ. */
  width: calc(100% - var(--v-ds-select-offset, 0px));
  overflow: hidden;
  border: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-popover);
  background: var(--ds-color-surface-page);
  box-shadow: var(--ds-shadow-popover);
  list-style: none;
}

.v-ds-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--ds-space-inset-m) var(--ds-space-gutter-page);
  color: var(--ds-color-text-primary);
  cursor: pointer;

  & + & { border-block-start: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle); }
}

.v-ds-select__option--cursor { background: var(--ds-color-surface-selected); color: var(--ds-color-text-on-selected); }

@container ds-form (min-width: #{$ds-breakpoint-row}) {
  .v-ds-select__trigger { @include type.button; }
}
</style>

<style lang="scss">
@use '../../../assets/scss/breakpoints.generated' as *;

@container ds-form (min-width: #{$ds-breakpoint-row}) {
  .v-ds-select { --v-ds-select-offset: var(--ds-size-field-label); }
}
</style>
