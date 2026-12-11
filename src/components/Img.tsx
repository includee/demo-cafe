import type { CSSProperties } from 'react'

/** `/images/foo.webp` → `/images/foo-800.webp` */
export const small = (src: string) => src.replace(/\.webp$/, '-800.webp')

type Props = {
  src: string
  alt: string
  sizes?: string
  className?: string
  style?: CSSProperties
  priority?: boolean
}

export function Img({ src, alt, sizes = '100vw', className, style, priority }: Props) {
  return (
    <img
      src={src}
      srcSet={`${small(src)} 800w, ${src} 1800w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={className}
      style={style}
    />
  )
}
