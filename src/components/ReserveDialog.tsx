import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Minus, Plus, X } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { reservationLink, site } from '../data/site'
import { useDialog } from '../hooks/useDialog'
import { bookingDays, clock } from '../lib/time'

const seats = ['No preference', 'Window', 'Counter', 'Table']
const ease = [0.16, 1, 0.3, 1] as const
const chip = 'border transition-colors duration-300 disabled:cursor-not-allowed'
const on = 'border-espresso bg-espresso text-ivory'
const off = 'border-espresso/25 hover:border-espresso'

export function ReserveDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95] bg-charcoal/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <Panel onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useDialog(true, onClose, ref)

  const [days] = useState(() => bookingDays())
  const [dayKey, setDayKey] = useState(() => days.find((d) => d.times.length)?.key)
  const [time, setTime] = useState<number>()
  const [party, setParty] = useState(2)
  const [seat, setSeat] = useState(seats[0])
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [sent, setSent] = useState<string>()
  const [copied, setCopied] = useState(false)

  const day = days.find((d) => d.key === dayKey)
  const { maxParty, via } = site.reservation
  const ready = day !== undefined && time !== undefined

  const pickDay = (key: string) => {
    setDayKey(key)
    if (time !== undefined && !days.find((d) => d.key === key)?.times.includes(time)) setTime(undefined)
  }

  const message = () => [
    `Hello ${site.name},`,
    '',
    'I would like to reserve a table.',
    `Date: ${day?.long}`,
    `Time: ${time !== undefined ? clock(time) : ''}`,
    `Guests: ${party}`,
    `Seating: ${seat}`,
    `Name: ${name.trim()}`,
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
    '',
    'Thank you!',
  ].join('\n')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready || !name.trim()) return
    const text = message()
    setSent(text)
    const a = document.createElement('a')
    a.href = reservationLink(text)
    if (via === 'whatsapp') { a.target = '_blank'; a.rel = 'noopener noreferrer' }
    a.click()
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(sent ?? ''); setCopied(true) } catch { /* clipboard blocked */ }
  }

  return (
    <motion.aside
      ref={ref}
      role="dialog" aria-modal="true" aria-labelledby="reserve-title" data-lenis-prevent
      onClick={(e) => e.stopPropagation()}
      initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.6, ease }}
      className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-ivory text-espresso"
    >
      <div className="flex items-center justify-between border-b border-espresso/15 px-5 py-4 sm:px-8">
        <div>
          <p className="label text-terracotta">Book ahead · demo</p>
          <h2 id="reserve-title" className="display text-4xl">Reserve a table</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close booking" className="-mr-2 flex h-12 w-12 items-center justify-center hover:text-terracotta"><X strokeWidth={1.25} /></button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" className="flex flex-1 flex-col overflow-y-auto px-5 py-10 sm:px-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }} className="flex h-16 w-16 items-center justify-center rounded-full bg-olive text-ivory"><Check size={28} /></motion.span>
            <h3 className="display mt-6 text-5xl">Almost there.</h3>
            <p className="mt-4 max-w-[40ch] text-espresso/75" role="status">
              {via === 'whatsapp' ? 'WhatsApp' : 'Your email app'} should now be open with the details below. Press send, and we will reply to confirm your table.
            </p>
            <pre className="mt-6 whitespace-pre-wrap border border-espresso/15 bg-cream/60 p-4 font-sans text-sm leading-relaxed">{sent}</pre>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={reservationLink(sent)} className="label flex min-h-12 items-center bg-espresso px-5 text-ivory transition-colors hover:bg-terracotta" {...(via === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>Open it again</a>
              <button type="button" onClick={copy} className="label flex min-h-12 items-center gap-2 border border-espresso/30 px-5 hover:border-espresso">{copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}{copied ? 'Copied' : 'Copy details'}</button>
            </div>
            <button type="button" onClick={onClose} className="label u-link mt-8 self-start py-2">Done</button>
          </motion.div>
        ) : (
          <motion.form key="form" id="reserve-form" onSubmit={submit} className="flex-1 space-y-9 overflow-y-auto overscroll-contain px-5 py-7 sm:px-8" exit={{ opacity: 0, y: -10 }}>
            <fieldset>
              <legend className="label mb-3">Guests</legend>
              <div className="flex items-center gap-4">
                <button type="button" aria-label="One guest fewer" disabled={party <= 1} onClick={() => setParty(party - 1)} className={`${chip} ${off} flex h-12 w-12 items-center justify-center disabled:opacity-30`}><Minus size={16} /></button>
                <output aria-live="polite" className="w-20 text-center font-serif text-5xl leading-none tabular-nums">{party}</output>
                <button type="button" aria-label="One guest more" disabled={party >= maxParty} onClick={() => setParty(party + 1)} className={`${chip} ${off} flex h-12 w-12 items-center justify-center disabled:opacity-30`}><Plus size={16} /></button>
                <span className="text-espresso/70">{party === 1 ? 'guest' : 'guests'}</span>
              </div>
              {party >= maxParty && <p className="mt-3 text-sm text-terracotta">More than {maxParty}? Please call us on <a href={site.phone.href} className="underline underline-offset-4">{site.phone.display}</a>.</p>}
            </fieldset>

            <fieldset>
              <legend className="label mb-3">Day</legend>
              <ul className="scrollbar-none -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8">
                {days.map((d) => {
                  const full = !d.times.length
                  return (
                    <li key={d.key} className="snap-start">
                      <button
                        type="button" disabled={full} aria-pressed={d.key === dayKey} onClick={() => pickDay(d.key)}
                        aria-label={`${d.long}${d.closed ? ', closed' : full ? ', no times left' : ''}`}
                        className={`${chip} flex w-[4.25rem] flex-col items-center py-2.5 ${d.key === dayKey ? on : off} disabled:opacity-35`}
                      >
                        <span className="label !text-[0.6rem] !tracking-[0.14em]">{d.weekday}</span>
                        <span className="font-serif text-3xl leading-tight">{d.day}</span>
                        <span className="text-[0.7rem] opacity-70">{d.closed ? 'Closed' : full ? 'Full' : d.month}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </fieldset>

            <fieldset>
              <legend className="label mb-3">Time{day && <span className="normal-case tracking-normal text-espresso/60"> · {day.long}</span>}</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {day?.times.map((t) => (
                  <button key={t} type="button" aria-pressed={t === time} onClick={() => setTime(t)} className={`${chip} min-h-11 tabular-nums ${t === time ? on : off}`}>{clock(t)}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="label mb-3">Seating</legend>
              <div className="flex flex-wrap gap-2">
                {seats.map((s) => (
                  <button key={s} type="button" aria-pressed={s === seat} onClick={() => setSeat(s)} className={`${chip} label min-h-11 px-4 !tracking-[0.12em] ${s === seat ? on : off}`}>{s}</button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5">
              <label className="block">
                <span className="label">Your name</span>
                <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-2 block min-h-12 w-full border-b border-espresso/40 bg-transparent text-lg outline-none focus:border-terracotta" />
              </label>
              <label className="block">
                <span className="label">Anything we should know? <span className="normal-case tracking-normal text-espresso/55">(optional)</span></span>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="A birthday, a pram, an allergy…" className="mt-2 block w-full resize-none border-b border-espresso/40 bg-transparent py-2 outline-none placeholder:text-espresso/45 focus:border-terracotta" />
              </label>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {!sent && (
        <div className="border-t border-espresso/15 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <p className="min-h-6 text-sm text-espresso/75" aria-live="polite">
            {day && time !== undefined ? `${day.long} · ${clock(time)} · ${party} ${party === 1 ? 'guest' : 'guests'}${name.trim() ? '' : ' · add your name'}` : 'Pick a day and a time.'}
          </p>
          <button type="submit" form="reserve-form" disabled={!ready} className="label mt-3 flex min-h-12 w-full items-center justify-center gap-3 bg-espresso px-5 text-ivory transition-colors hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-espresso">
            Send request{via === 'whatsapp' ? ' on WhatsApp' : ''}
          </button>
          <p className="mt-2 text-xs text-espresso/60">Not a confirmed booking until we reply.</p>
        </div>
      )}
    </motion.aside>
  )
}
