import { images } from '../data/images'
import { findItem, price as fmt } from '../lib/menu'
import { AddToList } from './AddToList'
import { Photograph, Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { Button } from './Button'
import { Link } from 'react-router-dom'

function Caption({ n, tag, title, text, item, className = '' }: { n: string; tag: string; title: string; text: string; item: string; className?: string }) {
  const found = findItem(item)
  return (
    <Reveal className={className}>
      <p className="label flex gap-3 text-terracotta"><span>{n}</span><span className="text-espresso/60">{tag}</span></p>
      <h3 className="display mt-3 text-[clamp(2.2rem,4vw,4rem)]">{title}</h3>
      <p className="mt-4 max-w-[40ch] text-espresso/75">{text}</p>
      {found && (
        <div className="mt-5 flex items-center gap-5">
          <p className="font-serif text-2xl italic">{fmt(found.item.price)}</p>
          <AddToList name={item} />
        </div>
      )}
    </Reveal>
  )
}

export function Signature() {
  return (
    <section id="signature" className="bg-cream py-24 md:py-36">
      <div className="gutter wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading num="03" label="Signature collection" className="lg:col-span-8">
            Made here, <em className="text-terracotta">worth the detour.</em>
          </SectionHeading>
          <Reveal className="lg:col-span-4"><p className="max-w-sm text-espresso/75">Five things we are proudest of — and the reason regulars return before their coffee has cooled.</p></Reveal>
        </div>

        {/* 1 — coffee: wide left */}
        <div className="mt-16 grid items-end gap-8 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Photograph photo={images.signatureCoffee} parallax className="aspect-[5/4] lg:col-span-8" sizes="(min-width:1024px) 66vw, 100vw" />
          <Caption className="lg:col-span-4 lg:pb-6" n="I" tag="Coffee" title="The Hinata Latte" text="Espresso from our house roast, roasted-barley milk, a trace of brown sugar and sea salt. Our most-ordered cup." item="Hinata Latte" />
        </div>

        {/* 2 — matcha: narrow right, offset */}
        <div className="mt-20 grid gap-8 md:mt-32 lg:grid-cols-12 lg:gap-10">
          <Caption className="order-2 lg:order-1 lg:col-span-4 lg:col-start-2 lg:self-center" n="II" tag="Matcha" title="Ceremonial matcha" text="Stone-ground leaves from a single family farm, whisked to order until the foam is fine as silk." item="Matcha Latte" />
          <Photograph photo={images.signatureMatcha} parallax className="order-1 aspect-[4/5] lg:order-2 lg:col-span-5 lg:col-start-7" sizes="(min-width:1024px) 42vw, 100vw" />
        </div>

        {/* 3 — dessert & breakfast, staggered pair */}
        <div className="mt-20 grid gap-14 md:mt-32 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div>
            <Photograph photo={images.signatureDessert} className="aspect-[4/5]" sizes="(min-width:768px) 50vw, 100vw" />
            <Caption className="mt-6" n="III" tag="Dessert" title="Tiramisu" text="Espresso-soaked sponge, mascarpone, dark cocoa. Made fresh each morning." item="Tiramisu" />
          </div>
          <div className="md:mt-32">
            <Photograph photo={images.signatureBreakfast} className="aspect-[4/5]" sizes="(min-width:768px) 50vw, 100vw" delay={0.1} />
            <Caption className="mt-6" n="IV" tag="Breakfast" title="Ricotta pancakes" text="Fluffy, berry-laden, finished with maple. Weekend regulars will fight you for the last one." item="Ricotta Pancakes" />
          </div>
        </div>
      </div>

      {/* 5 — seasonal: full-bleed band */}
      <div className="relative mt-24 min-h-[34rem] md:mt-40 md:min-h-[44rem]">
        <div className="absolute inset-0"><Photograph photo={images.seasonal} parallax className="h-full" sizes="100vw" /></div>
        <div className="on-dark gutter wrap relative flex min-h-[34rem] items-end pb-12 text-ivory md:min-h-[44rem] md:pb-20">
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" aria-hidden />
          <Reveal className="relative max-w-2xl">
            <p className="label text-clay">V · Seasonal</p>
            <h3 className="display mt-4 text-[clamp(2.8rem,7vw,7rem)]">The first bake</h3>
            <p className="mt-5 max-w-[46ch] text-ivory/85">Seventy-two-hour laminated croissants, out of the oven at 7:30. Our seasonal specials change with the market — ask what is new.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/menu" variant="light">See the full menu</Button>
              {findItem('Butter Croissant') && <AddToList name="Butter Croissant" dark />}
            </div>
          </Reveal>
        </div>
      </div>
      <p className="gutter wrap mt-6 text-xs text-espresso/60">Menu items and prices throughout this site are <Link to="/menu" className="underline underline-offset-4">demo data</Link>.</p>
    </section>
  )
}
