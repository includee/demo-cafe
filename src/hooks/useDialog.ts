import { useEffect, useRef, type RefObject } from 'react'
import { lockScroll } from '../lib/scroll'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'

/**
 * Modal behaviour for an open dialog: locks page scroll, moves focus inside
 * (to `[data-autofocus]` if present), keeps Tab within it, closes on Escape
 * and hands focus back to whatever opened it.
 */
export function useDialog(open: boolean, close: () => void, ref: RefObject<HTMLElement | null>) {
  const onClose = useRef(close)
  useEffect(() => { onClose.current = close })

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((el) => el.offsetParent !== null)
    lockScroll(true)
    const raf = requestAnimationFrame(() => (ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? items()[0])?.focus())

    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose.current() }
      if (e.key !== 'Tab') return
      const list = items()
      if (!list.length) return
      const first = list[0], last = list[list.length - 1], at = document.activeElement
      if (!ref.current?.contains(at)) { e.preventDefault(); first.focus() }
      else if (e.shiftKey && at === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', key)
      lockScroll(false)
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open, ref])
}
