import { useEffect, useState } from 'react'
import { timeZone, week } from '../data/site'

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

function getStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)!.value
  const d = days.indexOf(get('weekday'))
  const h = Number(get('hour')) + Number(get('minute')) / 60
  const today = week[d]
  if (today && h >= today[0] && h < today[1]) return { open: true, text: `Open now · until ${clock(today[1])}` }
  for (let i = 0; i <= 7; i++) {
    const slot = week[(d + i) % 7]
    if (!slot || (i === 0 && h >= slot[0])) continue
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : days[(d + i) % 7]
    return { open: false, text: `Closed · opens ${when} ${clock(slot[0])}` }
  }
  return { open: false, text: 'Closed' }
}

export function OpenStatus({ className = '' }: { className?: string }) {
  const [s, setS] = useState(() => getStatus())
  useEffect(() => { const t = window.setInterval(() => setS(getStatus()), 60_000); return () => window.clearInterval(t) }, [])
  return (
    <p className={`label items-center gap-2.5 ${className || 'inline-flex'}`}>
      <span className="relative flex h-2 w-2" aria-hidden>
        {s.open && <span className="absolute inset-0 animate-ping rounded-full bg-[#6f8f4a] opacity-60" />}
        <span className={`relative h-2 w-2 rounded-full ${s.open ? 'bg-[#6f8f4a]' : 'bg-clay'}`} />
      </span>
      {s.text}
    </p>
  )
}
