import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery } from '../data/images'
import { lockScroll } from '../lib/scroll'
import { Img } from './Img'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const [idx, setIdx] = useState<number | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? gallery : gallery.filter((g) => g.cat === filter)
  const open = idx !== null
  const n = shown.length

  const close = useCallback(() => { setIdx(null); opener.current?.focus() }, [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n)), [n])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeBtn.current?.focus()
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') { // keep focus inside the dialog
        e.preventDefault()
        const b = [...document.querySelectorAll<HTMLButtonElement>('[aria-label="Photograph viewer"] button')]
        b[(b.indexOf(document.activeElement as HTMLButtonElement) + (e.shiftKey ? b.length - 1 : 1)) % b.length]?.focus()
      }
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); lockScroll(false) }
  }, [open, close, step])

  const cur = idx !== null ? shown[idx] : null

  return (
    <section id="gallery" className="gutter wrap py-24 md:py-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <SectionHeading num="07" label="Gallery">Moments, <em className="text-terracotta">framed</em></SectionHeading>
        <Reveal><p className="max-w-xs text-espresso/75">Interiors, preparation, plates and the quiet in-between. Tap any photograph to look closer.</p></Reveal>
      </div>

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
        {['All', ...new Set(gallery.map((g) => g.cat))].map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={`label min-h-11 border px-4 transition-colors ${filter === c ? 'border-espresso bg-espresso text-ivory' : 'border-espresso/30 hover:border-espresso'}`}>{c}</button>
        ))}
      </div>

      <ul key={filter} className="columns-2 gap-3 md:gap-5 lg:columns-3 lg:gap-6">
        {shown.map((g, i) => (
          <li key={g.src} className="mb-3 break-inside-avoid md:mb-5 lg:mb-6">
            <Reveal y={36} delay={(i % 3) * 0.06}>
              <button
                type="button"
                onClick={(e) => { opener.current = e.currentTarget; setIdx(i) }}
                aria-label={`Open photograph: ${g.caption}`}
                data-cursor="View"
                className="group relative block w-full overflow-hidden bg-cream text-left"
                style={{ aspectRatio: g.ratio }}
              >
                <Img src={g.src} alt={g.alt} sizes="(min-width:1024px) 30vw, 50vw" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-espresso/85 px-4 py-3 text-ivory transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 max-md:hidden">
                  <span className="label">{String(i + 1).padStart(2, '0')} — {g.caption}</span>
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {cur && idx !== null && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Photograph viewer"
            className="on-dark fixed inset-0 z-[100] flex flex-col bg-charcoal/96 text-ivory"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-10" onClick={(e) => e.stopPropagation()}>
              <p className="label">{String(idx + 1).padStart(2, '0')} / {n}</p>
              <button ref={closeBtn} type="button" onClick={close} aria-label="Close viewer" className="-mr-3 flex h-12 w-12 items-center justify-center hover:text-clay"><X size={26} strokeWidth={1.25} /></button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
              <AnimatePresence mode="wait">
                <motion.img
                  key={cur.src}
                  src={cur.src} alt={cur.alt}
                  onClick={(e) => e.stopPropagation()}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
                  onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1) }}
                  draggable={false}
                  initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>
              <button type="button" aria-label="Previous photograph" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center hover:text-clay md:left-6"><ArrowLeft size={28} strokeWidth={1.25} /></button>
              <button type="button" aria-label="Next photograph" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center hover:text-clay md:right-6"><ArrowRight size={28} strokeWidth={1.25} /></button>
            </div>
            <p className="px-5 py-5 text-center font-serif text-2xl italic md:py-6" onClick={(e) => e.stopPropagation()}>{cur.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
