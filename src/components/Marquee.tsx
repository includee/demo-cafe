import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform, useVelocity } from 'motion/react'
import { marquee } from '../data/experiences'

/** Kinetic band: drifts on its own and speeds up / reverses with your scrolling. */
export function Marquee() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const pos = useMotionValue(0)
  const x = useTransform(pos, (v) => `${((v % 50) - 50) % 50}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const boost = Math.max(-8, Math.min(8, velocity.get() / 180))
    pos.set(pos.get() - (Math.min(delta, 50) / 1000) * (1.2 + boost))
  })

  return (
    <div className="overflow-hidden bg-terracotta py-4 text-ivory md:py-6">
      <p className="sr-only">{marquee.join(', ')}</p>
      <motion.div aria-hidden className="flex w-max" style={{ x }}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[...marquee, ...marquee].map((w, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap pr-8 font-serif text-4xl italic md:text-6xl">
                {w}<span className="text-2xl not-italic">✺</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
