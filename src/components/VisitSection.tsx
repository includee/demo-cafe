import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { mapsDirections, mapsEmbed, site } from '../data/site'
import { Button } from './Button'
import { useReserve } from '../hooks/useReserve'
import { OpenStatus } from './OpenStatus'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const row = 'flex gap-5 border-t border-espresso/20 py-6'

export function VisitSection() {
  const reserve = useReserve()
  return (
    <section id="visit" className="bg-cream py-24 md:py-36">
      <div className="gutter wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading num="08" label="Visit us">Come <em className="text-terracotta">in.</em></SectionHeading>
          <Reveal className="mt-10">
            <p className="label mb-4 text-espresso/60">Demo details — replace in src/data/site.ts</p>
            <OpenStatus className="mb-5 flex" />
            <address className="not-italic">
              <div className={row}>
                <MapPin size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-terracotta" aria-hidden />
                <div>
                  <p className="font-serif text-2xl leading-snug">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</p>
                  <a href={mapsDirections()} target="_blank" rel="noopener noreferrer" className="label u-link mt-1 inline-block py-3.5">Get directions</a>
                </div>
              </div>
              <div className={row}>
                <Phone size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-terracotta" aria-hidden />
                <div>
                  <a href={site.phone.href} className="u-link block w-fit py-2.5">{site.phone.display}</a>
                  <a href={`mailto:${site.email}`} className="u-link flex w-fit items-center gap-2 py-2.5"><Mail size={14} aria-hidden />{site.email}</a>
                </div>
              </div>
              <div className={row}>
                <Clock size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-terracotta" aria-hidden />
                <dl className="w-full">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 py-1"><dt>{h.days}</dt><dd className="tabular-nums text-espresso/75">{h.time}</dd></div>
                  ))}
                </dl>
              </div>
              <div className={`${row} border-b`}>
                <InstagramIcon className="mt-1 shrink-0 text-terracotta" />
                <a href={site.social.instagram.href} target="_blank" rel="noopener noreferrer" className="u-link -my-2 inline-block py-2.5">{site.social.instagram.handle}</a>
              </div>
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={reserve}>{site.reservation.label}</Button>
              <Button href={mapsDirections()} variant="line">Directions</Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative h-[24rem] overflow-hidden bg-sand md:h-[34rem] lg:h-full lg:min-h-[40rem]">
            <iframe
              title={`Map showing ${site.name}`}
              src={mapsEmbed()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.85] sepia-[0.25] contrast-[0.95]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
