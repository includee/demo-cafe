/**
 * "Find your cup" drinks. Each name must match a menu item in menu.ts (price is read from there).
 * `layers` are drawn bottom → top: [colour, relative share]. Shares are scaled so the drink fills its vessel naturally.
 */
export type Temp = 'warm' | 'iced'
export type Flavour = 'bright' | 'roasty' | 'nutty' | 'green'
export type Caffeine = 'strong' | 'gentle' | 'none'
export type Milk = 'milk' | 'none'
export type Sweet = 'dry' | 'little' | 'treat'
/** What it is served in: demitasse/saucer cup, mug, matcha bowl or tall glass (all iced drinks). */
export type Vessel = 'cup' | 'mug' | 'bowl' | 'glass'

export type Drink = {
  name: string
  temp: Temp
  vessel: Vessel
  /** first = main character, second (optional) = hint */
  flavour: Flavour[]
  caffeine: Caffeine
  milk: Milk
  sweet: Sweet
  why: string
  layers: [string, number][]
  fizz?: boolean
}

const coffee = '#3b2013', crema = '#b97a3d', milk = '#e8d6bb', foam = '#f6ecdc', matcha = '#7f9348', tea = '#a5602a'

export const drinks: Drink[] = [
  { name: 'Espresso', temp: 'warm', vessel: 'cup', flavour: ['roasty', 'nutty'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'Short, dense and straight to the point.', layers: [[coffee, 0.26], [crema, 0.07]] },
  { name: 'Long Black', temp: 'warm', vessel: 'cup', flavour: ['roasty'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'The depth of espresso, made to linger over.', layers: [[coffee, 0.68], [crema, 0.06]] },
  { name: 'Flat White', temp: 'warm', vessel: 'cup', flavour: ['roasty', 'nutty'], caffeine: 'strong', milk: 'milk', sweet: 'dry', why: 'Strong coffee in a silky coat.', layers: [[coffee, 0.25], [crema, 0.35], [foam, 0.1]] },
  { name: 'Cortado', temp: 'warm', vessel: 'cup', flavour: ['roasty'], caffeine: 'strong', milk: 'milk', sweet: 'dry', why: 'Small, balanced and honest.', layers: [[coffee, 0.22], [crema, 0.2], [foam, 0.05]] },
  { name: 'Latte', temp: 'warm', vessel: 'mug', flavour: ['nutty', 'roasty'], caffeine: 'gentle', milk: 'milk', sweet: 'little', why: 'Long, mellow and easy.', layers: [[coffee, 0.16], [milk, 0.52], [foam, 0.12]] },
  { name: 'Hinata Latte', temp: 'warm', vessel: 'mug', flavour: ['nutty', 'roasty'], caffeine: 'gentle', milk: 'milk', sweet: 'treat', why: 'Roasted barley and brown sugar: our house hug.', layers: [['#8a5228', 0.18], [milk, 0.5], [foam, 0.14]] },
  { name: 'Hand Pour-over', temp: 'warm', vessel: 'cup', flavour: ['bright'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'Floral, clean and made slowly in front of you.', layers: [['#8c3f20', 0.7]] },
  { name: 'Siphon Brew', temp: 'warm', vessel: 'cup', flavour: ['bright', 'roasty'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'Clean, aromatic and a little theatrical.', layers: [['#76301a', 0.68]] },
  { name: 'Earl Grey Reserve', temp: 'warm', vessel: 'cup', flavour: ['bright'], caffeine: 'gentle', milk: 'none', sweet: 'dry', why: 'Black tea lifted with real bergamot.', layers: [[tea, 0.72]] },
  { name: 'Hojicha', temp: 'warm', vessel: 'cup', flavour: ['roasty', 'nutty'], caffeine: 'gentle', milk: 'none', sweet: 'little', why: 'Toasty and caramel-soft, easy any time of day.', layers: [['#8b5526', 0.72]] },
  { name: 'Genmaicha', temp: 'warm', vessel: 'cup', flavour: ['nutty', 'green'], caffeine: 'gentle', milk: 'none', sweet: 'dry', why: 'Green tea and toasted rice, quietly comforting.', layers: [['#b7a445', 0.72]] },
  { name: 'Fresh Mint & Ginger', temp: 'warm', vessel: 'mug', flavour: ['bright', 'green'], caffeine: 'none', milk: 'none', sweet: 'little', why: 'Garden mint, warm ginger and a little honey.', layers: [['#c9b862', 0.72]] },
  { name: 'Usucha', temp: 'warm', vessel: 'bowl', flavour: ['green'], caffeine: 'gentle', milk: 'none', sweet: 'dry', why: 'Matcha in its purest form, whisked in a bowl.', layers: [[matcha, 0.38], ['#a9bc6c', 0.08]] },
  { name: 'Matcha Latte', temp: 'warm', vessel: 'mug', flavour: ['green'], caffeine: 'gentle', milk: 'milk', sweet: 'little', why: 'Gentle, green and quietly energising.', layers: [[matcha, 0.62], [foam, 0.14]] },
  { name: 'Iced Latte', temp: 'iced', vessel: 'glass', flavour: ['nutty', 'roasty'], caffeine: 'gentle', milk: 'milk', sweet: 'dry', why: 'The reliable one, over clear ice.', layers: [[milk, 0.5], ['#b98b5e', 0.18], [coffee, 0.14]] },
  { name: 'Cold Brew', temp: 'iced', vessel: 'glass', flavour: ['roasty', 'nutty'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'Eighteen hours of patience, smooth and strong.', layers: [[coffee, 0.8]] },
  { name: 'Cold-Dripped Reserve', temp: 'iced', vessel: 'glass', flavour: ['bright'], caffeine: 'strong', milk: 'none', sweet: 'dry', why: 'Jasmine and peach, dripped for twelve hours.', layers: [['#8a3d1e', 0.7]] },
  { name: 'Espresso Tonic', temp: 'iced', vessel: 'glass', flavour: ['bright', 'roasty'], caffeine: 'strong', milk: 'none', sweet: 'little', why: 'Bittersweet, fizzy, with a twist of orange.', layers: [['#e3cf9c', 0.55], [coffee, 0.22]], fizz: true },
  { name: 'Matcha Espresso Tonic', temp: 'iced', vessel: 'glass', flavour: ['bright', 'green'], caffeine: 'strong', milk: 'none', sweet: 'little', why: 'Sparkling, layered and a little daring.', layers: [['#e6d9a8', 0.42], [matcha, 0.2], [coffee, 0.16]], fizz: true },
  { name: 'Yuzu Soda', temp: 'iced', vessel: 'glass', flavour: ['bright'], caffeine: 'none', milk: 'none', sweet: 'treat', why: 'Citrus, bubbles and fresh mint.', layers: [['#e9c646', 0.76]], fizz: true },
  { name: 'Kuromitsu Matcha', temp: 'iced', vessel: 'glass', flavour: ['green'], caffeine: 'gentle', milk: 'milk', sweet: 'treat', why: 'Matcha with dark brown-sugar syrup and cream.', layers: [['#4a2814', 0.14], [milk, 0.3], [matcha, 0.36]] },
  { name: 'Black Sesame Cream Coffee', temp: 'iced', vessel: 'glass', flavour: ['nutty', 'roasty'], caffeine: 'strong', milk: 'milk', sweet: 'treat', why: 'Nutty cream cloud over cold brew.', layers: [[coffee, 0.56], ['#8f877c', 0.24]] },
]
