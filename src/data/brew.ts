/**
 * "Brew at home" guide. Ratios are grams of water per gram of coffee.
 * `cup` is the water (ml ≈ g) used per cup. Step text is a function so amounts scale with the recipe.
 * Steps with `at` (seconds) drive the timer; set `timer: false` for methods that take hours.
 */
export type Recipe = { coffee: number; water: number }
export type BrewStep = { at: number; title: string; text: (r: Recipe) => string }
export type Method = {
  id: string
  name: string
  blurb: string
  ratio: number
  cup: number
  grind: string
  temp: string
  time: string
  timer: boolean
  end: number
  steps: BrewStep[]
}

const r5 = (n: number) => Math.round(n / 5) * 5

export const methods: Method[] = [
  {
    id: 'pourover', name: 'Pour-over', blurb: 'Clean, bright and floral. Our favourite way to taste a single origin.',
    ratio: 16, cup: 250, grind: 'Medium-fine, like table salt', temp: '93 °C', time: '3 min', timer: true, end: 180,
    steps: [
      { at: 0, title: 'Bloom', text: (r) => `Pour ${r5(r.coffee * 2)} g of water, just enough to wet every ground. Watch it rise and breathe.` },
      { at: 45, title: 'First pour', text: (r) => `Pour slowly in small circles up to ${r5(r.water * 0.6)} g.` },
      { at: 80, title: 'Second pour', text: (r) => `Top up to ${r.water} g, keeping the coffee bed level.` },
      { at: 120, title: 'Drawdown', text: () => 'Give the dripper one gentle swirl and let it drain through.' },
    ],
  },
  {
    id: 'press', name: 'French press', blurb: 'Round, heavy-bodied and forgiving. Breakfast in a jug.',
    ratio: 15, cup: 250, grind: 'Coarse, like sea salt', temp: '95 °C', time: '4½ min', timer: true, end: 270,
    steps: [
      { at: 0, title: 'Pour', text: (r) => `Add all ${r.water} g of water and make sure every ground is wet.` },
      { at: 30, title: 'Steep', text: () => 'Lid on, plunger up. Leave it alone.' },
      { at: 240, title: 'Break & press', text: () => 'Stir the crust three times, skim the foam, then press slowly.' },
      { at: 260, title: 'Serve', text: () => 'Pour it all out straight away, so it does not turn bitter.' },
    ],
  },
  {
    id: 'cold', name: 'Cold brew', blurb: 'Smooth, chocolatey and low in acidity. Made tonight, poured tomorrow.',
    ratio: 8, cup: 125, grind: 'Coarse, like breadcrumbs', temp: 'Cold, filtered water', time: '16–18 h', timer: false, end: 0,
    steps: [
      { at: 0, title: 'Combine', text: (r) => `Stir ${r.coffee} g of coffee into ${r.water} g of cold water in a jar.` },
      { at: 0, title: 'Steep', text: () => 'Cover and leave in the fridge for 16 to 18 hours.' },
      { at: 0, title: 'Strain', text: () => 'Filter through a paper filter or a fine cloth. Keeps for a week.' },
      { at: 0, title: 'Serve', text: (r) => `Dilute 1:1 with water or milk over ice. Makes about ${r.water * 2} ml.` },
    ],
  },
]

export const strengths = [['Mild', 1.5], ['Balanced', 0], ['Strong', -1.5]] as const
