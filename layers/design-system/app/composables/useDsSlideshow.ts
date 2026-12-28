import type { MaybeRefOrGetter } from 'vue'

/**
 * Index cyclique d'un diaporama. `interval` (ms) active le défilement automatique,
 * coupé si l'utilisateur a demandé moins d'animations.
 */
export function useDsSlideshow(count: MaybeRefOrGetter<number>, index: Ref<number>, interval?: MaybeRefOrGetter<number | undefined>) {
  let timer: ReturnType<typeof setInterval> | undefined

  function go(step: number): void {
    const total = toValue(count)
    if (total > 0) index.value = (index.value + step + total) % total
  }

  function stop(): void {
    clearInterval(timer)
    timer = undefined
  }

  function start(): void {
    stop()
    const delay = toValue(interval)
    if (!delay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => go(1), delay)
  }

  onMounted(start)
  onBeforeUnmount(stop)

  return { next: () => go(1), previous: () => go(-1), start, stop }
}
