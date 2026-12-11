import { menu } from '../data/menu'
import { site } from '../data/site'

export const price = (n: number) => `${site.currency}${Number.isInteger(n) ? n : n.toFixed(2)}`
export const findItem = (name: string) => {
  for (const c of menu) {
    const item = c.items.find((i) => i.name === name)
    if (item) return { item, category: c }
  }
}
