import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Props = { to?: string; href?: string; children: ReactNode; variant?: 'solid' | 'line' | 'light'; className?: string; onClick?: () => void }

const styles = {
  solid: 'bg-espresso text-ivory hover:bg-terracotta',
  light: 'bg-ivory text-espresso hover:bg-clay hover:text-ivory',
  line: 'border border-current hover:bg-espresso hover:text-ivory hover:border-espresso',
}

export function Button({ to, href, children, variant = 'solid', className = '', onClick }: Props) {
  const cls = `group label inline-flex min-h-12 items-center gap-3 px-7 py-3.5 transition-colors duration-500 ${styles[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  )
  if (to) return <Link to={to} onClick={onClick} className={cls}>{inner}</Link>
  if (!href) return <button type="button" onClick={onClick} className={cls}>{inner}</button>
  const external = href?.startsWith('http')
  return <a href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
}
