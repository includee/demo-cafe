import { site, timeZone, week } from '../data/site'

/** 8.5 → "08:30" */
export const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

/** Today's date (as UTC noon, so day maths never trips over DST) and the hour, both in the café's time zone. */
export function cafeNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now)
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value)
  return { date: Date.UTC(get('year'), get('month') - 1, get('day'), 12), hour: get('hour') + get('minute') / 60 }
}

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' })
const weekday = fmt({ weekday: 'short' }), long = fmt({ weekday: 'long', day: 'numeric', month: 'long' }), month = fmt({ month: 'short' })

export type BookingDay = { key: string; weekday: string; day: number; month: string; long: string; times: number[]; closed: boolean }

/** The bookable days ahead, each with its 30-minute slots. Slots less than 30 minutes away are not offered. */
export function bookingDays(now = new Date()): BookingDay[] {
  const { date, hour } = cafeNow(now)
  const { daysAhead, lastSeating } = site.reservation
  return Array.from({ length: daysAhead }, (_, i) => {
    const d = new Date(date + i * 864e5)
    const slot = week[d.getUTCDay()]
    const times: number[] = []
    if (slot) for (let t = slot[0]; t <= slot[1] - lastSeating; t += 0.5) if (i > 0 || t > hour + 0.5) times.push(t)
    return {
      key: d.toISOString().slice(0, 10),
      weekday: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : weekday.format(d),
      day: d.getUTCDate(),
      month: month.format(d),
      long: long.format(d),
      times,
      closed: !slot,
    }
  })
}
