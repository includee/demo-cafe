import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { AddToList } from './AddToList'
import { price as fmt } from '../lib/menu'
import { lenis } from '../lib/scroll'
import { useSearchParams } from 'react-router-dom'
import { menu, tagLabels, type MenuItem, type Tag } from '../data/menu'
import { Img } from './Img'

const ease = [0.16, 1, 0.3, 1] as const
const filters = [['V', 'Vegetarian'], ['VG', 'Vegan'], ['GF', 'Gluten-free'], ['DF', 'Dairy-free'], ['noN', 'No nuts']] as const

const passes = (item: MenuItem, f: string) => {
  const t: Tag[] = item.tags ?? []
  if (f === 'noN') return !t.includes('N')
  if (f === 'V') return t.includes('V') || t.includes('VG')
  if (f === 'DF') return t.includes('DF') || t.includes('VG')
  return t.includes(f as Tag)
}

function Item({ item, i }: { item: MenuItem; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease, delay: i * 0.06 }}
      className="flex gap-5 border-b border-espresso/15 py-6 first:pt-0 md:gap-7 md:py-8"
    >
      {item.image && (
        <Img src={item.image.src} alt={item.image.alt} sizes="120px" className="h-24 w-20 shrink-0 object-cover md:h-32 md:w-28" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-serif text-[1.65rem] leading-tight md:text-[2rem]">{item.name}</h3>
          <span aria-hidden className="mb-1.5 min-w-4 flex-1 self-end border-b border-dotted border-espresso/40" />
          <span className="font-serif text-xl tabular-nums md:text-2xl">{fmt(item.price)}</span>
        </div>
        <p className="mt-2 max-w-[52ch] text-[0.95rem] text-espresso/75">{item.description}</p>
        <div className="float-right ml-3 mt-3"><AddToList name={item.name} /></div>
        {item.tags && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Dietary information">
            {item.tags.map((t) => (
              <li key={t} title={tagLabels[t]} className="label cursor-help border border-espresso/30 px-2 py-0.5 !text-[0.62rem] !tracking-[0.14em]">
                <span aria-hidden>{t}</span><span className="sr-only">{tagLabels[t]}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  )
}

export function MenuSection() {
  const [params, setParams] = useSearchParams()
  const reduce = useReducedMotion()
  const active = menu.find((c) => c.id === params.get('c')) ?? menu[0]
  const strip = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)
  const items = useRef<HTMLDivElement>(null)

  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState<string[]>([])
  const q = query.trim().toLowerCase()
  const searching = q !== '' || diet.length > 0
  const results = searching
    ? menu.flatMap((c) => {
        const items = c.items.filter((it) => `${it.name} ${it.description} ${c.name}`.toLowerCase().includes(q) && diet.every((f) => passes(it, f)))
        return items.length ? [{ ...c, items }] : []
      })
    : []
  const found = results.reduce((s, c) => s + c.items.length, 0)

  const reset = () => { setQuery(''); setDiet([]) }
  const select = (id: string) => {
    reset()
    setParams({ c: id }, { replace: true, preventScrollReset: true, state: { keepScroll: true } })
    // Stay put, unless the reader is already further down the list: then bring the new category's start into view
    const el = items.current
    if (!el) return
    const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
    const strip = window.matchMedia('(min-width: 1024px)').matches ? 0 : nav.current?.offsetHeight ?? 0
    const target = el.getBoundingClientRect().top + window.scrollY - header - strip - 16
    if (window.scrollY <= target) return
    const l = lenis()
    if (l) l.scrollTo(target, { duration: reduce ? 0 : 0.8 })
    else window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>('[aria-current="true"]')
    if (el && strip.current) strip.current.scrollTo({ left: el.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' })
  }, [active.id, reduce])

  return (
    <section aria-label="Menu" className="gutter wrap pb-24 lg:grid lg:grid-cols-12 lg:gap-10">
      {/* category navigation */}
      <nav ref={nav} aria-label="Menu categories" className="sticky top-[4.5rem] z-30 -mx-5 border-y border-espresso/15 bg-ivory/95 backdrop-blur-sm md:-mx-10 md:top-24 lg:top-32 lg:col-span-3 lg:mx-0 lg:h-fit lg:self-start lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
        <div ref={strip} className="scrollbar-none flex gap-1 overflow-x-auto px-5 md:px-10 lg:block lg:overflow-visible lg:px-0">
          {menu.map((c, i) => {
            const on = !searching && c.id === active.id
            return (
              <button
                key={c.id}
                type="button"
                aria-current={on}
                onClick={() => select(c.id)}
                className={`group relative flex min-h-12 shrink-0 items-baseline gap-3 whitespace-nowrap px-3 py-3 text-left transition-colors lg:w-full lg:border-b lg:border-espresso/15 lg:px-0 lg:py-4 ${on ? 'text-terracotta' : 'text-espresso/70 hover:text-espresso'}`}
              >
                <span className="label hidden w-6 lg:inline">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-[1.35rem] leading-none lg:text-[1.9rem]">{c.name}</span>
                <span className="font-jp ml-auto hidden text-sm opacity-60 lg:inline" aria-hidden>{c.jp}</span>
                {on && <motion.span layoutId="tab-underline" className="absolute inset-x-3 bottom-0 h-0.5 bg-terracotta lg:hidden" />}
              </button>
            )
          })}
        </div>
      </nav>

      {/* items */}
      <div ref={items} className="mt-10 scroll-mt-40 lg:col-span-6 lg:mt-0" aria-live="polite">
        <div className="mb-10">
          <label className="flex min-h-14 items-center gap-3 border-b border-espresso/40 focus-within:border-terracotta">
            <Search size={18} aria-hidden />
            <span className="sr-only">Search the menu</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the menu…" className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none placeholder:text-espresso/50" />
          </label>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Dietary filters">
            {filters.map(([k, text]) => (
              <button key={k} type="button" aria-pressed={diet.includes(k)} onClick={() => setDiet((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))} className={`label min-h-11 border px-3 !tracking-[0.12em] transition-colors ${diet.includes(k) ? 'border-olive bg-olive text-ivory' : 'border-espresso/25 hover:border-espresso'}`}>{text}</button>
            ))}
          </div>
        </div>

        {searching ? (
          <div>
            <p className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <span>{found} {found === 1 ? 'match' : 'matches'}</span>
              <button type="button" onClick={reset} className="label u-link py-2">Clear search</button>
            </p>
            {results.map((c) => (
              <div key={c.id} className="mb-12">
                <h2 className="display mb-6 text-5xl">{c.name}</h2>
                <ul>{c.items.map((it, i) => <Item key={it.name} item={it} i={i} />)}</ul>
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={active.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              <header className="mb-8 md:mb-12">
                <h2 className="display text-[clamp(3rem,8vw,6.5rem)]">{active.name}</h2>
                <p className="mt-4 max-w-[46ch] text-espresso/75">{active.blurb}</p>
              </header>
              <ul>{active.items.map((it, i) => <Item key={it.name} item={it} i={i} />)}</ul>
            </motion.div>
          </AnimatePresence>
        )}
        <p className="label mt-10 !text-[0.66rem] leading-loose text-espresso/60">
          {Object.entries(tagLabels).map(([k, v]) => `${k} ${v}`).join('  ·  ')}
        </p>
      </div>

      {/* category photograph */}
      <aside className="mt-12 lg:col-span-3 lg:mt-0 lg:h-fit lg:self-start lg:sticky lg:top-32">
        <div className="relative aspect-[4/5] max-w-md overflow-hidden bg-cream lg:max-w-none">
          <AnimatePresence mode="popLayout">
            <motion.div key={active.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease }}>
              <Img src={active.image.src} alt={active.image.alt} sizes="(min-width:1024px) 25vw, 80vw" className="h-full w-full object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
      </aside>
    </section>
  )
}
