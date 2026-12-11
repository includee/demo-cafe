import { images, type Photo } from './images'

/**
 * DEMO MENU – names, descriptions and prices are placeholders.
 * Edit freely: add categories, items, tags. No React changes needed.
 * Prices are plain numbers; the currency symbol is set in site.ts.
 */
export type Tag = 'V' | 'VG' | 'GF' | 'DF' | 'N'
export const tagLabels: Record<Tag, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten-free',
  DF: 'Dairy-free',
  N: 'Contains nuts',
}

export type MenuItem = {
  name: string
  description: string
  price: number
  tags?: Tag[]
  /** Optional photo – shown beside the item */
  image?: Photo
  featured?: boolean
}
export type MenuCategory = {
  id: string
  name: string
  jp?: string
  blurb: string
  image: Photo
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    jp: '珈琲',
    blurb: 'Our house roast, pulled and poured with care. Oat or whole milk on request.',
    image: images.menu.coffee,
    items: [
      { name: 'Espresso', description: 'Dense and sweet, with notes of toasted hazelnut and dark cherry.', price: 3.5, tags: ['VG', 'GF'] },
      { name: 'Flat White', description: 'Double ristretto, silky microfoam, a thin ring of crema.', price: 4.8, tags: ['V', 'GF'], featured: true },
      { name: 'Cortado', description: 'Equal parts espresso and warm milk. Small, balanced, honest.', price: 4.2, tags: ['V', 'GF'] },
      { name: 'Latte', description: 'Long, mellow and milky, finished with a latte-art pour.', price: 5, tags: ['V', 'GF'] },
      { name: 'Long Black', description: 'Two shots over hot water, preserving the crema.', price: 4, tags: ['VG', 'GF'] },
    ],
  },
  {
    id: 'specialty',
    name: 'Specialty Coffee',
    jp: '手冲',
    blurb: 'Single-origin lots brewed by hand. Ask the barista what is on the bar this week.',
    image: images.menu.specialty,
    items: [
      { name: 'Hand Pour-over', description: 'Rotating single origin, brewed to order through a ceramic dripper. Floral and bright.', price: 6.5, tags: ['VG', 'GF'], featured: true },
      { name: 'Cold-Dripped Reserve', description: 'Twelve-hour slow drip of a washed Ethiopian lot. Jasmine, peach, black tea.', price: 7, tags: ['VG', 'GF'] },
      { name: 'Siphon Brew', description: 'Theatre in a glass: vacuum-brewed, clean and aromatic.', price: 8, tags: ['VG', 'GF'] },
      { name: 'Tasting Flight', description: 'Three origins, three methods, one quiet half-hour.', price: 14, tags: ['VG', 'GF'] },
    ],
  },
  {
    id: 'tea',
    name: 'Tea',
    jp: '茶',
    blurb: 'Loose-leaf, steeped in the pot and served with a small sweet.',
    image: images.menu.tea,
    items: [
      { name: 'Hojicha', description: 'Roasted green tea, toasty and caramel-soft with almost no bitterness.', price: 4.5, tags: ['VG', 'GF'] },
      { name: 'Genmaicha', description: 'Green tea with toasted rice. Nutty, comforting.', price: 4.5, tags: ['VG', 'GF'] },
      { name: 'Earl Grey Reserve', description: 'Black tea with real bergamot peel and cornflower.', price: 4.5, tags: ['VG', 'GF'] },
      { name: 'Fresh Mint & Ginger', description: 'Garden mint and sliced ginger, steeped with a drizzle of honey.', price: 4.2, tags: ['V', 'GF', 'DF'] },
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha',
    jp: '抹茶',
    blurb: 'Stone-ground ceremonial grade, whisked by hand to order.',
    image: images.menu.matcha,
    items: [
      { name: 'Usucha', description: 'Traditional thin matcha, whisked in a bowl. Vivid, grassy, sweet.', price: 6, tags: ['VG', 'GF'] },
      { name: 'Matcha Latte', description: 'Ceremonial matcha with steamed milk, lightly sweetened.', price: 5.8, tags: ['V', 'GF'], featured: true },
      { name: 'Matcha Espresso Tonic', description: 'Matcha, a shot of espresso and tonic over a single large ice cube.', price: 6.2, tags: ['VG', 'GF'] },
      { name: 'Kuromitsu Matcha', description: 'Iced matcha with brown-sugar syrup and cream.', price: 6.5, tags: ['V', 'GF'] },
    ],
  },
  {
    id: 'cold',
    name: 'Cold Beverages',
    jp: '冷',
    blurb: 'Brewed slowly, poured over clear ice.',
    image: images.menu.cold,
    items: [
      { name: 'Iced Latte', description: 'Espresso, cold milk and clear ice.', price: 5.2, tags: ['V', 'GF'] },
      { name: 'Cold Brew', description: 'Eighteen-hour steep, chocolatey and smooth.', price: 5, tags: ['VG', 'GF'] },
      { name: 'Espresso Tonic', description: 'Bright, bittersweet and fizzy, with a twist of orange.', price: 5.5, tags: ['VG', 'GF'] },
      { name: 'Yuzu Soda', description: 'House yuzu cordial, sparkling water, fresh mint.', price: 4.8, tags: ['VG', 'GF'] },
    ],
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    jp: '朝',
    blurb: 'Served until 14:00. Eggs from a small farm, bread from our own oven.',
    image: images.menu.breakfast,
    items: [
      { name: 'Soft Egg on Sourdough', description: 'Slow-scrambled eggs, cultured butter, chives, house sourdough.', price: 12, tags: ['V'], featured: true },
      { name: 'Ricotta Pancakes', description: 'Fluffy stack, seasonal berries, maple and whipped cream.', price: 13.5, tags: ['V'] },
      { name: 'Avocado & Pickled Radish', description: 'Smashed avocado, seeded rye, chilli oil, sesame.', price: 12.5, tags: ['VG', 'DF'] },
      { name: 'Granola Bowl', description: 'Toasted oats, nuts and seeds, yoghurt, poached fruit.', price: 10, tags: ['V', 'N'] },
    ],
  },
  {
    id: 'plates',
    name: 'Small Plates',
    jp: '小皿',
    blurb: 'Light things to share, available from 11:30.',
    image: images.menu.plates,
    items: [
      { name: 'Tamago Sando', description: 'Soft-set egg salad on milk bread, crusts removed.', price: 8.5, tags: ['V'] },
      { name: 'Whipped Feta & Honey', description: 'Warm focaccia, thyme, black pepper.', price: 9, tags: ['V'] },
      { name: 'Miso Roasted Pumpkin', description: 'Sesame, spring onion, a little citrus.', price: 9.5, tags: ['VG', 'GF', 'DF'] },
      { name: 'Smoked Salmon Toast', description: 'Crème fraîche, cucumber, dill, rye.', price: 11 },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    jp: '甘味',
    blurb: 'Baked in the morning, gone by evening.',
    image: images.menu.desserts,
    items: [
      { name: 'Butter Croissant', description: 'Seventy-two-hour laminated dough. Shatters, then melts.', price: 4.2, tags: ['V'], image: images.seasonal },
      { name: 'Tiramisu', description: 'Espresso-soaked sponge, mascarpone, dark cocoa.', price: 8, tags: ['V'], featured: true, image: images.signatureDessert },
      { name: 'Basque Cheesecake', description: 'Burnt top, custardy centre, seasonal compote.', price: 8.5, tags: ['V', 'GF'] },
      { name: 'Black Sesame Financier', description: 'Warm almond cake with toasted black sesame.', price: 5, tags: ['V', 'N'] },
      { name: 'Seasonal Tart', description: 'Pâte sablée, vanilla cream, whatever the market gave us.', price: 8, tags: ['V'], image: images.editorial },
    ],
  },
  {
    id: 'signature',
    name: 'Signature Specials',
    jp: '特',
    blurb: 'The drinks we are known for, and a few that change with the weather.',
    image: images.menu.signature,
    items: [
      { name: 'Hinata Latte', description: 'Espresso, roasted-barley milk, a trace of brown sugar and sea salt.', price: 6.8, tags: ['V', 'GF'], featured: true },
      { name: 'Black Sesame Cream Coffee', description: 'Cold brew under a cloud of black sesame cream.', price: 7, tags: ['V', 'GF'] },
      { name: 'Sakura Matcha (seasonal)', description: 'Spring only. Matcha, cherry-blossom syrup, oat milk.', price: 7.2, tags: ['VG', 'GF'] },
      { name: 'Affogato Hojicha', description: 'Vanilla gelato drowned in hojicha-infused espresso.', price: 7.5, tags: ['V', 'GF'] },
    ],
  },
]

export const featuredItems = menu.flatMap((c) => c.items.filter((i) => i.featured).map((i) => ({ ...i, category: c.name })))
