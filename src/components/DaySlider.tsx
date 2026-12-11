import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { day } from '../data/experiences'
import { findItem, price } from '../lib/menu'
import { Img } from './Img'
import { SectionHeading } from './SectionHeading'

const nearest = () => {
  const h = new Date().getHours()
  return day.reduce((best, m, i) => (Math.abs(m.hour - h) < Math.abs(day[best].hour - h) ? i : best), 0)
}

export function DaySlider() {
  const [i, setI] = useState(nearest)
  const m = day[i]
  const found = findItem(m.pick)
  // position of the sun along the arc
  const a = Math.PI * (1 - (0.08 + (i / (day.length - 1)) * 0.84))
  const sun = { x: 200 + Math.cos(a) * 180, y: 200 - Math.sin(a) * 180 }

  return (
    <section id="day" className={`py-24 transition-colors duration-1000 md:py-36 ${m.ink === '#f4eee2' ? 'on-dark' : ''}`} style={{ background: m.bg, color: m.ink }}>
      <div className="gutter wrap">
        <SectionHeading num="02" label="A day at Hinata">Follow the <em>light.</em></SectionHeading>
        <p className="mt-5 max-w-md opacity-75">Drag the sun across the day and see what the room is doing.</p>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/11] lg:col-span-7">
            <AnimatePresence initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
                <Img src={m.photo.src} alt={m.photo.alt} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <svg viewBox="0 0 400 220" className="mx-auto w-full max-w-md" aria-hidden>
              <path d="M20 200 A180 180 0 0 1 380 200" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 7" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeOpacity=".35" />
              <motion.g initial={false} animate={sun} transition={{ type: 'spring', stiffness: 70, damping: 16 }}>
                <circle r="30" fill="#c9774f" opacity=".25" />
                <circle r="16" fill="#c9774f" />
              </motion.g>
              <text x="200" y="185" textAnchor="middle" fill="currentColor" style={{ font: '64px var(--font-serif)' }}>{m.time}</text>
            </svg>

            <input type="range" min={0} max={day.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Time of day" aria-valuetext={`${m.time}, ${m.title}`} className="sun-range mt-4 w-full" />
            <div className="mt-1 flex justify-between">
              {day.map((d, n) => (
                <button key={d.time} type="button" onClick={() => setI(n)} aria-pressed={n === i} className={`min-h-11 min-w-11 text-xs tabular-nums transition-opacity ${n === i ? 'font-semibold' : 'opacity-60 hover:opacity-100'}`}>{d.time}</button>
              ))}
            </div>

            <div className="mt-6 min-h-[16rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                  <h3 className="display text-5xl md:text-6xl">{m.title}</h3>
                  <p className="mt-4 max-w-[44ch] opacity-80">{m.text}</p>
                  {found && (
                    <Link to={`/menu?c=${found.category.id}`} className="mt-6 inline-flex min-h-11 flex-wrap items-center gap-x-3 border-b border-current">
                      <span className="label">Order then</span>
                      <span className="font-serif text-2xl">{m.pick} — {price(found.item.price)}</span>
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
