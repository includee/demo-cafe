import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

type Mode = 'idle' | 'link' | 'label' | 'hide'
type Splash = { id: number; x: number; y: number }

const DROPS = [0, 60, 120, 180, 240, 300]
let splashId = 0

/**
 * Desktop-only coffee cursor: a bean that tilts with your motion, a ring that trails behind and swells over
 * links, a labelled disc for anything with data-cursor="…", and a small coffee splash on click.
 * Touch devices, reduced-motion users and form fields keep the normal pointer.
 */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<Mode>('idle')
  const [text, setText] = useState('')
  const [down, setDown] = useState(false)
  const [splashes, setSplashes] = useState<Splash[]>([])

  const x = useMotionValue(-100), y = useMotionValue(-100)
  const bx = useSpring(x, { stiffness: 900, damping: 45, mass: 0.3 }), by = useSpring(y, { stiffness: 900, damping: 45, mass: 0.3 })
  const rx = useSpring(x, { stiffness: 180, damping: 22 }), ry = useSpring(y, { stiffness: 180, damping: 22 })
  const tilt = useMotionValue(0)
  const tiltSpring = useSpring(tilt, { stiffness: 220, damping: 14 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')

    let lastX = 0
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      tilt.set(Math.max(-40, Math.min(40, (e.clientX - lastX) * 3)))
      lastX = e.clientX
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element
      const label = t.closest?.('[data-cursor]')?.getAttribute('data-cursor')
      if (t.closest?.('input, textarea, select, [contenteditable="true"]')) { setMode('hide'); setText('') }
      else if (label) { setMode('label'); setText(label) }
      else if (t.closest?.('a, button, summary, label, [role="button"]')) { setMode('link'); setText('') }
      else { setMode('idle'); setText('') }
    }
    const press = (e: PointerEvent) => {
      setDown(true)
      const id = ++splashId
      setSplashes((s) => [...s.slice(-3), { id, x: e.clientX, y: e.clientY }])
    }
    const release = () => setDown(false)
    const calm = () => { setMode((m) => (m === 'label' ? 'idle' : m)); setText('') }
    const leave = () => { x.set(-100); y.set(-100) }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    window.addEventListener('scroll', calm, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('scroll', calm)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [reduce, x, y, tilt])

  if (!enabled) return null

  const hidden = mode === 'hide'
  const ring = mode === 'label' ? 84 : mode === 'link' ? 58 : 34

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110] overflow-hidden">
      {/* trailing ring */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="flex items-center justify-center rounded-full border"
          initial={false}
          animate={{
            width: ring, height: ring, x: -ring / 2, y: -ring / 2,
            scale: down ? 0.82 : 1, opacity: hidden ? 0 : 1,
            backgroundColor: mode === 'label' ? 'rgba(164,74,46,1)' : mode === 'link' ? 'rgba(201,119,79,0.18)' : 'rgba(201,119,79,0)',
            borderColor: mode === 'label' ? 'rgba(164,74,46,1)' : 'rgba(201,119,79,0.85)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <span className="label !text-[0.7rem] text-ivory" style={{ opacity: mode === 'label' ? 1 : 0, transition: 'opacity .2s' }}>{text}</span>
        </motion.div>
      </motion.div>

      {/* coffee bean */}
      <motion.div className="absolute left-0 top-0" style={{ x: bx, y: by }}>
        <motion.div
          className="-ml-[9px] -mt-[12px]"
          style={{ rotate: tiltSpring }}
          initial={false}
          animate={{ scale: hidden || mode === 'label' ? 0 : down ? 0.75 : mode === 'link' ? 0.6 : 1, opacity: hidden ? 0 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        >
          <svg width="18" height="24" viewBox="0 0 18 24" className="drop-shadow-[0_1px_1px_rgba(244,238,226,0.8)]">
            <ellipse cx="9" cy="12" rx="7.5" ry="10.5" fill="#2b1e16" stroke="#f4eee2" strokeWidth="1.2" />
            <ellipse cx="6.5" cy="7.5" rx="2" ry="3.5" fill="#fff" opacity="0.18" transform="rotate(12 6.5 7.5)" />
            <path d="M9 2.5 C4.5 8 13.5 16 9 21.5" fill="none" stroke="#c9774f" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>

      {/* click splash: a ripple and a few droplets */}
      <AnimatePresence>
        {splashes.map((s) => (
          <motion.div key={s.id} className="absolute" style={{ left: s.x, top: s.y }} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.7 }} onAnimationComplete={() => setSplashes((all) => all.filter((a) => a.id !== s.id))}>
            <motion.span className="absolute -ml-4 -mt-4 block h-8 w-8 rounded-full border-2 border-terracotta" initial={{ scale: 0.3, opacity: 0.9 }} animate={{ scale: 2.4, opacity: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }} />
            {DROPS.map((deg) => (
              <motion.span
                key={deg} className="absolute -ml-[3px] -mt-[3px] block h-1.5 w-1.5 rounded-full bg-espresso"
                initial={{ x: 0, y: 0, scale: 1 }}
                animate={{ x: Math.cos((deg * Math.PI) / 180) * 26, y: Math.sin((deg * Math.PI) / 180) * 26, scale: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
