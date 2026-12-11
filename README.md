# Hinata — Café & Roastery (demo website)

A premium, editorial café website built with **Vite + React 19 + TypeScript + Tailwind CSS 4 + Motion + React Router**
(plus Lenis smooth scroll, Lucide icons, React Helmet Async for SEO).

## Run

```bash
npm install
npm run dev       # http://127.0.0.1:5173  (Ctrl+C to stop)
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
npm run images    # re-optimise photos from public/images/generated → public/images
```

## Interactive features

| Feature | Edit in |
|---|---|
| "A day at Hinata" sun slider, scrolling word band | `src/data/experiences.ts` |
| "Find your cup" quiz drinks and glass illustrations | `src/data/drinks.ts` (scoring in `src/lib/match.ts`) |
| "Pour your own latte art" canvas | `src/components/LatteArt.tsx` |
| Live Open / Closed badge | `week` and `timeZone` in `src/data/site.ts` (currently `Asia/Tokyo`; keep in step with `hours`) |
| "My list" (saved in the visitor's browser, not an order), menu search and dietary filters | reads `src/data/menu.ts` |

## Edit content (no component changes)

| What | File |
|---|---|
| Café name, address, phone, e-mail, hours, Instagram, reservation link, map location, currency | `src/data/site.ts` |
| Menu categories, items, prices, dietary tags, item photos | `src/data/menu.ts` |
| Every photograph, alt text, gallery order | `src/data/images.ts` — see `IMAGE_GUIDE.md` |
| Colours & fonts | `src/styles/globals.css` (`@theme`) |

Reservation button: set `site.reservation.href` to a WhatsApp link (`https://wa.me/<number>`), booking page or `mailto:`.
Map: set `site.address.mapQuery` to your real address.

## Structure

```
src/
  components/  Navbar, Hero, Intro, Signature, MenuPreview, MenuSection, StorySection, Gallery, VisitSection, Footer …
  data/        site.ts · menu.ts · images.ts
  pages/       Home.tsx · Menu.tsx
  hooks/ lib/  smooth scroll, hash scrolling
  styles/      globals.css
public/images/ optimised WebP (+ -800 mobile variants); generated/ = originals
```

## Placeholders to replace before launch

- All business details (address, phone, e-mail, hours, Instagram, domain in `site.url`) are fake.
- Menu names/prices are demo data.
- Photography is **temporary Unsplash stock** (not AI-generated; no image-generation tool was available). Credits: Unsplash contributors, IDs in `public/images/generated/SOURCES.txt`.
- Café name "Hinata" (日向, "sunlit place") and the logo mark are placeholders.
