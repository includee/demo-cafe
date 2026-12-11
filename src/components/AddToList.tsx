import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import { useTray } from '../hooks/useTray'

/** "Add" button that turns into a − qty + stepper once the item is on the list. */
export function AddToList({ name, dark = false, className = '' }: { name: string; dark?: boolean; className?: string }) {
  const { qtyOf, change } = useTray()
  const qty = qtyOf(name)
  const hover = dark ? 'hover:bg-ivory hover:text-espresso' : 'hover:bg-espresso hover:text-ivory'
  const sq = `flex h-11 w-11 items-center justify-center transition-colors ${hover}`

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {qty ? (
        <motion.div
          key="step" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }}
          className={`inline-flex items-center border ${dark ? 'border-clay text-clay' : 'border-terracotta text-terracotta'} ${className}`}
        >
          <button type="button" className={sq} aria-label={`Remove one ${name}`} onClick={() => change(name, -1)}><Minus size={14} /></button>
          <motion.span key={qty} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-7 text-center tabular-nums" aria-label={`${qty} on your list`}>{qty}</motion.span>
          <button type="button" className={sq} aria-label={`Add another ${name}`} onClick={() => change(name, 1)}><Plus size={14} /></button>
        </motion.div>
      ) : (
        <motion.button
          key="add" type="button" onClick={() => change(name, 1)} aria-label={`Add ${name} to my list`}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }}
          className={`label inline-flex min-h-11 items-center gap-2 border px-4 transition-colors ${dark ? 'border-ivory/40' : 'border-espresso/30'} ${hover} ${className}`}
        >
          <Plus size={14} aria-hidden />Add
        </motion.button>
      )}
    </AnimatePresence>
  )
}
