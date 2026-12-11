import Lenis from 'lenis'

let instance: Lenis | null = null
export const setLenis = (l: Lenis | null) => { instance = l }
export const lenis = () => instance

export function scrollToHash(hash: string, immediate = false) {
  const el = hash ? document.getElementById(hash.replace('#', '')) : null
  if (!el) {
    if (instance) instance.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    return
  }
  if (instance) instance.scrollTo(el, { offset: -72, duration: 1.3, immediate })
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
}

/** Counted, so two overlays (e.g. menu → booking dialog) can't unlock each other. Always call in pairs. */
let locks = 0
export function lockScroll(lock: boolean) {
  locks = Math.max(0, locks + (lock ? 1 : -1))
  const on = locks > 0
  if (on) instance?.stop(); else instance?.start()
  document.body.style.overflow = on ? 'hidden' : ''
}
