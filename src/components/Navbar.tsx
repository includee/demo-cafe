import { AnimatePresence, motion, useScroll } from 'motion/react'
import { OpenStatus } from './OpenStatus'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { nav, site } from '../data/site'
import { lockScroll } from '../lib/scroll'
import { useReserve } from '../hooks/useReserve'
import { Logo } from './Logo'
import { Button } from './Button'

const ease = [0.76, 0, 0.24, 1] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { scrollYProgress } = useScroll()
  const reserve = useReserve()
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false) }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { if (!open) return; lockScroll(true); return () => lockScroll(false) }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  // Hash links on the current page scroll in place instead of re-navigating.
  const go = (to: string) => (e: MouseEvent) => {
    const [path] = to.split('#')
    if ((path || '/') === pathname) {
      e.preventDefault()
      setOpen(false)
      window.setTimeout(() => navigate(to), open ? 350 : 0)
    }
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${scrolled && !open ? 'border-b border-espresso/10 bg-ivory/95' : 'border-b border-transparent'} ${open ? 'text-ivory' : 'text-espresso'}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)] box-content md:h-24 md:px-10 lg:gap-4 xl:px-16">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-9">
          {nav.map((n) => (
            <Link key={n.label} to={n.to} onClick={go(n.to)} aria-current={n.to === pathname ? 'page' : undefined} className="label u-link whitespace-nowrap py-2 !tracking-[0.16em] xl:!tracking-[0.22em]">
              {n.label}
            </Link>
          ))}
          <Button onClick={reserve} variant="solid" className="!min-h-11 !px-5 !py-3">Reserve</Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative -mr-3 flex h-12 w-12 shrink-0 items-center justify-center lg:hidden"
        >
          <span className="relative block h-3 w-7">
            <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-out ${open ? 'top-1/2 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1/2 h-px bg-current transition-all duration-500 ease-out ${open ? 'w-0 opacity-0' : 'w-5'}`} />
            <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-out ${open ? 'top-1/2 -rotate-45' : 'top-full'}`} />
          </span>
        </button>
      </div>

      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-terracotta" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Menu"
            className="on-dark fixed inset-0 -z-10 flex flex-col overflow-y-auto overscroll-contain bg-espresso px-[max(1.25rem,env(safe-area-inset-left))] pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(6rem+env(safe-area-inset-top))] md:px-10 [@media(max-height:500px)]:pt-[calc(4.75rem+env(safe-area-inset-top))]"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center md:mx-auto md:w-full md:max-w-3xl">
              <ul>
                {nav.map((n, i) => (
                  <li key={n.label} className="overflow-hidden border-b border-ivory/12">
                    <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.06 }}>
                      <Link to={n.to} onClick={go(n.to)} className="flex min-h-16 items-baseline gap-5 py-3 font-serif text-[clamp(2.25rem,10vw,4.5rem)] leading-none [@media(max-height:500px)]:min-h-12 [@media(max-height:500px)]:text-4xl">
                        <span className="label w-6 text-clay">0{i + 1}</span>
                        {n.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.5 }} className="mt-10 grid gap-8 sm:grid-cols-2 md:mx-auto md:w-full md:max-w-3xl">
              <div>
                <OpenStatus className="flex text-clay" />
                <p className="mt-3 text-sm text-ivory/80">{site.hours[1].days}<br />{site.hours[1].time}</p>
              </div>
              <div>
                <p className="label text-clay">Find us</p>
                <p className="mt-3 text-sm text-ivory/80">{site.address.lines.join(', ')}</p>
              </div>
              <Button onClick={() => { setOpen(false); reserve() }} variant="light" className="sm:col-span-2 justify-between">{site.reservation.label}</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
