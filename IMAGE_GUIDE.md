# Image guide

> **Honest note:** no image-generation tool was available when this site was built, so the photographs are
> **temporary Unsplash stand-ins** (licensed for free use; see `public/images/generated/SOURCES.txt` for the
> source photo IDs). They are *not* AI-generated. Swap them for your own or AI-generated photography using the steps below.

All paths are centralised in **`src/data/images.ts`** – components never contain image URLs.

## How to replace a photograph (recommended)

1. Put your new photo in `public/images/generated/` using the **same base name** (e.g. `hero-interior.jpg`; `.jpg/.jpeg/.png/.webp` all work). Delete/overwrite the old original.
2. Run `npm run images`. This rebuilds `public/images/hero-interior.webp` (1800 px) and `hero-interior-800.webp` (mobile) at once.
3. Refresh the browser. Done – no code changes.

Quick way: overwrite `public/images/<name>.webp` **and** `<name>-800.webp` yourself. (The site serves the `-800` file to phones, so both must change.)

## Add a new photograph

1. Drop `my-new-photo.jpg` into `public/images/generated/`, run `npm run images`.
2. For the gallery, add a line to the `gallery` array in `src/data/images.ts`:
   `{ src: p('my-new-photo'), alt: 'Describe it', caption: 'Short caption', ratio: '4/5' }`
   (`ratio` is the grid crop: `1/1`, `4/5`, `3/4`, `3/2`, `4/3`.)
3. For a menu item photo, set `image: { src: p('my-new-photo'), alt: '…' }` on the item in `src/data/menu.ts` (import `images`/helpers as in that file).

## Image inventory

| File (`public/images/`) | Key in images.ts | Used in | Aspect shown | Recommended source size |
|---|---|---|---|---|
| hero-interior | `hero` | Hero (main), SEO/Open Graph image | ~4:5 mobile, ~16:11 tablet, tall ~0.65 desktop | 2400×1600+ landscape |
| latte-art | `heroInset`, menu *Coffee* | Hero inset, Menu | 3:4 | 1600×2000 |
| lifestyle-window | `introTall`, menu *Tea* | Philosophy | 4:5 | 1600×2000 |
| table-sunlight | `introSquare` | Philosophy | 1:1 | 1600×1600 |
| signature-coffee | `signatureCoffee`, menu *Signature* | Signature collection | 5:4 | 2000×1600 |
| matcha-drink | `signatureMatcha`, menu *Matcha* | Signature, Menu | 4:5 | 1600×2000 |
| dessert-showcase | `signatureDessert`, menu *Desserts* | Signature, Menu | 4:5 | 1600×2000 |
| breakfast-table | `signatureBreakfast`, menu *Breakfast* | Signature, Menu preview | 4:5 | 1600×2000 |
| croissant-editorial | `seasonal` | Full-bleed "The first bake" band (wide crop) | ~2:1 desktop | 2400×1400 |
| signature-iced | `signatureIced`, menu *Cold* | Menu | 4:5 | 1600×2000 |
| barista-preparation | `storyPortrait`, menu *Specialty* | Our Story | 4:5 | 1600×2000 |
| coffee-details | `storyDetail` | Our Story | 3:4 | 1500×2000 |
| cafe-interior | `cafeInterior` | Our Story, Gallery | 4:3 | 2000×1500 |
| editorial-pie | `editorial` | Menu item, Gallery | 3:2 | 2000×1333 |
| gallery-01 … gallery-09 | `gallery[]` | Gallery (01 espresso machine, 02 beans, 03 black coffee, 04 espresso top-down, 05 portafilter, 06 chocolate cake, 07 egg on toast, 08 coffee & leaves, 09 counter) | per `ratio` | 1800 px+ on the long side |

General tips: keep a consistent warm, natural-light look; avoid text/logos inside photos; originals ≥ 1800 px wide.
Generated/original files are archived in `public/images/generated/` and are **not** included in the production build.
