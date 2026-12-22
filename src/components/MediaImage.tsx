import { Icon } from './Icon'
import { cn } from '@/lib/utils'

interface SmartImageProps {
  src?: string | null
  alt: string
  className?: string
  imgClassName?: string
  fallbackIcon?: string
  eager?: boolean
}

/** Image with a branded fallback so empty CMS fields never look broken. */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  fallbackIcon = 'sparkle',
  eager = false,
}: SmartImageProps) {
  return (
    <div className={cn('relative overflow-hidden bg-navy-900', className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950">
          <div className="hero-grid absolute inset-0 opacity-60" />
          <Icon name={fallbackIcon} className="relative h-14 w-14 text-white/15" strokeWidth={1.1} />
        </div>
      )}
    </div>
  )
}
