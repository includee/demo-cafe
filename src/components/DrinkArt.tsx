import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import type { Drink, Vessel } from '../data/drinks'

const ease = [0.16, 1, 0.3, 1] as const
const INK = '#2b1e16'
const PAPER = '#f4eee2'

type Shape = {
  body: string
  top: number
  bottom: number
  /** how full the vessel looks when poured (leaves headspace under the rim) */
  fillTo: number
  rim: number
  shadow: number
}

const shapes: Record<Vessel, Shape> = {
  glass: { body: 'M62 60 H178 L166 258 Q165 268 154 268 H86 Q75 268 74 258 Z', top: 60, bottom: 268, fillTo: 0.84, rim: 52, shadow: 276 },
  cup: { body: 'M52 150 H188 Q188 232 160 250 H80 Q52 232 52 150 Z', top: 150, bottom: 250, fillTo: 0.86, rim: 142, shadow: 270 },
  mug: { body: 'M58 110 H182 L176 240 Q175 258 158 258 H82 Q65 258 64 240 Z', top: 110, bottom: 258, fillTo: 0.9, rim: 102, shadow: 268 },
  bowl: { body: 'M36 170 H204 Q204 250 120 262 Q36 250 36 170 Z', top: 170, bottom: 260, fillTo: 0.76, rim: 162, shadow: 278 },
}

const Handle = ({ d }: { d: string }) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <path d={d} fill="none" stroke={PAPER} strokeWidth="6.5" strokeLinecap="round" />
  </>
)

/**
 * Original cut-away illustration of a drink in the vessel it is really served in.
 * Layers are scaled so the drink fills the vessel; steam only for warm drinks, ice and bubbles only for iced ones.
 * Omit `drink` for the empty vessel.
 */
export function DrinkArt({ drink, className = '' }: { drink?: Drink; className?: string }) {
  const id = useId()
  const still = useReducedMotion()
  const vessel = drink?.vessel ?? 'glass'
  const { body, top, bottom, fillTo, rim, shadow } = shapes[vessel]

  const total = drink ? drink.layers.reduce((sum, [, share]) => sum + share, 0) : 0
  const scale = total ? (fillTo * (bottom - top)) / total : 0
  const heights = (drink?.layers ?? []).map(([, share]) => share * scale)
  const layers = (drink?.layers ?? []).map(([color], i) => ({ color, h: heights[i], y: bottom - heights.slice(0, i + 1).reduce((a, b) => a + b, 0) }))
  const surface = layers.length ? layers[layers.length - 1].y : bottom

  return (
    <svg viewBox="0 0 240 300" className={className} role="img" aria-label={drink ? `Illustration of ${drink.name}` : 'An empty cup'}>
      <clipPath id={id}><path d={body} /></clipPath>
      <ellipse cx="120" cy={shadow} rx={vessel === 'bowl' ? 92 : 74} ry="8" fill={INK} opacity="0.1" />

      {vessel === 'cup' && <ellipse cx="120" cy="256" rx="96" ry="10" fill="#eae1cf" stroke={INK} strokeWidth="2" />}
      {vessel === 'cup' && <Handle d="M188 162 C224 160 224 228 174 232" />}
      {vessel === 'mug' && <Handle d="M182 136 C228 134 228 220 177 222" />}
      {vessel === 'bowl' && <path d="M98 261 V272 H142 V261" fill={PAPER} stroke={INK} strokeWidth="2" />}

      <path d={body} fill={PAPER} fillOpacity="0.55" />
      <g clipPath={`url(#${id})`}>
        {layers.map((l, i) => (
          <motion.rect key={i} x="20" width="200" initial={{ y: bottom, height: 0, fill: l.color }} animate={{ y: l.y, height: l.h + 1, fill: l.color }} transition={{ duration: 0.9, delay: i * 0.12, ease }} />
        ))}
        {drink?.temp === 'iced' && [[84, 6, -14], [122, 20, 11], [96, 44, 24]].map(([x, dy, r], i) => (
          <motion.g key={i} initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: surface + dy }} transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease }}>
            <rect x={x} y="-8" width="34" height="34" rx="7" transform={`rotate(${r} ${x + 17} 9)`} fill="#fff" fillOpacity="0.28" stroke="#fff" strokeOpacity="0.7" />
          </motion.g>
        ))}
        {drink?.fizz && !still && [88, 104, 120, 137, 150].map((x, i) => (
          <motion.circle key={x} cx={x} r={2 + (i % 2)} fill="#fff" initial={{ cy: bottom, opacity: 0 }} animate={{ cy: [bottom, surface + 4], opacity: [0, 0.9, 0] }} transition={{ duration: 2 + (i % 3) * 0.5, delay: i * 0.35, repeat: Infinity }} />
        ))}
      </g>

      <path d={body} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {vessel === 'glass' && <path d="M74 74 L83 244" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.4" />}

      {drink?.temp === 'warm' && !still && [96, 120, 144].map((x, i) => (
        <motion.path key={x} d={`M${x} ${rim} C${x - 12} ${rim - 12} ${x + 12} ${rim - 22} ${x} ${rim - 36}`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.35, 0], y: [8, -8] }} transition={{ duration: 2.8, delay: i * 0.6, repeat: Infinity }} />
      ))}
    </svg>
  )
}
