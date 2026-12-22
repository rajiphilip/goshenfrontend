import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string | null
  title?: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  className,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <span
          className={cn(
            'eyebrow',
            dark && 'eyebrow-light',
            centered && 'eyebrow-center',
          )}
        >
          {eyebrow}
        </span>
      )}

      {title && (
        <h2
          className={cn(
            'mt-5 text-[30px] leading-[1.12] sm:text-[38px] lg:text-[44px]',
            dark ? 'text-white' : 'text-navy-800',
            titleClassName,
          )}
        >
          {title}
        </h2>
      )}

      {intro && (
        <div
          className={cn(
            'mt-5 text-[15.5px] leading-[1.8]',
            dark ? 'text-white/65' : 'text-slate-600',
            centered ? 'mx-auto max-w-2xl' : 'max-w-2xl',
          )}
        >
          {intro}
        </div>
      )}
    </div>
  )
}
