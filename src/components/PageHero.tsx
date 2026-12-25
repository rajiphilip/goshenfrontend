import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { JsonLd, breadcrumbSchema } from '@/lib/seo'
import { cn } from '@/lib/utils'

export interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow?: string | null
  title: ReactNode
  intro?: ReactNode
  image?: string | null
  crumbs?: Crumb[]
  size?: 'default' | 'compact'
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs = [],
  size = 'default',
  children,
}: PageHeroProps) {
  const location = useLocation()

  const breadcrumbData = useMemo(() => {
    if (crumbs.length === 0) return null

    return breadcrumbSchema([
      { name: 'Home', path: '/' },
      ...crumbs.map((crumb) => ({
        name: crumb.label,
        path: crumb.to ?? location.pathname,
      })),
    ])
  }, [crumbs, location.pathname])

  return (
    <>
      {breadcrumbData && <JsonLd id="page-breadcrumb-jsonld" data={breadcrumbData} />}

      <section className="relative isolate overflow-hidden bg-navy-950">
        {image && (
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/30" />
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

        <div
          className={cn(
            'container-page relative',
            size === 'compact' ? 'py-16 sm:py-20' : 'py-20 sm:py-24 lg:py-32',
          )}
        >
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/40">
                <li>
                  <Link to="/" className="transition hover:text-white">
                    Home
                  </Link>
                </li>
                {crumbs.map((crumb) => (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3 text-white/25" strokeWidth={2} />
                    {crumb.to ? (
                      <Link to={crumb.to} className="transition hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-gold-300">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}

          <h1
            className={cn(
              'mt-5 max-w-4xl text-[36px] leading-[1.06] text-white sm:text-[50px] lg:text-[62px]',
            )}
          >
            {title}
          </h1>

          {intro && (
            <div className="mt-6 max-w-2xl text-[16px] leading-[1.75] text-white/65 sm:text-[17px]">
              {intro}
            </div>
          )}

          {children && <div className="mt-9">{children}</div>}
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-gold-400/80 via-gold-400/30 to-transparent" />
      </section>
    </>
  )
}
