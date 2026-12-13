import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import type { Drink } from '../data/drinks'

const ease = [0.16, 1, 0.3, 1] as const
const INK = '#2b1e16'
const PAPER = '#f4eee2'

/** One constant tumbler. Outer outline, inner cavity (the glass wall and thick base show around it). */
const OUTER = 'M60 46 H180 L170 262 Q169 274 156 274 H84 Q71 274 70 262 Z'
const INNER = 'M65 46 H175 L166 256 Q165 260 158 260 H82 Q75 260 74 256 Z'
const TOP = 46
const BOTTOM = 258
const FILL_TO = 0.86
const SLOTS = 4

/** Ice sits a little above/below the surface so it floats the way real cubes do. [x, dy, rotation, size] */
const cubes: [number, number, number, number][] = [[80, -14, -12, 30], [118, -6, 14, 30], [98, 20, 24, 28], [124, 44, -8, 26]]
const drips: [number, number, number][] = [[76, 120, 2.2], [160, 168, 1.8], [88, 214, 2], [150, 96, 1.6], [70, 176, 1.5]]

/**
 * A drink poured into one constant glass. Answers change what is inside: the layers re-pour in place,
 * warm drinks gain steam, iced drinks gain ice and a frosted, beaded glass, fizzy drinks gain bubbles.
 * Omit `drink` for the empty glass.
 */
export function DrinkArt({ drink, className = '' }: { drink?: Drink; className?: string }) {
  const id = useId()
  const still = useReducedMotion()
  const iced = drink?.temp === 'iced'
  const warm = drink?.temp === 'warm'

  const total = drink ? drink.layers.reduce((sum, [, share]) => sum + share, 0) : 0
  const scale = total ? (FILL_TO * (BOTTOM - TOP)) / total : 0
  const poured = (drink?.layers ?? []).map(([color, share]) => ({ color, h: share * scale }))
  const surface = BOTTOM - poured.reduce((sum, l) => sum + l.h, 0)
  const topColor = poured.length ? poured[poured.length - 1].color : PAPER

  // a fixed number of layer slots, so a layer that disappears collapses smoothly instead of vanishing
  let floor = BOTTOM
  const slots = Array.from({ length: SLOTS }, (_, i) => {
    const l = poured[i]
    if (!l) return { color: topColor, y: surface, h: 0 }
    floor -= l.h
    return { color: l.color, y: floor, h: l.h + 0.5 }
  })

  return (
    <svg viewBox="0 0 240 300" className={className} role="img" aria-label={drink ? `Illustration of ${drink.name}` : 'An empty glass'}>
      <defs>
        <clipPath id={`${id}c`}><path d={INNER} /></clipPath>
        <linearGradient id={`${id}d`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.26" />
        </linearGradient>
        <filter id={`${id}s`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" /></filter>
      </defs>

      <ellipse cx="120" cy="282" rx="68" ry="7" fill={INK} opacity="0.12" />

      {/* the empty glass, tinted a touch cooler when it is cold */}
      <motion.path d={OUTER} initial={false} animate={{ fill: iced ? '#e3eef0' : PAPER, fillOpacity: iced ? 0.7 : 0.55 }} transition={{ duration: 0.8 }} />

      <g clipPath={`url(#${id}c)`}>
        {slots.map((s, i) => (
          <motion.rect key={i} x="40" width="160" initial={{ y: BOTTOM, height: 0, fill: s.color }} animate={{ y: s.y, height: s.h, fill: s.color }} transition={{ duration: 0.9, delay: i * 0.08, ease }} />
        ))}

        {/* liquid surface: a lighter meniscus line, so it reads as liquid rather than a flat block */}
        <motion.ellipse cx="120" rx="53" ry="4.5" fill="#fff" initial={{ cy: BOTTOM, opacity: 0 }} animate={{ cy: surface, opacity: poured.length ? 0.22 : 0 }} transition={{ duration: 0.9, ease }} />

        <AnimatePresence>
          {iced && cubes.map(([x, dy, r, size], i) => (
            <motion.g key={i} initial={{ opacity: 0, y: -70 }} animate={{ opacity: 1, y: surface + dy }} exit={{ opacity: 0, y: surface + dy + 14, transition: { duration: 0.4 } }} transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease }}>
              <motion.g animate={still ? undefined : { y: [0, -2.5, 0] }} transition={{ duration: 3.5 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}>
                <g transform={`rotate(${r} ${x + size / 2} ${size / 2})`}>
                  <rect x={x} y="0" width={size} height={size} rx="6" fill="#eaf6fb" fillOpacity="0.38" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.4" />
                  <path d={`M${x + 5} ${size - 6} V${6} H${size + x - 8}`} fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
                </g>
              </motion.g>
            </motion.g>
          ))}
        </AnimatePresence>

        {drink?.fizz && !still && [88, 104, 120, 137, 150].map((x, i) => (
          <motion.circle key={x} cx={x} r={1.8 + (i % 2)} fill="#fff" initial={{ cy: BOTTOM, opacity: 0 }} animate={{ cy: [BOTTOM - 6, surface + 4], opacity: [0, 0.9, 0] }} transition={{ duration: 2 + (i % 3) * 0.5, delay: i * 0.35, repeat: Infinity }} />
        ))}

        {/* glass depth: darker edges, lighter middle */}
        <rect x="40" y={TOP} width="160" height={BOTTOM - TOP + 4} fill={`url(#${id}d)`} />
      </g>

      {/* thick glass base */}
      <path d="M74 258 Q75 262 82 262 H158 Q165 262 166 258" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
      <path d={OUTER} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M72 62 L79 244" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <path d="M168 70 L163 150" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.3" />

      {/* condensation beads on a cold glass */}
      <AnimatePresence>
        {iced && drips.map(([x, y, r], i) => (
          <motion.g key={i} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r={r} fill="#fff" fillOpacity="0.7" stroke="#9db8c2" strokeOpacity="0.6" strokeWidth="0.6" />
            <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#fff" />
          </motion.g>
        ))}
      </AnimatePresence>

      {/* warm drinks: soft, drifting steam above the rim */}
      <AnimatePresence>
        {warm && (
          <motion.g key="steam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            {[92, 120, 148].map((x, i) => (
              <motion.path
                key={x}
                d={`M${x} ${TOP - 2} C${x - 14} ${TOP - 16} ${x + 14} ${TOP - 28} ${x} ${TOP - 44} S${x + 10} ${TOP - 62} ${x} ${TOP - 70}`}
                fill="none" stroke="#6b5a4c" strokeWidth="5" strokeLinecap="round" filter={`url(#${id}s)`}
                initial={{ opacity: 0 }}
                animate={still ? { opacity: 0.22 } : { opacity: [0, 0.34, 0], y: [10, -14], x: [0, i % 2 ? 5 : -5] }}
                transition={{ duration: 3.4, delay: i * 0.8, repeat: Infinity, ease: 'easeOut' }}
              />
            ))}
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
