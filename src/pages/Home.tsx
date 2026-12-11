import { BrewGuide } from '../components/BrewGuide'
import { CupFinder } from '../components/CupFinder'
import { DaySlider } from '../components/DaySlider'
import { Marquee } from '../components/Marquee'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { LatteArt } from '../components/LatteArt'
import { MenuPreview } from '../components/MenuPreview'
import { Seo } from '../components/Seo'
import { Signature } from '../components/Signature'
import { StorySection } from '../components/StorySection'
import { VisitSection } from '../components/VisitSection'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Marquee />
      <Intro />
      <DaySlider />
      <Signature />
      <CupFinder />
      <LatteArt />
      <MenuPreview />
      <StorySection />
      <BrewGuide />
      <Gallery />
      <VisitSection />
    </>
  )
}
