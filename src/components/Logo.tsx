import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" aria-label={`${site.name} ${site.descriptor} — home`} className={`group inline-flex min-h-11 min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="shrink-0 transition-transform duration-700 ease-out group-hover:rotate-180">
        <circle cx="13" cy="13" r="11" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M13 2a11 11 0 0 1 0 22z" fill="var(--color-terracotta)" />
      </svg>
      <span className="font-serif text-[1.55rem] leading-none sm:text-[1.7rem] tracking-tight">{site.name}</span>
      <span className="font-jp hidden text-xs opacity-60 sm:inline" aria-hidden>{site.nameJp}</span>
    </Link>
  )
}
