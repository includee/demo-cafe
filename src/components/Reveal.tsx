import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { Img } from './Img'
import type { Photo } from '../data/images'

const ease = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Photograph that unveils with a clip-path wipe and a slow settle, with optional parallax drift. */
export function Photograph({
  photo, className = '', sizes, priority, parallax = false, delay = 0, imgClassName = '',
}: { photo: Photo; className?: string; sizes?: string; priority?: boolean; parallax?: boolean; delay?: number; imgClassName?: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const animate = !reduce
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-cream ${className}`}
      initial={animate ? { clipPath: 'inset(0 0 100% 0)' } : false}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 1.3, ease, delay }}
    >
      <motion.div
        className="absolute inset-0"
        style={parallax && animate ? { y, scale: 1.16 } : undefined}
        initial={animate ? { scale: 1.2 } : false}
        whileInView={parallax ? undefined : { scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease, delay }}
      >
        <Img src={photo.src} alt={photo.alt} sizes={sizes} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
      </motion.div>
    </motion.div>
  )
}
