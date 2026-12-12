import { AnimatePresence, motion } from 'motion/react'
import { Plus, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { drinks } from '../data/drinks'
import { useTray } from '../hooks/useTray'
import { rank, type Answers } from '../lib/match'
import { findItem, price } from '../lib/menu'
import { Button } from './Button'
import { DrinkArt } from './DrinkArt'
import { SectionHeading } from './SectionHeading'

const questions = [
  { key: 'temp', q: 'Warm or cool today?', a: [['warm', 'Something warm'], ['iced', 'Over ice']] },
  { key: 'flavour', q: 'Which sounds best?', a: [['bright', 'Fruity or fresh'], ['roasty', 'Deep and roasted'], ['nutty', 'Nutty and mellow'], ['green', 'Green and earthy']] },
  { key: 'caffeine', q: 'How much of a kick?', a: [['strong', 'Wake me up'], ['gentle', 'Keep it gentle'], ['none', 'No caffeine']] },
  { key: 'milk', q: 'And the milk?', a: [['milk', 'Yes, creamy'], ['none', 'No milk']] },
  { key: 'sweet', q: 'How sweet?', a: [['dry', 'Not at all'], ['little', 'Just a touch'], ['treat', 'Treat me']] },
] as const

const traits: Record<string, string> = {
  warm: 'Served warm', iced: 'Over ice', bright: 'Fruity & fresh', roasty: 'Roasted', nutty: 'Nutty', green: 'Green',
  strong: 'Strong', gentle: 'Gentle', none: 'Caffeine-free', milk: 'Creamy', dry: 'Unsweetened', little: 'Lightly sweet', treat: 'Sweet treat',
}

// only offer drinks that are still on the menu
const available = drinks.filter((d) => findItem(d.name))

export function CupFinder() {
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<string>()
  const { change } = useTray()

  const done = step >= questions.length
  const ranked = rank(available, answers)
  const pick = ranked.find((r) => r.drink.name === chosen) ?? ranked[0]
  const found = findItem(pick.drink.name)!
  const others = ranked.filter((r) => r !== pick).slice(0, 2)

  // the cup pours whatever the answers so far really lead to; it stays empty until something is chosen
  const answered = questions.filter(({ key }) => answers[key])
  const shown = answered.length || done ? pick : undefined
  const label = (key: string, v: string) => (key === 'milk' && v === 'none' ? 'No milk' : traits[v])

  const answer = (key: keyof Answers, value?: string) => {
    setAnswers((s) => ({ ...s, [key]: value }))
    setStep(step + 1)
  }
  const back = () => { setChosen(undefined); setStep(step - 1) }
  const restart = () => { setAnswers({}); setChosen(undefined); setStep(0) }

  // what the chosen drink does and does not satisfy, so a near miss is never presented as exact
  const checks = questions.flatMap(({ key }) => {
    const wanted = answers[key]
    if (!wanted) return []
    const d = pick.drink
    const ok = key === 'flavour' ? d.flavour.includes(answers.flavour!) : d[key] === wanted
    const actual = key === 'flavour' ? d.flavour[0] : d[key]
    return [{ key, ok, label: label(key, ok ? wanted : actual) }]
  })

  return (
    <section id="finder" className="gutter wrap py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
        <div className="lg:col-span-5 lg:row-start-1">
          <SectionHeading num="04" label="Find your cup">Not sure <em className="text-terracotta">what to order?</em></SectionHeading>
          <p className="mt-5 max-w-sm text-espresso/75">Five quick questions. Watch your cup pour as you answer.</p>
        </div>

        {/* one live cup for every screen: a sticky strip on phones and tablets, a large cup beside the questions on desktop */}
        <div aria-live="polite" className="sticky top-[4.75rem] z-10 flex items-center gap-4 border border-espresso/15 bg-ivory px-4 py-2 md:top-[6.25rem] lg:top-28 lg:col-span-5 lg:row-start-2 lg:block lg:self-start lg:border-0 lg:bg-transparent lg:p-0">
          <DrinkArt key={shown?.drink.name ?? 'empty'} drink={shown?.drink} className="aspect-[4/5] h-24 shrink-0 sm:h-28 lg:mx-auto lg:h-auto lg:w-full lg:max-w-64" />
          <div className="min-w-0 lg:mt-4 lg:text-center">
            <p className="label text-terracotta">{shown ? (done ? (answered.length ? 'Your cup' : 'Barista’s choice') : 'Best fit so far') : 'Your cup is empty'}</p>
            <p className="display mt-1 text-[clamp(1.6rem,6vw,2.4rem)] leading-none">{shown ? shown.drink.name : 'Pick an answer'}</p>
            <p className="mt-1.5 text-sm text-espresso/65">
              {answered.length ? answered.map(({ key }) => label(key, answers[key]!)).join(' · ') : 'It pours as you answer.'}
            </p>
          </div>
        </div>

        <div className="border border-espresso/20 p-5 sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="flex gap-2" aria-hidden>
            {questions.map((q, n) => (
              <span key={q.key} className="h-0.5 flex-1 overflow-hidden bg-espresso/15">
                <motion.span className="block h-full origin-left bg-terracotta" initial={{ scaleX: 0 }} animate={{ scaleX: n < step ? 1 : 0 }} transition={{ duration: 0.6 }} />
              </span>
            ))}
          </div>

          <div className="mt-8 min-h-[26rem] sm:min-h-[32rem]">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                {!done && (
                  <>
                    <p className="label text-terracotta">Question {step + 1} of {questions.length}</p>
                    <h3 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">{questions[step].q}</h3>
                    <div className="mt-8 grid gap-3">
                      {questions[step].a.map(([value, text]) => (
                        <button
                          key={value} type="button"
                          onClick={() => answer(questions[step].key, value)}
                          className="group flex min-h-16 items-center justify-between border border-espresso/25 px-5 text-left font-serif text-2xl transition-colors duration-300 hover:bg-espresso hover:text-ivory md:text-3xl"
                        >
                          {text}<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 flex justify-between">
                      {step > 0 ? <button type="button" onClick={back} className="label u-link py-3.5">← Back</button> : <span />}
                      <button type="button" onClick={() => answer(questions[step].key)} className="label u-link py-3.5">No preference</button>
                    </div>
                  </>
                )}
                {done && (
                  <div>
                    <p className="label text-terracotta">{checks.length ? `Your cup · ${pick.match}% match` : 'Barista’s choice'}</p>
                    <h3 className="display mt-3 text-5xl">{pick.drink.name}</h3>
                    <p className="mt-4 text-espresso/75">{pick.drink.why}</p>
                    {checks.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {checks.map((c) => (
                          <li key={c.key} className={`border px-3 py-1 text-sm ${c.ok ? 'border-olive/50 text-olive' : 'border-dashed border-terracotta text-terracotta'}`}>
                            {c.ok ? '✓ ' : 'Note: '}{c.label}
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-4 font-serif text-3xl italic">{price(found.item.price)}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => change(pick.drink.name, 1)} className="label flex min-h-12 items-center gap-2 bg-espresso px-5 text-ivory transition-colors hover:bg-terracotta"><Plus size={14} aria-hidden />Add to my list</button>
                      <Button to={`/menu?c=${found.category.id}`} variant="line">On the menu</Button>
                    </div>
                    <p className="label mt-8">You might also like</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {others.map((r) => (
                        <button key={r.drink.name} type="button" onClick={() => setChosen(r.drink.name)} className="flex items-center gap-3 border border-espresso/20 p-3 text-left transition-colors hover:border-espresso">
                          <DrinkArt drink={r.drink} className="w-12 shrink-0" />
                          <span><span className="block font-serif text-xl leading-tight">{r.drink.name}</span><span className="text-sm text-espresso/60">{checks.length ? `${r.match}% match` : price(findItem(r.drink.name)!.item.price)}</span></span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-espresso/60">Allergies? Please check with our team before ordering.</p>
                    <div className="mt-2 flex gap-6">
                      <button type="button" onClick={back} className="label u-link py-3.5">← Back</button>
                      <button type="button" onClick={restart} className="label flex min-h-11 items-center gap-2"><RotateCcw size={14} aria-hidden />Start again</button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
