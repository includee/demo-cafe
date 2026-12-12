import type { Caffeine, Drink, Flavour, Milk, Sweet, Temp } from '../data/drinks'

/** A missing answer means "no preference". */
export type Answers = { temp?: Temp; flavour?: Flavour; caffeine?: Caffeine; milk?: Milk; sweet?: Sweet }

const caffeineRank: Record<Caffeine, number> = { none: 0, gentle: 1, strong: 2 }
const sweetRank: Record<Sweet, number> = { dry: 0, little: 1, treat: 2 }
const weight = { temp: 35, flavour: 30, caffeine: 15, milk: 12, sweet: 8 }

function score(d: Drink, a: Answers) {
  let got = 0
  let max = 0
  const add = (w: number, fit: number) => { max += w; got += w * fit }
  if (a.temp) add(weight.temp, d.temp === a.temp ? 1 : 0)
  if (a.flavour) add(weight.flavour, d.flavour[0] === a.flavour ? 1 : d.flavour.includes(a.flavour) ? 0.6 : 0)
  if (a.caffeine) add(weight.caffeine, 1 - Math.abs(caffeineRank[d.caffeine] - caffeineRank[a.caffeine]) / 2)
  if (a.milk) add(weight.milk, d.milk === a.milk ? 1 : 0)
  if (a.sweet) add(weight.sweet, 1 - Math.abs(sweetRank[d.sweet] - sweetRank[a.sweet]) / 2)
  return max ? Math.round((got / max) * 100) : 100
}

/**
 * Best first. "No milk", "No caffeine" and the temperature are strict: a hot drink is never offered
 * to someone who asked for ice. Temperature only relaxes if nothing else would be left.
 */
export function rank(list: Drink[], a: Answers) {
  const safe = list.filter((d) => (a.milk !== 'none' || d.milk === 'none') && (a.caffeine !== 'none' || d.caffeine === 'none'))
  const right = a.temp ? safe.filter((d) => d.temp === a.temp) : safe
  return (right.length ? right : safe)
    .map((d) => ({ drink: d, match: score(d, a) }))
    .sort((x, y) => y.match - x.match)
}
