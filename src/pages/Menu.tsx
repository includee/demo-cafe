import { Button } from '../components/Button'
import { MenuSection } from '../components/MenuSection'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { site } from '../data/site'
import { useReserve } from '../hooks/useReserve'

export default function Menu() {
  const reserve = useReserve()
  return (
    <>
      <Seo title="Menu" path="/menu" description="Coffee, specialty brews, matcha, breakfast and pastries from Hinata Café & Roastery. Demo menu." />
      <header className="gutter wrap pb-14 pt-32 md:pb-20 md:pt-44">
        <Reveal>
          <p className="label flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-current opacity-40" />The menu</p>
          <h1 className="display mt-6 text-[clamp(4.5rem,17vw,19rem)] leading-[0.8]">Menu<span className="text-terracotta">.</span></h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-espresso/75">Coffee roasted weekly, bread baked daily. <strong className="font-medium">Demo menu:</strong> every name and price here is placeholder data.</p>
            <Button onClick={reserve} variant="line">{site.reservation.label}</Button>
          </div>
        </Reveal>
      </header>
      <MenuSection />
    </>
  )
}
