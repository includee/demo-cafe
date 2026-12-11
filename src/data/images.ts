/**
 * Single source of truth for every photograph on the site.
 * Replace a file in /public/images (keeping its name) and the site updates – see IMAGE_GUIDE.md.
 * Components never contain image paths.
 */
const p = (name: string) => `/images/${name}.webp`

export const images = {
  hero: { src: p('hero-interior'), alt: 'Warm café counter with pendant lights, shelves of ceramics and an espresso bar' },
  heroInset: { src: p('latte-art'), alt: 'A hand pouring milk into a cup of coffee, forming latte art' },

  introTall: { src: p('lifestyle-window'), alt: 'French press and cups on a small round table beside a bright window' },
  introSquare: { src: p('table-sunlight'), alt: 'A small glass of espresso casting a soft shadow in morning sunlight' },

  signatureCoffee: { src: p('signature-coffee'), alt: 'Two cups of latte art seen from above on a dark wooden table' },
  signatureMatcha: { src: p('matcha-drink'), alt: 'A bowl-style cup of matcha latte with leaf-shaped foam art' },
  signatureDessert: { src: p('dessert-showcase'), alt: 'A slice of tiramisu dusted with cocoa on a plate' },
  signatureBreakfast: { src: p('breakfast-table'), alt: 'Breakfast plate of pancakes with berries, coffee and fruit on a rustic table' },
  seasonal: { src: p('croissant-editorial'), alt: 'Golden croissants on dark slate dusted with flour' },
  signatureIced: { src: p('signature-iced'), alt: 'Iced coffee with swirling milk in a tall glass' },

  storyPortrait: { src: p('barista-preparation'), alt: 'Pour-over coffee being prepared with a gooseneck kettle' },
  storyDetail: { src: p('coffee-details'), alt: 'Ground coffee in a portafilter beside whole roasted beans' },
  cafeInterior: { src: p('cafe-interior'), alt: 'Wide view of a light-filled industrial café with large windows' },
  editorial: { src: p('editorial-pie'), alt: 'Berry lattice tarts on a white table with fresh herbs' },

  /** Category photographs on the menu page. Keys match the ids in menu.ts */
  menu: {
    coffee: { src: p('latte-art'), alt: 'Latte art being poured' },
    specialty: { src: p('barista-preparation'), alt: 'Pour-over preparation' },
    tea: { src: p('lifestyle-window'), alt: 'Tea service at a window table' },
    matcha: { src: p('matcha-drink'), alt: 'Matcha latte' },
    cold: { src: p('signature-iced'), alt: 'Iced coffee' },
    breakfast: { src: p('breakfast-table'), alt: 'Breakfast table' },
    plates: { src: p('gallery-07'), alt: 'Egg on toast with salad' },
    desserts: { src: p('dessert-showcase'), alt: 'Tiramisu' },
    signature: { src: p('signature-coffee'), alt: 'Signature latte art' },
  },
}

export type Photo = { src: string; alt: string }

/** Gallery order = display order. `ratio` is the crop shown in the grid. */
export const gallery: (Photo & { caption: string; ratio: string; cat: string })[] = [
  { src: p('cafe-interior'), alt: 'Wide view of the café with large factory windows', caption: 'The room, mid-morning', cat: 'Room', ratio: '3/2' },
  { src: p('gallery-01'), alt: 'A vintage espresso machine with rows of cups above', caption: 'The machine', cat: 'Bar', ratio: '4/5' },
  { src: p('croissant-editorial'), alt: 'Croissants on slate', caption: 'First bake', cat: 'Table', ratio: '1/1' },
  { src: p('barista-preparation'), alt: 'Pour-over preparation with a gooseneck kettle', caption: 'Pour-over, by hand', cat: 'Bar', ratio: '3/4' },
  { src: p('gallery-09'), alt: 'Café shelves, pendant lights and a long counter', caption: 'Behind the counter', cat: 'Room', ratio: '4/3' },
  { src: p('gallery-06'), alt: 'Chocolate cake with ganache drip', caption: 'Dark chocolate cake', cat: 'Table', ratio: '4/5' },
  { src: p('matcha-drink'), alt: 'Matcha latte with leaf foam art', caption: 'Ceremonial matcha', cat: 'Cup', ratio: '1/1' },
  { src: p('gallery-02'), alt: 'Roasted coffee beans', caption: 'Roasted this week', cat: 'Bar', ratio: '3/2' },
  { src: p('lifestyle-window'), alt: 'Window table with a French press', caption: 'Window seat', cat: 'Room', ratio: '3/4' },
  { src: p('gallery-04'), alt: 'Espresso in a navy cup seen from above', caption: 'Espresso, from above', cat: 'Cup', ratio: '1/1' },
  { src: p('breakfast-table'), alt: 'Pancakes and berries on a blue plate', caption: 'Weekend breakfast', cat: 'Table', ratio: '4/3' },
  { src: p('gallery-05'), alt: 'Portafilter and tamper on a wooden board', caption: 'Tools of the morning', cat: 'Bar', ratio: '4/5' },
  { src: p('table-sunlight'), alt: 'Espresso in a glass in strong sunlight', caption: 'Light on the table', cat: 'Cup', ratio: '3/4' },
  { src: p('editorial-pie'), alt: 'Berry lattice tarts', caption: 'Seasonal tarts', cat: 'Table', ratio: '3/2' },
  { src: p('gallery-03'), alt: 'Black coffee in a white cup on a saucer', caption: 'Black, simply', cat: 'Cup', ratio: '1/1' },
  { src: p('coffee-details'), alt: 'Ground coffee in a portafilter', caption: 'Dose', cat: 'Bar', ratio: '4/5' },
  { src: p('gallery-08'), alt: 'Coffee cup among green leaves', caption: 'Quiet corner', cat: 'Cup', ratio: '3/2' },
  { src: p('gallery-07'), alt: 'Fried egg on toast', caption: 'Egg on toast', cat: 'Table', ratio: '4/5' },
]
