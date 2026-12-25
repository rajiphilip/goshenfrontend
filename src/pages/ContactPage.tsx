import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { usePageData } from '@/lib/usePage'
import { useSite } from '@/context/SiteContext'
import { useSeo, JsonLd, faqSchema } from '@/lib/seo'
import { mailHref, mapsHref, telHref } from '@/lib/utils'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { RichText } from '@/components/RichText'
import { ContactForm } from '@/components/ContactForm'
import { FaqAccordion } from '@/components/FaqAccordion'
import { SocialIcon } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'
import { PageLoader, ErrorState } from '@/components/Loading'

const FALLBACK_CATEGORIES = [
  { value: 'led_screen_rental', label: 'LED Screen Rental', short_label: 'LED Rental' },
  { value: 'agriculture', label: 'Agriculture & Agro-Processing', short_label: 'Agriculture' },
  { value: 'hospitality', label: 'Hospitality & Event Services', short_label: 'Hospitality' },
  { value: 'real_estate', label: 'Real Estate & Property Investments', short_label: 'Real Estate' },
  { value: 'partnerships', label: 'Business Partnerships', short_label: 'Partnerships' },
  { value: 'general', label: 'General Enquiries', short_label: 'General' },
]

export function ContactPage() {
  const { site, loading: siteLoading } = useSite()
  const { sections, loading, error, reload } = usePageData('contact')
  const { data: faqsResponse } = useApi(() => api.faqs(), ['contact-faqs'])

  const hero = sections.hero
  const intro = sections.contact_intro

  const faqJsonLd = useMemo(
    () => (faqsResponse?.data?.length ? faqSchema(faqsResponse.data) : null),
    [faqsResponse],
  )

  useSeo({
    title: 'Contact Us | LED Screen Rental in Lagos, Nigeria | Goshen-Zion Global Ltd',
    description: `Contact Goshen-Zion Global Ltd in Egbeda, Lagos for LED screen rental quotes, business partnerships and general enquiries. Call ${site?.contact.phone || '+234 701 360 3544'} or email our team.`,
    image: hero?.image ?? site?.seo.og_image,
    imageAlt: 'Contact Goshen-Zion Global Ltd — LED screen rental in Lagos, Nigeria',
    keywords:
      'contact Goshen-Zion Global Ltd, LED screen rental Lagos contact, LED display rental Nigeria quote, Goshen-Zion Global address Egbeda Lagos, event screens Lagos enquiry',
  })

  if (loading || siteLoading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  const contact = site?.contact
  const brand = site?.brand
  const categories = site?.enquiry_categories ?? FALLBACK_CATEGORIES
  const faqs = faqsResponse?.data ?? []

  return (
    <>
      {faqJsonLd && <JsonLd id="contact-faq-jsonld" data={faqJsonLd} />}

      <PageHero
        eyebrow={hero?.eyebrow || 'Contact Us'}
        title={hero?.heading || "Let's Build Business Opportunities Together."}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'Contact Us' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a href={contact?.whatsapp_url || undefined} target="_blank" rel="noreferrer noopener" className="btn-gold">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
          {contact?.email && (
            <a href={mailHref(contact.email)} className="btn-ghost-light">
              <Mail className="h-4 w-4" />
              Email Our Team
            </a>
          )}
        </div>
      </PageHero>

      {/* Intro + quick contact */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={intro?.eyebrow || 'How We Can Help'}
              title={intro?.heading || 'Tell us what you are planning'}
              intro={intro?.subheading}
            />
            <RichText html={intro?.body} className="mt-5 max-w-xl text-[13.5px]" />
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <div className="grid gap-3 sm:grid-cols-2">
              {contact?.email && (
                <a
                  href={mailHref(contact.email)}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-gold-300 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-50 text-gold-600">
                    <Mail className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Email us
                  </p>
                  <p className="mt-1 break-all text-[12.5px] font-medium text-navy-800 group-hover:text-gold-700">
                    {contact.email}
                  </p>
                  {contact.email_alt && (
                    <p className="mt-1 break-all text-[12.5px] font-medium text-navy-800 group-hover:text-gold-700">
                      {contact.email_alt}
                    </p>
                  )}
                </a>
              )}

              {contact?.phone && (
                <a
                  href={telHref(contact.phone)}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-gold-300 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-50 text-gold-600">
                    <Phone className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Call us
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium text-navy-800 group-hover:text-gold-700">
                    {contact.phone}
                  </p>
                  {contact.phone_alt && (
                    <p className="mt-1 text-[12.5px] font-medium text-navy-800 group-hover:text-gold-700">
                      {contact.phone_alt}
                    </p>
                  )}
                </a>
              )}

              {contact?.address && (
                <a
                  href={mapsHref(contact.address)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-gold-300 hover:shadow-[var(--shadow-card)] sm:col-span-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-50 text-gold-600">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Corporate office
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-navy-800 group-hover:text-gold-700">
                    {contact.address}
                  </p>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form + details */}
      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Corporate Office</span>
              <h2 className="mt-4 text-[28px] sm:text-[32px]">We are ready to help.</h2>
              <p className="mt-3 max-w-md text-[13.5px] leading-[1.8] text-slate-500">
                Reach us by email, telephone or WhatsApp. For LED rentals, the more detail you share
                about your event, the faster we can confirm availability and pricing.
              </p>
            </Reveal>

            <Reveal className="mt-7 space-y-3" delay={80}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Address
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-navy-800">
                      {contact?.address || 'Lagos State, Nigeria'}
                    </p>
                    {contact?.address && (
                      <a
                        href={mapsHref(contact.address)}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700"
                      >
                        Get directions
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                  <Mail className="h-4 w-4 text-gold-600" />
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Email
                  </p>
                  {contact?.email && (
                    <a
                      href={mailHref(contact.email)}
                      className="mt-1 block break-all text-[12px] font-medium text-navy-800 hover:text-gold-700"
                    >
                      {contact.email}
                    </a>
                  )}
                  {contact?.email_alt && (
                    <a
                      href={mailHref(contact.email_alt)}
                      className="mt-1 block break-all text-[12px] font-medium text-navy-800 hover:text-gold-700"
                    >
                      {contact.email_alt}
                    </a>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                  <Phone className="h-4 w-4 text-gold-600" />
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Telephone
                  </p>
                  {contact?.phone && (
                    <a
                      href={telHref(contact.phone)}
                      className="mt-1 block text-[12px] font-medium text-navy-800 hover:text-gold-700"
                    >
                      {contact.phone}
                    </a>
                  )}
                  {contact?.phone_alt && (
                    <a
                      href={telHref(contact.phone_alt)}
                      className="mt-1 block text-[12px] font-medium text-navy-800 hover:text-gold-700"
                    >
                      {contact.phone_alt}
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Office hours
                    </p>
                    <p className="mt-1.5 text-[13px] text-navy-800">
                      {brand?.office_hours || 'Monday – Friday, 8:00am – 6:00pm (WAT)'}
                    </p>
                  </div>
                </div>
              </div>

              {contact?.whatsapp_url && (
                <a
                  href={contact.whatsapp_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-between rounded-2xl bg-[#25D366] px-5 py-4 text-white transition hover:bg-[#1ebe5a]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5" />
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Fastest response
                      </span>
                      <span className="text-[13px] font-semibold">Chat on WhatsApp</span>
                    </span>
                  </span>
                  <Send className="h-4 w-4" />
                </a>
              )}

              {(site?.social.length ?? 0) > 0 && (
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                    Follow us
                  </span>
                  {site?.social.map((link) => (
                    <a
                      key={link.key}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={link.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-700 transition hover:border-gold-300 hover:text-gold-600"
                    >
                      <SocialIcon name={link.icon} className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </Reveal>

            {contact?.map_embed?.trim() && (
              <Reveal className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                <iframe
                  src={contact.map_embed}
                  title="Goshen-Zion Global Ltd office location"
                  className="h-56 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-7">
            <ContactForm categories={categories} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Questions"
                title="Frequently asked questions"
                intro="Answers to common questions about LED rentals, partnerships and our business divisions."
              />
              <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
                <p className="text-[12px] leading-relaxed text-navy-800">
                  Still unsure about something? Send us a message and we will respond within one
                  business day.
                </p>
                <Link to="/contact" className="link-arrow mt-3 text-[11.5px]">
                  Ask a question
                  <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                </Link>
              </div>
            </Reveal>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>
      )}

      <section className="bg-cream-50 py-10">
        <div className="container-page">
          <p className="text-center text-[11.5px] leading-relaxed text-slate-400">
            {site?.legal.legal_note}
          </p>
        </div>
      </section>
    </>
  )
}
