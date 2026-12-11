import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHeading({ num, label, children, className = '' }: { num?: string; label: string; children?: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="label flex items-center gap-4">
        {num && <span className="text-terracotta">{num}</span>}
        <span aria-hidden className="h-px w-10 bg-current opacity-40" />
        <span>{label}</span>
      </p>
      {children && <h2 className="display mt-6 text-[clamp(2.75rem,7vw,7rem)]">{children}</h2>}
    </Reveal>
  )
}
