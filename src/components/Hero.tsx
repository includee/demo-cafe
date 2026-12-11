import { motion } from 'motion/react'
import { images } from '../data/images'
import { site } from '../data/site'
import { Button } from './Button'
import { Img } from './Img'
import { OpenStatus } from './OpenStatus'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[4.5rem] md:pt-24 lg:h-svh lg:min-h-[760px] lg:pt-0">
      <div className="flex flex-col lg:block">
        {/* Wordmark — deliberately runs onto the photograph */}
        <h1 className="gutter order-1 select-none pt-4 lg:absolute lg:bottom-[1.5vh] lg:left-0 lg:z-20 lg:pt-0">
          <span className="sr-only">{site.name} {site.descriptor}</span>
          <span aria-hidden className="block overflow-hidden">
            <motion.span
              className="display block text-[clamp(6rem,30vw,10rem)] leading-[0.82] md:text-[clamp(9rem,26vw,16rem)] lg:text-[clamp(10rem,16.5vw,22rem)] lg:leading-[0.78]"
              initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.4, ease, delay: 0.2 }}
            >
              {site.name}
            </motion.span>
          </span>
        </h1>

        {/* Main photograph */}
        <motion.div
          className="relative order-2 mt-4 aspect-[4/4.6] w-full lg:w-auto overflow-hidden bg-cream md:aspect-[16/11] lg:absolute lg:inset-y-24 lg:bottom-0 lg:right-0 lg:left-[36%] lg:mt-0 lg:aspect-auto"
          initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        >
          <motion.div className="absolute inset-0" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }}>
            <Img src={images.hero.src} alt={images.hero.alt} priority sizes="(min-width:1024px) 64vw, 100vw" className="h-full w-full object-cover object-[50%_40%]" />
          </motion.div>
          {/* inset photograph, layered */}
          <motion.div
            className="absolute bottom-5 right-5 hidden w-[28%] max-w-[270px] border-[10px] border-ivory sm:block lg:bottom-10 lg:right-10 lg:w-[19%]"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1.1 }}
          >
            <Img src={images.heroInset.src} alt={images.heroInset.alt} priority sizes="270px" className="aspect-[3/4] w-full object-cover" />
          </motion.div>
          <p className="label absolute right-6 top-6 hidden text-ivory/90 lg:block vertical" aria-hidden>
            {site.nameJp} — a sunlit place
          </p>
        </motion.div>

        {/* Statement + CTAs */}
        <motion.div
          className="gutter order-3 pb-14 pt-9 lg:absolute lg:left-0 lg:top-[22vh] lg:z-10 lg:w-[34%] lg:max-w-[560px] lg:pb-0 lg:pt-0"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.9 }}
        >
          <p className="label mb-5 text-terracotta">{site.descriptor} · {site.established}</p>
          <p className="display text-[clamp(1.9rem,6.4vw,2.6rem)] leading-[1.04] lg:text-[clamp(2rem,3.1vw,3.4rem)]">
            {site.tagline}
          </p>
          <OpenStatus className="mt-6 flex" />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/menu">Explore menu</Button>
            <Button to="/#visit" variant="line">Visit us</Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
