import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { findItem, price } from '../lib/menu'
import { Img } from './Img'
import { featuredItems, menu } from '../data/menu'
import { Button } from './Button'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function MenuPreview() {
  const [name, setName] = useState(featuredItems[0].name)
  const photo = findItem(name)!.category.image
  return (
    <section id="menu" className="gutter wrap py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading num="05" label="The menu">From the <em className="text-terracotta">bar</em> and the oven</SectionHeading>

          <ul className="mt-12 border-t border-espresso/20">
            {featuredItems.map((it, i) => (
              <Reveal key={it.name} delay={i * 0.05}>
                <li className="border-b border-espresso/20">
                  <Link
                    to={`/menu?c=${findItem(it.name)!.category.id}`}
                    onPointerEnter={() => setName(it.name)} onFocus={() => setName(it.name)}
                    className={`flex items-baseline gap-3 py-5 transition-[color,padding] duration-500 hover:pl-3 ${name === it.name ? 'lg:text-terracotta' : ''}`}
                  >
                  <span className="label w-28 shrink-0 text-terracotta max-sm:hidden">{it.category}</span>
                  <span className="font-serif text-2xl md:text-3xl">{it.name}</span>
                  <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-espresso/40" />
                  <span className="font-serif text-xl">{price(it.price)}</span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2" aria-label="Jump to a menu category">
              {menu.map((c) => (
                <Link key={c.id} to={`/menu?c=${c.id}`} className="label min-h-11 border border-espresso/30 px-4 py-3 transition-colors hover:bg-espresso hover:text-ivory">{c.name}</Link>
              ))}
            </div>
            <div className="mt-8"><Button to="/menu">Open the full menu</Button></div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-cream max-lg:hidden lg:sticky lg:top-28">
            <AnimatePresence initial={false}>
              <motion.div key={photo.src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
                <Img src={photo.src} alt={photo.alt} sizes="45vw" className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
