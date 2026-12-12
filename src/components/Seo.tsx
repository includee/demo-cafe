import { Helmet } from 'react-helmet-async'
import { images } from '../data/images'
import { site } from '../data/site'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function Seo({ title, description = site.description, path = '/' }: { title?: string; description?: string; path?: string }) {
  const full = title ? `${title} — ${site.name} ${site.descriptor}` : `${site.name} ${site.descriptor} — a quiet room for slow coffee`
  const url = site.url + path
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={site.url + images.hero.src} />
      <meta property="og:image:alt" content={images.hero.alt} />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={site.url + images.hero.src} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop',
        name: `${site.name} ${site.descriptor}`, description, url: site.url, image: site.url + images.hero.src,
        telephone: site.phone.display, email: site.email, servesCuisine: 'Coffee, Bakery, Breakfast', hasMenu: `${site.url}/menu`,
        address: { '@type': 'PostalAddress', streetAddress: site.address.lines[0], addressLocality: site.address.lines[1] },
        openingHoursSpecification: site.hours.filter((h) => /\d/.test(h.time)).map((h) => {
          const [from, to] = h.days.split(' – ').map((d) => DAYS.findIndex((x) => x.startsWith(d)))
          const [opens, closes] = h.time.split(' – ')
          return { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS.slice(from, (to ?? from) + 1), opens, closes }
        }),
      })}</script>
    </Helmet>
  )
}
