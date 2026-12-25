import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useSite } from '@/context/SiteContext'
import { cn, mailHref, telHref } from '@/lib/utils'
import { Logo } from './Logo'
import { Icon, SocialIcon } from './Icon'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Investment', to: '/investment' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const { site } = useSite()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [divisionsOpen, setDivisionsOpen] = useState(false)

  const divisions = site?.divisions ?? []
  const contact = site?.contact

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDivisionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setDivisionsOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isDivisionsActive = location.pathname.startsWith('/divisions')

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-navy-800 text-white/60 lg:block">
        <div className="container-page flex h-9 items-center justify-between gap-6 text-[11.5px]">
          <div className="flex min-w-0 items-center gap-6">
            <span className="inline-flex min-w-0 items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" strokeWidth={1.8} />
              <span className="truncate">{contact?.address || 'Lagos State, Nigeria'}</span>
            </span>
            {contact?.email && (
              <a
                href={mailHref(contact.email)}
                className="inline-flex shrink-0 items-center gap-2 transition hover:text-gold-300"
              >
                <Mail className="h-3.5 w-3.5 text-gold-400" strokeWidth={1.8} />
                {contact.email}
              </a>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-5">
            {site?.brand.office_hours && (
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-gold-400" strokeWidth={1.8} />
                {site.brand.office_hours}
              </span>
            )}
            {(site?.social?.length ?? 0) > 0 && (
              <span className="h-3 w-px bg-white/15" />
            )}
            <div className="flex items-center gap-1">
              {site?.social?.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={link.label}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-gold-300"
                >
                  <SocialIcon name={link.icon} className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-md transition-shadow duration-300',
          scrolled && 'shadow-[0_16px_40px_-30px_rgba(8,23,38,0.5)]',
        )}
      >
        <div className="container-page flex h-[74px] items-center justify-between gap-4">
          <Logo compact className="shrink-0" />

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main navigation">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => cn('nav-link', isActive && 'is-active')}
              >
                {link.label}
              </NavLink>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setDivisionsOpen(true)}
              onMouseLeave={() => setDivisionsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={divisionsOpen}
                aria-haspopup="true"
                onClick={() => setDivisionsOpen((open) => !open)}
                className={cn(
                  'nav-link inline-flex items-center gap-1 py-2',
                  isDivisionsActive && 'is-active',
                )}
              >
                Divisions
                <ChevronDown
                  className={cn('h-3 w-3 transition-transform', divisionsOpen && 'rotate-180')}
                  strokeWidth={2}
                />
              </button>

              {divisionsOpen && (
                <div className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-4">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_30px_70px_-30px_rgba(8,23,38,0.35)]">
                    <div className="grid gap-1 p-2.5">
                      {divisions.map((division) => (
                        <Link
                          key={division.slug}
                          to={`/divisions/${division.slug}`}
                          className="group flex items-start gap-3.5 rounded-xl px-3 py-3 transition hover:bg-cream-100"
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-navy-100 bg-white text-navy-700 transition group-hover:border-gold-300 group-hover:text-gold-600">
                            <Icon name={division.icon} className="h-[18px] w-[18px]" />
                          </span>
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-[13.5px] font-semibold text-navy-800">
                                {division.name}
                              </span>
                              <span
                                className={cn(
                                  'rounded-full px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em]',
                                  division.is_established
                                    ? 'bg-gold-100 text-gold-700'
                                    : 'bg-slate-100 text-slate-500',
                                )}
                              >
                                {division.is_established ? 'Operational' : 'Planned'}
                              </span>
                            </span>
                            <span className="mt-1 block truncate text-[12px] text-slate-500">
                              {division.tagline || division.summary}
                            </span>
                          </span>
                        </Link>
                      ))}

                      {divisions.length === 0 && (
                        <p className="px-3 py-4 text-[13px] text-slate-400">
                          Division information is loading…
                        </p>
                      )}
                    </div>

                    <Link
                      to="/divisions"
                      className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-700 transition hover:bg-cream-100 hover:text-gold-600"
                    >
                      View all business divisions
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(2).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => cn('nav-link', isActive && 'is-active')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            {contact?.phone && (
              <a
                href={telHref(contact.phone)}
                className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap border-l border-slate-200 pl-5 xl:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-100 text-gold-600">
                  <Phone className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Call our team
                  </span>
                  <span className="whitespace-nowrap font-display text-[12.5px] font-semibold text-navy-800">
                    {contact.phone}
                  </span>
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-800 transition hover:border-navy-300 hover:bg-navy-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[74px] z-40 overflow-y-auto bg-white lg:hidden"
        >
          <div className="container-page flex min-h-full flex-col pb-10 pt-6">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {[
                NAV_LINKS[0],
                NAV_LINKS[1],
                { label: 'Divisions', to: '/divisions' },
                ...NAV_LINKS.slice(2),
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between border-b border-slate-100 py-4 font-display text-[18px] font-medium',
                      isActive ? 'text-gold-600' : 'text-navy-800',
                    )
                  }
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-slate-300" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-cream-50 p-5">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Our divisions
              </p>
              <div className="mt-3 space-y-1">
                {divisions.map((division) => (
                  <Link
                    key={division.slug}
                    to={`/divisions/${division.slug}`}
                    className="flex items-center gap-3 rounded-lg py-2 text-[13.5px] text-navy-800"
                  >
                    <Icon name={division.icon} className="h-4 w-4 text-gold-600" />
                    <span className="flex-1">{division.name}</span>
                    <span
                      className={cn(
                        'text-[9px] font-bold uppercase tracking-wider',
                        division.is_established ? 'text-gold-600' : 'text-slate-400',
                      )}
                    >
                      {division.is_established ? 'Live' : 'Planned'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3 text-[13.5px] text-slate-600">
              {contact?.email && (
                <a href={mailHref(contact.email)} className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold-600" />
                  {contact.email}
                </a>
              )}
              {contact?.email_alt && (
                <a href={mailHref(contact.email_alt)} className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold-600" />
                  {contact.email_alt}
                </a>
              )}
              {contact?.phone && (
                <a href={telHref(contact.phone)} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold-600" />
                  {contact.phone}
                </a>
              )}
              {contact?.phone_alt && (
                <a href={telHref(contact.phone_alt)} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold-600" />
                  {contact.phone_alt}
                </a>
              )}
              {contact?.address && (
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{contact.address}</span>
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link to="/contact" className="btn-gold w-full">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={contact?.whatsapp_url || undefined}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-outline w-full"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-6">
              {site?.social?.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy-700"
                >
                  <SocialIcon name={link.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
