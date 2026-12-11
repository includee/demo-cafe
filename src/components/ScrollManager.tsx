import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToHash } from '../lib/scroll'

/**
 * Scrolls to top on route change, or to the #section when the link has a hash.
 * Navigations made with `state: { keepScroll: true }` (e.g. switching menu category) are left alone.
 */
export function ScrollManager() {
  const { pathname, hash, key, state } = useLocation()
  const keep = (state as { keepScroll?: boolean } | null)?.keepScroll
  useEffect(() => {
    if (keep) return
    const t = window.setTimeout(() => scrollToHash(hash, !hash), hash ? 120 : 0)
    return () => window.clearTimeout(t)
  }, [pathname, hash, key, keep])
  return null
}
