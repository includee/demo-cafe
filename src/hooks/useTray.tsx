import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findItem } from '../lib/menu'

type Tray = {
  lines: { name: string; qty: number; price: number }[]
  count: number
  total: number
  /** The item most recently added – cleared after a moment. Drives the "Added …" flash. */
  last: { name: string; id: number } | null
  qtyOf: (name: string) => number
  change: (name: string, by: number) => void
  clear: () => void
}
const Ctx = createContext<Tray | null>(null)
const KEY = 'hinata-tray'

const load = (): Record<string, number> => {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { return {} }
}

export function TrayProvider({ children }: { children: ReactNode }) {
  const [qty, setQty] = useState(load)
  const [last, setLast] = useState<Tray['last']>(null)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(qty)) } catch { /* storage blocked */ } }, [qty])
  useEffect(() => {
    if (!last) return
    const t = window.setTimeout(() => setLast(null), 2400)
    return () => window.clearTimeout(t)
  }, [last])

  const value = useMemo<Tray>(() => {
    // items removed from menu.ts are silently dropped
    const lines = Object.entries(qty).flatMap(([name, q]) => {
      const found = findItem(name)
      return found && q > 0 ? [{ name, qty: q, price: found.item.price }] : []
    })
    return {
      lines,
      last,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.price, 0),
      qtyOf: (name) => qty[name] ?? 0,
      change: (name, by) => {
        setQty((s) => {
          const next = { ...s, [name]: Math.max(0, (s[name] ?? 0) + by) }
          if (!next[name]) delete next[name]
          return next
        })
        if (by > 0) setLast((l) => ({ name, id: (l?.id ?? 0) + 1 }))
      },
      clear: () => setQty({}),
    }
  }, [qty, last])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useTray() {
  const t = useContext(Ctx)
  if (!t) throw new Error('useTray needs TrayProvider')
  return t
}
