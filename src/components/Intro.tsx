import { images } from '../data/images'
import { Photograph, Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const principles = [
  ['Roast small', 'Beans roasted in modest batches each week, so every cup is only days old.'],
  ['Bake early', 'Dough is laid down the night before. Bread and pastry leave the oven before we open.'],
  ['Slow down', 'No laptops-in-a-hurry, no paper cups. Sit by the window and stay a while.'],
]

export function Intro() {
  return (
    <section id="philosophy" className="gutter wrap py-24 md:py-36 lg:py-44">
      <div className="grid gap-10 lg:grid-cols-12">
        <SectionHeading num="01" label="Philosophy" className="lg:col-span-3" />
        <Reveal className="lg:col-span-9">
          <p className="display text-[clamp(2.2rem,5.4vw,5.6rem)] leading-[1]">
            We believe a cup of coffee is <em className="text-terracotta">a small room</em> you can walk into — warm, quiet, and entirely yours for a while.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-8">
        <Photograph photo={images.introTall} parallax className="aspect-[4/5] lg:col-span-5" sizes="(min-width:1024px) 40vw, 100vw" />

        <div className="flex flex-col justify-between gap-16 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="max-w-[44ch] text-lg leading-relaxed text-espresso/80 md:text-xl">
              Hinata means <em>a sunlit place</em>. We wanted a café that feels like the best seat in the house at ten in the morning: honest materials, good light, and food that tastes of exactly what it is.
            </p>
          </Reveal>

          <ol className="border-t border-espresso/20">
            {principles.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="grid grid-cols-[3rem_1fr] gap-4 border-b border-espresso/20 py-6 md:grid-cols-[4rem_12rem_1fr]">
                  <span className="label pt-1.5 text-terracotta">0{i + 1}</span>
                  <h3 className="font-serif text-3xl leading-none">{t}</h3>
                  <p className="col-span-2 text-[0.95rem] text-espresso/75 md:col-span-1">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Photograph photo={images.introSquare} className="ml-auto aspect-square w-[72%] lg:-mb-24 lg:w-[62%]" sizes="(min-width:1024px) 30vw, 70vw" delay={0.1} />
        </div>
      </div>
    </section>
  )
}
