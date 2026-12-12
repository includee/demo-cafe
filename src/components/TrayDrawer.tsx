import { AnimatePresence, motion } from 'motion/react'
import { Check, Minus, Plus, Share2, ShoppingBag, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useDialog } from '../hooks/useDialog'
import { useTray } from '../hooks/useTray'
import { price } from '../lib/menu'

const round = 'flex h-11 w-11 items-center justify-center border border-espresso/25 transition-colors hover:bg-espresso hover:text-ivory'

export function TrayDrawer() {
  const { lines, count, total, last, change, clear } = useTray()
  const [open, setOpen] = useState(false)
  const [shared, setShared] = useState(false)
  const panel = useRef<HTMLElement>(null)
  useDialog(open, () => setOpen(false), panel)

  const share = async () => {
    const text = [`My ${site.name} list`, ...lines.map((l) => `${l.qty} × ${l.name} — ${price(l.price * l.qty)}`), `Estimated total: ${price(total)}`].join('\n')
    try {
      if (navigator.share) await navigator.share({ title: `My ${site.name} list`, text })
      else { await navigator.clipboard.writeText(text); setShared(true); window.setTimeout(() => setShared(false), 2000) }
    } catch { /* dismissed or blocked */ }
  }

  return (
    <>
      <p role="status" className="sr-only">{last ? `${last.name} added to your list` : ''}</p>
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            layout type="button" onClick={() => setOpen(true)} aria-label={`My list, ${count} ${count === 1 ? 'item' : 'items'}`}
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ layout: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
            className={`label fixed bottom-[calc(var(--bar-h)+0.75rem)] right-[max(1rem,env(safe-area-inset-right))] z-40 flex min-h-12 max-w-[calc(100vw-2rem)] items-center gap-3 overflow-hidden px-5 text-ivory shadow-[0_10px_30px_-12px_rgba(43,30,22,.6)] transition-colors duration-500 md:bottom-[max(2rem,env(safe-area-inset-bottom))] md:right-[max(2rem,env(safe-area-inset-right))] ${last ? 'bg-olive' : 'bg-terracotta hover:bg-espresso'}`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {last ? (
                <motion.span key={`a${last.id}`} layout="position" className="flex min-w-0 items-center gap-3" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                  <Check size={16} aria-hidden className="shrink-0" /><span className="truncate">Added {last.name}</span>
                </motion.span>
              ) : (
                <motion.span key="list" layout="position" className="flex items-center gap-3" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                  <ShoppingBag size={16} aria-hidden /> My list
                </motion.span>
              )}
            </AnimatePresence>
            <motion.span layout="position" key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }} className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-ivory px-1 text-espresso">{count}</motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[95] bg-charcoal/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.aside
              ref={panel}
              role="dialog" aria-modal="true" aria-label="My list" data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory text-espresso"
            >
              <div className="flex items-center justify-between border-b border-espresso/15 px-6 py-4">
                <h2 className="display text-4xl">My list</h2>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close list" className="-mr-2 flex h-12 w-12 items-center justify-center hover:text-terracotta"><X strokeWidth={1.25} /></button>
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain px-6">
                {lines.length === 0 && <p className="py-10 text-espresso/70">Nothing yet. <Link to="/menu" onClick={() => setOpen(false)} className="underline">Browse the menu</Link>.</p>}
                <ul>
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.name} layout exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.3 }} className="flex items-center gap-3 border-b border-espresso/15 py-4">
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-2xl leading-tight">{l.name}</p>
                          <p className="text-sm text-espresso/65">{price(l.price * l.qty)}</p>
                        </div>
                        <button type="button" className={round} aria-label={`Remove one ${l.name}`} onClick={() => change(l.name, -1)}><Minus size={14} /></button>
                        <span className="w-5 text-center tabular-nums">{l.qty}</span>
                        <button type="button" className={round} aria-label={`Add one ${l.name}`} onClick={() => change(l.name, 1)}><Plus size={14} /></button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
              <div className="border-t border-espresso/15 px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <p className="flex items-baseline justify-between"><span className="label">Estimated total</span><span className="font-serif text-4xl tabular-nums">{price(total)}</span></p>
                <p className="mt-2 text-xs text-espresso/65">This is not an online order. Show the list at the counter. Demo prices.</p>
                {lines.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <button type="button" onClick={share} className="label flex min-h-11 items-center gap-2 border border-espresso/30 px-4 transition-colors hover:bg-espresso hover:text-ivory">
                      {shared ? <Check size={14} aria-hidden /> : <Share2 size={14} aria-hidden />}{shared ? 'Copied' : 'Share list'}
                    </button>
                    <button type="button" onClick={clear} className="label u-link py-2">Clear list</button>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
