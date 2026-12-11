import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { ReserveDialog } from '../components/ReserveDialog'

const Ctx = createContext<(() => void) | null>(null)

/** Lets any "Reserve" button open the booking planner. */
export function ReserveProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const show = useMemo(() => () => setOpen(true), [])
  return (
    <Ctx.Provider value={show}>
      {children}
      <ReserveDialog open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  )
}

export function useReserve() {
  const open = useContext(Ctx)
  if (!open) throw new Error('useReserve needs ReserveProvider')
  return open
}
