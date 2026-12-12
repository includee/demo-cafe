import { InstagramIcon } from './InstagramIcon'
import { Link } from 'react-router-dom'
import { nav, site } from '../data/site'
import { Logo } from './Logo'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="on-dark bg-espresso pt-20 text-ivory md:pt-28">
      <div className="gutter wrap">
        <div className="grid gap-12 sm:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo className="text-ivory" />
            <p className="mt-6 max-w-xs text-ivory/70">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="label text-clay">Explore</p>
            <ul className="mt-4">
              {nav.map((n) => <li key={n.label}><Link to={n.to} className="u-link inline-block py-2.5">{n.label}</Link></li>)}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label text-clay">Hours</p>
            <dl className="mt-5 space-y-2 text-sm">
              {site.hours.map((h) => <div key={h.days} className="flex justify-between gap-4"><dt className="text-ivory/70">{h.days}</dt><dd className="tabular-nums">{h.time}</dd></div>)}
            </dl>
          </div>

          <address className="not-italic lg:col-span-3">
            <p className="label text-clay">Find us</p>
            <p className="mt-5 text-sm text-ivory/80">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</p>
            <p className="mt-4 text-sm"><a href={site.phone.href} className="u-link inline-block py-2.5">{site.phone.display}</a><br /><a href={`mailto:${site.email}`} className="u-link inline-block py-2.5">{site.email}</a></p>
            <a href={site.social.instagram.href} target="_blank" rel="noopener noreferrer" className="u-link mt-1 inline-flex min-h-11 items-center gap-2 text-sm"><InstagramIcon size={16} /> {site.social.instagram.handle}</a>
          </address>
        </div>

        <p aria-hidden className="display mt-20 select-none text-center text-[clamp(7rem,32vw,34rem)] leading-[0.75] text-ivory/[0.07]">{site.name}</p>

        <div className="relative flex flex-col gap-2 border-t border-ivory/15 py-6 text-xs text-ivory/60 md:flex-row md:justify-between md:gap-8">
          <p>© {year} {site.name} {site.descriptor}. Demo website — all business details are placeholders.</p>
          <p>Photography: Unsplash (temporary stand-ins)</p>
        </div>
      </div>
    </footer>
  )
}
