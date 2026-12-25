import type Lenis from "lenis"

let scroller: Lenis | null = null

export function setPageScroller(instance: Lenis | null) {
  scroller = instance
}

export function lockPageScroll(locked: boolean) {
  if (locked) scroller?.stop()
  else scroller?.start()
  document.documentElement.style.overflow = locked ? "hidden" : ""
}

// Jump to the top, or to the element matching the hash.
export function scrollToTarget(hash: string) {
  const target = hash && hash !== "#top" ? document.querySelector<HTMLElement>(hash) : null
  const top = target ? target.getBoundingClientRect().top + window.scrollY : 0
  scroller?.resize()
  scroller?.scrollTo(top, { immediate: true, force: true })
  window.scrollTo({ top, left: 0, behavior: "instant" })
}

export function resetPageScroll() {
  scrollToTarget("")
}
