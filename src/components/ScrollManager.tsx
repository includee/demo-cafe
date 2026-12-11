import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToHash } from '../lib/scroll'

/** Scrolls to top on route change, or to the #section when the link has a hash. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const t = window.setTimeout(() => scrollToHash(hash, !hash), hash ? 120 : 0)
    return () => window.clearTimeout(t)
  }, [pathname, hash, key])
  return null
}
