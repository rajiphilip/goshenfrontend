import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CTASectionProps {
  eyebrow?: string
  title?: string
  text?: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
  image?: string | null
  className?: string
  children?: ReactNode
}

export function CTASection({
  eyebrow = 'Work With Us',
  title = "Let's build opportunities together.",
  text = 'Whether you need an LED display for your next event, are exploring a business partnership, or share our interest in the sectors we serve, we would be pleased to hear from you.',
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Our Divisions',
  secondaryTo = '/divisions',
  image,
  className,
  children,
}: CTASectionProps) {
  return (
    <section className={cn('relative isolate overflow-hidden bg-navy-950', className)}>
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-900/60" />
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-page relative py-20 sm:py-24">
        <div className="max-w-3xl">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h2 className="mt-5 text-[32px] leading-[1.1] text-white sm:text-[42px]">{title}</h2>
          {text && <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.8] text-white/60">{text}</p>}

          {children}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={primaryTo} className="btn-gold">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryTo && secondaryLabel && (
              <Link to={secondaryTo} className="btn-ghost-light">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
