import { CalendarDays, MapPin, UtensilsCrossed } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mapsDirections } from '../data/site'
import { useReserve } from '../hooks/useReserve'

const item = 'label flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-1 !text-[0.66rem] !tracking-[0.12em] min-[380px]:!tracking-[0.18em] [&>span]:max-w-full [&>span]:truncate'

/** Thumb-reach shortcuts on phones. */
export function MobileBar() {
  const [show, setShow] = useState(false)
  const reserve = useReserve()
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <nav aria-label="Quick actions" inert={!show} className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 divide-x divide-ivory/15 bg-espresso pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] text-ivory transition-transform duration-500 md:hidden ${show ? '' : 'translate-y-full'}`}>
      <Link to="/menu" className={item}><UtensilsCrossed size={18} strokeWidth={1.4} aria-hidden /><span>Menu</span></Link>
      <a href={mapsDirections()} target="_blank" rel="noopener noreferrer" className={item}><MapPin size={18} strokeWidth={1.4} aria-hidden /><span>Directions</span></a>
      <button type="button" onClick={reserve} className={item}><CalendarDays size={18} strokeWidth={1.4} aria-hidden /><span>Reserve</span></button>
    </nav>
  )
}
