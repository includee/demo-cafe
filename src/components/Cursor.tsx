import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

/** Desktop-only follower that labels anything with a data-cursor="…" attribute. */
export function Cursor() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 400, damping: 35 }), sy = useSpring(y, { stiffness: 400, damping: 35 })
  const [text, setText] = useState('')

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      setText((e.target as Element).closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? '')
    }
    const hide = () => setText('')
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('click', hide)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', hide); window.removeEventListener('click', hide) }
  }, [reduce, x, y])

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[110]" style={{ x: sx, y: sy }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: text ? 1 : 0 }} transition={{ duration: 0.3 }} className="label -ml-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-terracotta text-ivory">
        {text}
      </motion.div>
    </motion.div>
  )
}
