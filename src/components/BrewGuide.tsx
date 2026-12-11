import { AnimatePresence, motion } from 'motion/react'
import { Check, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { methods, strengths, type Recipe } from '../data/brew'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const ease = [0.16, 1, 0.3, 1] as const
const R = 104
const C = 2 * Math.PI * R
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function Stat({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <div className="border-t border-espresso/20 pt-3">
      <dt className="label text-espresso/60">{label}</dt>
      <dd className="mt-1 overflow-hidden font-serif text-4xl leading-tight tabular-nums md:text-5xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={String(value)} className="inline-block" initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4, ease }}>
            {value}
          </motion.span>
        </AnimatePresence>
        {unit && <span className="ml-1 text-xl text-espresso/60">{unit}</span>}
      </dd>
    </div>
  )
}

/** Pick a method and a number of cups; the recipe scales and a timer walks you through the pour. */
export function BrewGuide() {
  const [id, setId] = useState(methods[0].id)
  const [cups, setCups] = useState(2)
  const [strength, setStrength] = useState(1)
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const base = useRef(0)

  const m = methods.find((x) => x.id === id)!
  const ratio = m.ratio + strengths[strength][1]
  const water = m.cup * cups
  const recipe: Recipe = { water, coffee: Math.round(water / ratio) }
  const done = m.timer && elapsed >= m.end
  const current = m.timer ? m.steps.reduce((at, s, i) => (elapsed >= s.at ? i : at), 0) : -1

  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => {
      const s = Math.min(m.end, (performance.now() - base.current) / 1000)
      setElapsed(s)
      if (s >= m.end) setRunning(false)
    }, 200)
    return () => window.clearInterval(t)
  }, [running, m.end])

  // a small buzz on phones when it's time for the next step
  useEffect(() => { if (running && current > 0) navigator.vibrate?.(60) }, [current, running])

  const seek = (s: number) => { base.current = performance.now() - s * 1000; setElapsed(s) }
  const toggle = () => {
    if (done) { seek(0); setRunning(true); return }
    if (!running) base.current = performance.now() - elapsed * 1000
    setRunning(!running)
  }
  const reset = () => { setRunning(false); setElapsed(0) }
  const pick = (next: string) => { setId(next); reset() }

  const progress = m.timer ? elapsed / m.end : 1
  const btn = 'flex h-11 w-11 items-center justify-center border border-espresso/25 transition-colors hover:bg-espresso hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current'

  return (
    <section id="brew" className="bg-cream py-24 md:py-36">
      <div className="gutter wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading label="Brew at home" className="lg:col-span-7">Our beans, <em className="text-terracotta">your kitchen.</em></SectionHeading>
          <Reveal className="lg:col-span-5"><p className="max-w-sm text-espresso/75">Choose a method and how many cups. We will do the maths, then press start and follow along.</p></Reveal>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* recipe */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 border-b border-espresso/20" role="group" aria-label="Brew method">
              {methods.map((x) => (
                <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => pick(x.id)} className={`relative min-h-14 px-1 pb-3 pt-2 text-left font-serif text-[clamp(1.25rem,4.4vw,2.1rem)] leading-tight transition-colors ${x.id === id ? 'text-espresso' : 'text-espresso/45 hover:text-espresso'}`}>
                  {x.name}
                  {x.id === id && <motion.span layoutId="brew-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-terracotta" transition={{ duration: 0.5, ease }} />}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={id} className="mt-5 max-w-[46ch] text-espresso/75" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{m.blurb}</motion.p>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
              <div>
                <p className="label mb-2" id="cups-label">{m.timer ? 'Cups' : 'Servings'}</p>
                <div className="flex items-center gap-3" role="group" aria-labelledby="cups-label">
                  <button type="button" className={btn} aria-label="One cup fewer" disabled={cups <= 1} onClick={() => setCups(cups - 1)}><Minus size={14} /></button>
                  <output aria-live="polite" className="w-8 text-center font-serif text-4xl leading-none tabular-nums">{cups}</output>
                  <button type="button" className={btn} aria-label="One cup more" disabled={cups >= 6} onClick={() => setCups(cups + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <div>
                <p className="label mb-2" id="strength-label">Strength</p>
                <div className="flex border border-espresso/25" role="group" aria-labelledby="strength-label">
                  {strengths.map(([name], i) => (
                    <button key={name} type="button" aria-pressed={i === strength} onClick={() => setStrength(i)} className={`label relative min-h-11 px-3 !tracking-[0.12em] transition-colors sm:px-4 ${i === strength ? 'text-ivory' : 'hover:bg-espresso/5'}`}>
                      {i === strength && <motion.span layoutId="brew-strength" className="absolute inset-0 bg-espresso" transition={{ duration: 0.4, ease }} />}
                      <span className="relative">{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              <Stat label="Coffee" value={recipe.coffee} unit="g" />
              <Stat label="Water" value={recipe.water} unit="ml" />
              <Stat label="Ratio" value={`1:${ratio}`} />
              <Stat label="Time" value={m.time} />
            </dl>
            <dl className="mt-8 grid gap-2 text-[0.95rem] sm:grid-cols-2">
              <div><dt className="label inline text-terracotta">Grind · </dt><dd className="inline text-espresso/80">{m.grind}</dd></div>
              <div><dt className="label inline text-terracotta">Water · </dt><dd className="inline text-espresso/80">{m.temp}</dd></div>
            </dl>
          </div>

          {/* timer */}
          <div className="border border-espresso/20 bg-ivory/50 p-5 sm:p-8 lg:col-span-6">
            <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,15rem)_1fr]">
              <div className="mx-auto w-full max-w-60">
                <svg viewBox="0 0 240 240" className="w-full" aria-hidden>
                  <defs><clipPath id="brew-cup"><circle cx="120" cy="120" r="92" /></clipPath></defs>
                  <g clipPath="url(#brew-cup)">
                    <motion.rect x="0" width="240" height="240" fill="#8a4c21" fillOpacity="0.16" initial={false} animate={{ y: 212 - 184 * progress }} transition={{ duration: 0.4, ease: 'linear' }} />
                  </g>
                  <circle cx="120" cy="120" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="3" />
                  <motion.circle
                    cx="120" cy="120" r={R} fill="none" stroke="var(--color-terracotta)" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 120 120)"
                    strokeDasharray={C} initial={false} animate={{ strokeDashoffset: C * (1 - progress) }} transition={{ duration: 0.3, ease: 'linear' }}
                  />
                  {m.timer && m.steps.map((s, i) => {
                    const a = (s.at / m.end) * Math.PI * 2 - Math.PI / 2
                    return <circle key={s.title} cx={120 + Math.cos(a) * R} cy={120 + Math.sin(a) * R} r="5" fill={i <= current && (elapsed > 0 || i === 0) ? 'var(--color-terracotta)' : 'var(--color-ivory)'} stroke="var(--color-terracotta)" strokeWidth="2" />
                  })}
                  <text x="120" y="122" textAnchor="middle" fill="currentColor" style={{ font: `${m.timer ? 56 : 40}px var(--font-serif)` }}>{m.timer ? mmss(elapsed) : m.time}</text>
                  <text x="120" y="152" textAnchor="middle" fill="currentColor" fillOpacity="0.6" style={{ font: '500 10px var(--font-sans)', letterSpacing: '0.2em' }}>
                    {m.timer ? (done ? 'ENJOY' : `OF ${mmss(m.end)}`) : 'OVERNIGHT'}
                  </text>
                </svg>
                {m.timer ? (
                  <div className="mt-4 flex justify-center gap-3">
                    <button type="button" onClick={toggle} className="label flex min-h-12 items-center gap-2 bg-espresso px-6 text-ivory transition-colors hover:bg-terracotta">
                      {running ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
                      {running ? 'Pause' : done ? 'Again' : elapsed ? 'Resume' : 'Start'}
                    </button>
                    <button type="button" onClick={reset} disabled={!elapsed} aria-label="Reset timer" className={`${btn} h-12 w-12`}><RotateCcw size={16} /></button>
                  </div>
                ) : (
                  <p className="mt-4 text-center text-sm text-espresso/65">No timer needed. Set a reminder for the morning.</p>
                )}
              </div>

              <ol className="space-y-1" aria-live="polite">
                {m.steps.map((s, i) => {
                  const now = i === current && (running || elapsed > 0) && !done
                  const past = m.timer && (i < current || done)
                  const body = (
                    <>
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${now ? 'border-terracotta bg-terracotta text-ivory' : past ? 'border-olive bg-olive text-ivory' : 'border-espresso/30'}`}>
                        {past ? <Check size={13} aria-hidden /> : i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-baseline gap-2">
                          <span className="font-serif text-2xl leading-tight">{s.title}</span>
                          {m.timer && <span className="label !text-[0.62rem] text-espresso/55">{mmss(s.at)}</span>}
                          {now && <span className="sr-only">(now)</span>}
                        </span>
                        <span className={`mt-1 block text-[0.92rem] leading-snug transition-opacity ${now || !m.timer || (!running && !elapsed) ? 'opacity-80' : 'opacity-55'}`}>{s.text(recipe)}</span>
                      </span>
                    </>
                  )
                  return (
                    <li key={s.title}>
                      {m.timer ? (
                        <button type="button" onClick={() => seek(s.at)} title={`Jump to ${mmss(s.at)}`} className={`flex w-full gap-3 p-2 text-left transition-colors hover:bg-espresso/5 ${now ? 'bg-terracotta/[0.07]' : ''}`}>{body}</button>
                      ) : (
                        <div className="flex gap-3 p-2">{body}</div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
