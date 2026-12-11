import { images } from '../data/images'
import { site } from '../data/site'
import { Photograph, Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const chapters = [
  { k: 'The beans', t: 'We started with a roaster the size of a wardrobe.', d: 'A single-kilo drum in the back room, and a stubborn belief that coffee should taste of where it grew rather than how dark it was burnt. We still roast every week, and still taste every batch before it leaves.' },
  { k: 'The bread', t: 'The oven is lit before the sun is up.', d: 'Laminated dough rests overnight. Sourdough proves slowly. By seven the room smells of butter and toasted flour — the best alarm clock we know.' },
  { k: 'The room', t: 'Built around one very good window.', d: 'Oak, plaster, linen and ceramics from friends who work with their hands. A place designed for lingering, and for the kind of afternoon light that makes everything taste better.' },
]

export function StorySection() {
  return (
    <section id="story" className="on-dark relative bg-olive py-24 text-ivory md:py-36">
      <div className="gutter wrap">
        <div className="flex items-start justify-between gap-8">
          <SectionHeading num="06" label="Our story">Slowly, <em className="text-clay">on purpose.</em></SectionHeading>
          <p className="font-jp vertical hidden text-4xl tracking-[0.4em] text-ivory/25 md:block" aria-hidden>日向の一杯</p>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Photograph photo={images.storyPortrait} parallax className="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
              <p className="label mt-4 text-ivory/60">Pour-over, by hand — {site.name}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {chapters.map((c, i) => (
              <Reveal key={c.k}>
                <article className="grid gap-4 border-t border-ivory/20 py-10 md:grid-cols-[6rem_1fr] md:py-14">
                  <p className="font-serif text-6xl italic leading-none text-clay md:text-7xl">{i + 1}</p>
                  <div>
                    <p className="label text-ivory/60">{c.k}</p>
                    <h3 className="display mt-3 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]">{c.t}</h3>
                    <p className="mt-5 max-w-[52ch] text-ivory/80">{c.d}</p>
                  </div>
                </article>
              </Reveal>
            ))}
            <div className="grid grid-cols-5 gap-4 border-t border-ivory/20 pt-10 md:gap-8">
              <Photograph photo={images.storyDetail} className="col-span-2 aspect-[3/4]" sizes="(min-width:1024px) 20vw, 40vw" />
              <Photograph photo={images.cafeInterior} className="col-span-3 mt-12 aspect-[4/3]" sizes="(min-width:1024px) 30vw, 60vw" delay={0.1} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
