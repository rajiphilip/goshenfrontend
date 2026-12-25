import { Link } from 'react-router-dom'
import { ArrowUp, Send } from 'lucide-react'
import { useSite } from '@/context/SiteContext'
import { mailHref, mapsHref, telHref } from '@/lib/utils'
import { Logo } from './Logo'
import { SocialIcon } from './Icon'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  const { site } = useSite()

  if (!site) {
    return <footer className="min-h-40 bg-navy-800" />
  }

  const { brand, contact, social } = site

  return (
    <footer className="bg-navy-800 text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-page grid gap-8 py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <span className="eyebrow eyebrow-light">Stay Informed</span>
            <h2 className="mt-4 max-w-lg text-[26px] leading-tight text-white sm:text-[30px]">
              Company developments, delivered to your inbox.
            </h2>
            <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-white/50">
              Occasional updates on LED event technology, investment opportunities and progress
              across our business divisions.
            </p>
          </div>
          <NewsletterForm tone="dark" />
        </div>
      </div>

      {/* Main footer */}
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-[13.5px] leading-[1.8] text-white/50">
            {brand.short_description ||
              'A diversified Nigerian business enterprise committed to quality, innovation and sustainable growth.'}
          </p>

          {brand.operational_note && (
            <p className="mt-5 inline-flex rounded-full border border-gold-400/25 bg-gold-400/5 px-3.5 py-1.5 text-[10.5px] font-medium leading-snug text-gold-200/90">
              {brand.operational_note}
            </p>
          )}

          <div className="mt-7 flex items-center gap-2">
            {social.map((link) => (
              <a
                key={link.key}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={link.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/60 transition hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-300"
              >
                <SocialIcon name={link.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-display text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-400">
            Company
          </h3>
          <ul className="mt-5 space-y-3">
            {[
              ['About us', '/about'],
              ['Business divisions', '/divisions'],
              ['Projects & portfolio', '/projects'],
              ['Gallery', '/gallery'],
              ['Investment & partnerships', '/investment'],
              ['News & updates', '/news'],
              ['Contact us', '/contact'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-400">
            Our Divisions
          </h3>
          <ul className="mt-5 space-y-3">
            {site.divisions.map((division) => (
              <li key={division.slug}>
                <Link to={`/divisions/${division.slug}`} className="footer-link">
                  <span
                    className={
                      division.is_established
                        ? 'h-1.5 w-1.5 rounded-full bg-gold-400'
                        : 'h-1.5 w-1.5 rounded-full bg-white/20'
                    }
                  />
                  <span className="flex-1">{division.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-400">
            Get In Touch
          </h3>
          <div className="mt-5 space-y-4 text-[13px] leading-relaxed text-white/55">
            {contact.address && (
              <div>
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
                  Corporate office
                </span>
                <a
                  href={mapsHref(contact.address)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition hover:text-gold-300"
                >
                  {contact.address}
                </a>
              </div>
            )}

            {contact.email && (
              <div>
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
                  Email
                </span>
                <a
                  href={mailHref(contact.email)}
                  className="break-all transition hover:text-gold-300"
                >
                  {contact.email}
                </a>
                {contact.email_alt && (
                  <a
                    href={mailHref(contact.email_alt)}
                    className="mt-1 block break-all transition hover:text-gold-300"
                  >
                    {contact.email_alt}
                  </a>
                )}
              </div>
            )}

            {contact.phone && (
              <div>
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
                  Telephone
                </span>
                <a href={telHref(contact.phone)} className="block transition hover:text-gold-300">
                  {contact.phone}
                </a>
                {contact.phone_alt && (
                  <a
                    href={telHref(contact.phone_alt)}
                    className="mt-1 block transition hover:text-gold-300"
                  >
                    {contact.phone_alt}
                  </a>
                )}
              </div>
            )}

            {brand.office_hours && <p>{brand.office_hours}</p>}
          </div>

          {contact.whatsapp_url && (
            <a
              href={contact.whatsapp_url}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-gold mt-6 !px-5 !py-2.5 text-[11px]"
            >
              <Send className="h-3.5 w-3.5" />
              Message us on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-[11.5px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{brand.copyright}</span>
            {brand.registration_number && (
              <span className="hidden text-white/25 sm:inline">{brand.registration_number}</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-gold-300">
              Terms &amp; Conditions
            </Link>
            <Link to="/cookies" className="transition hover:text-gold-300">
              Cookie Policy
            </Link>
            <a
              href={`${import.meta.env.VITE_ADMIN_URL ?? 'http://localhost:8000/admin'}`}
              className="text-white/20 transition hover:text-gold-300"
            >
              Staff Login
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition hover:border-gold-400/50 hover:text-gold-300"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
