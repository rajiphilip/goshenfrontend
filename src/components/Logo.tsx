import { Link } from 'react-router-dom'
import { useSite } from '@/context/SiteContext'
import { cn } from '@/lib/utils'

interface LogoProps {
  tone?: 'dark' | 'light'
  compact?: boolean
  className?: string
}

/**
 * Header/footer lockup. Uses the CMS logo mark when available and falls back
 * to a gold monogram so the brand never renders broken.
 */
export function Logo({ tone = 'dark', compact = false, className }: LogoProps) {
  const { site } = useSite()
  const logo = site?.brand.logo_mark || site?.brand.logo
  const isLight = tone === 'light'

  return (
    <Link
      to="/"
      aria-label="Goshen-Zion Global Ltd — home"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      {logo ? (
        <img
          src={logo}
          alt=""
          className={cn(
            'shrink-0 rounded-xl object-contain p-0.5 ring-1 transition duration-500 group-hover:scale-[1.03]',
            compact ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-12 w-12 sm:h-[54px] sm:w-[54px]',
            isLight
              ? 'bg-white ring-white/30'
              : 'bg-white ring-slate-200/80',
          )}
        />
      ) : (
        <span
          className={cn(
            'flex shrink-0 items-center justify-center rounded-lg border font-display text-lg font-bold',
            compact ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-12 w-12',
            isLight
              ? 'border-gold-400/50 bg-white/5 text-gold-300'
              : 'border-gold-400/60 bg-cream-100 text-navy-800',
          )}
        >
          GZ
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-[0.01em]',
            compact ? 'text-[16px] sm:text-[18px]' : 'text-[17px] sm:text-[19px]',
            isLight ? 'text-white' : 'text-navy-800',
          )}
        >
          GOSHEN-ZION
        </span>
        <span
          className={cn(
            'mt-1.5 font-display text-[8.5px] font-semibold uppercase tracking-[0.4em]',
            isLight ? 'text-gold-300' : 'text-gold-600',
          )}
        >
          Global Ltd
        </span>
      </span>
    </Link>
  )
}
