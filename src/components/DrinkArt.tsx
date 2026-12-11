import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import type { Drink } from '../data/drinks'

const TOP = 60
const BOTTOM = 268
const ease = [0.16, 1, 0.3, 1] as const

/** Original illustration of a glass; `fill` (0–1) lets it pour as the quiz progresses. */
export function DrinkArt({ drink, fill = 1, className = '' }: { drink: Drink; fill?: number; className?: string }) {
  const id = useId()
  const still = useReducedMotion()
  const height = (share: number) => share * (BOTTOM - TOP) * fill
  const layers = drink.layers.map(([color, share], i) => {
    const below = drink.layers.slice(0, i + 1).reduce((sum, [, s]) => sum + height(s), 0)
    return { color, y: BOTTOM - below, h: height(share) }
  })
  const surface = layers[layers.length - 1].y

  return (
    <svg viewBox="0 0 240 300" className={className} role="img" aria-label={`Illustration of ${drink.name}`}>
      <clipPath id={id}><path d="M62 60 H178 L166 258 Q165 268 154 268 H86 Q75 268 74 258 Z" /></clipPath>
      <ellipse cx="120" cy="276" rx="72" ry="8" fill="#2b1e16" opacity="0.1" />

      <g clipPath={`url(#${id})`}>
        {layers.map((l, i) => (
          <motion.rect key={i} x="50" width="140" initial={{ y: BOTTOM, height: 0, fill: l.color }} animate={{ y: l.y, height: l.h + 1, fill: l.color }} transition={{ duration: 0.8, delay: i * 0.1, ease }} />
        ))}
        {drink.temp === 'iced' && fill > 0 && [[84, 6, -14], [122, 20, 11], [96, 44, 24]].map(([x, dy, r], i) => (
          <motion.g key={i} initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: surface + dy }} transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease }}>
            <rect x={x} y="-8" width="34" height="34" rx="7" transform={`rotate(${r} ${x + 17} 9)`} fill="#fff" fillOpacity="0.28" stroke="#fff" strokeOpacity="0.7" />
          </motion.g>
        ))}
        {drink.fizz && !still && fill > 0 && [88, 104, 120, 137, 150].map((x, i) => (
          <motion.circle key={x} cx={x} r={2 + (i % 2)} fill="#fff" initial={{ cy: BOTTOM, opacity: 0 }} animate={{ cy: [BOTTOM, surface + 4], opacity: [0, 0.9, 0] }} transition={{ duration: 2 + (i % 3) * 0.5, delay: i * 0.35, repeat: Infinity }} />
        ))}
      </g>

      <path d="M62 60 H178 L166 258 Q165 268 154 268 H86 Q75 268 74 258 Z" fill="none" stroke="#2b1e16" strokeWidth="2" />
      <path d="M74 74 L83 244" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.4" />

      {drink.temp === 'warm' && !still && fill > 0 && [96, 120, 144].map((x, i) => (
        <motion.path key={x} d={`M${x} 52 C${x - 12} 40 ${x + 12} 30 ${x} 16`} fill="none" stroke="#2b1e16" strokeWidth="2" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.35, 0], y: [8, -8] }} transition={{ duration: 2.8, delay: i * 0.6, repeat: Infinity }} />
      ))}
    </svg>
  )
}
