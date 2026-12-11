import { Helmet } from 'react-helmet-async'
import { images } from '../data/images'
import { site } from '../data/site'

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
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: site.name, description, url: site.url, image: site.url + images.hero.src })}</script>
    </Helmet>
  )
}
