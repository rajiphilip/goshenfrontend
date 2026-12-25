import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Mail, MessageCircle, Phone } from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { useSite } from '@/context/SiteContext'
import { useSeo, JsonLd, faqSchema, serviceSchema } from '@/lib/seo'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { RichText } from '@/components/RichText'
import { SmartImage } from '@/components/MediaImage'
import { Icon } from '@/components/Icon'
import { StatusBadge } from '@/components/StatusBadge'
import { Gallery } from '@/components/Gallery'
import { FaqAccordion } from '@/components/FaqAccordion'
import { ProjectCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState } from '@/components/Loading'
import { NotFoundPage } from './NotFoundPage'

const CATEGORY_BY_DIVISION: Record<string, string> = {
  'led-screen-rental': 'led_screen_rental',
  'agriculture-agro-processing': 'agriculture',
  'hospitality-event-services': 'hospitality',
  'real-estate-property-investments': 'real_estate',
}

export function DivisionPage() {
  const { slug } = useParams<{ slug: string }>()
  const { site } = useSite()
  const { data, loading, error, notFound, reload } = useApi(
    () => api.division(slug as string),
    [slug],
  )

  const division = data?.data

  const faqJsonLd = useMemo(
    () => (division?.faqs?.length ? faqSchema(division.faqs) : null),
    [division],
  )

  const serviceJsonLd = useMemo(
    () =>
      division?.is_established
        ? serviceSchema({
            name: division.name,
            description: division.meta_description ?? division.summary ?? division.description,
            path: `/divisions/${division.slug}`,
          })
        : null,
    [division],
  )

  useSeo({
    title: division?.meta_title ?? division?.name ?? 'Business Division',
    description: division?.meta_description ?? division?.summary,
    image: division?.cover_image ?? site?.seo.og_image,
    imageAlt: division
      ? `${division.name} — Goshen-Zion Global Ltd, Lagos, Nigeria`
      : undefined,
    keywords: division
      ? [
          division.name,
          `${division.name} Lagos`,
          `${division.name} Nigeria`,
          'Lagos',
          'Nigeria',
          ...division.services.slice(0, 4),
        ].join(', ')
      : undefined,
  })

  if (loading) return <PageLoader fullScreen />
  if (notFound) return <NotFoundPage />
  if (error) return <ErrorState onRetry={reload} />
  if (!division) return <NotFoundPage />

  const category = CATEGORY_BY_DIVISION[division.slug] ?? 'general'
  const contactLink = `/contact?category=${category}`

  return (
    <>
      {serviceJsonLd && <JsonLd id="division-service-jsonld" data={serviceJsonLd} />}
      {faqJsonLd && <JsonLd id="division-faq-jsonld" data={faqJsonLd} />}

      <PageHero
        eyebrow={division.status_label}
        title={division.name}
        intro={division.summary}
        image={division.cover_image}
        crumbs={[{ label: 'Divisions', to: '/divisions' }, { label: division.name }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <StatusBadge
            status={division.status}
            label={division.is_established ? 'Operational' : 'Planned Investment'}
          />
          {division.tagline && (
            <span className="font-serif text-[19px] italic text-gold-300">{division.tagline}</span>
          )}
        </div>
      </PageHero>

      {/* Overview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="eyebrow">Division Overview</span>
              <h2 className="mt-4 text-[28px] sm:text-[34px]">
                {division.is_established
                  ? 'Professional delivery, supported by the right equipment.'
                  : `A planned investment in ${division.name.toLowerCase()}.`}
              </h2>
              <RichText html={division.description} className="mt-6" />
            </Reveal>

            {division.gallery.length > 0 && (
              <Reveal className="mt-12">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-[19px]">Gallery</h3>
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                    Representative imagery
                  </span>
                </div>
                <Gallery images={division.gallery} alt={division.name} />
              </Reveal>
            )}

            {division.services.length > 0 && (
              <Reveal className="mt-14">
                <span className="eyebrow">What We Offer</span>
                <h3 className="mt-3 text-[24px]">Services &amp; capabilities</h3>
                <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {division.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-start gap-3 border-b border-slate-100 pb-4 text-[13.5px] text-slate-600"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {service}
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {division.objectives.length > 0 && (
              <Reveal className="mt-14 rounded-[22px] bg-cream-50 p-7 sm:p-9">
                <span className="eyebrow">Our Objectives</span>
                <h3 className="mt-3 text-[22px]">What we are working towards</h3>
                <ol className="mt-6 space-y-4">
                  {division.objectives.map((objective, index) => (
                    <li key={objective} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display text-[11px] font-bold text-gold-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="pt-0.5 text-[13.5px] leading-relaxed text-slate-600">
                        {objective}
                      </p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-800">
                    At a glance
                  </h3>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-50 text-navy-700">
                    <Icon name={division.icon} className="h-4 w-4" />
                  </span>
                </div>

                <dl className="mt-5 space-y-3.5 text-[12.5px]">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <dt className="text-slate-400">Status</dt>
                    <dd className="font-medium text-navy-800">
                      {division.is_established ? 'Operational' : 'Planned investment'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <dt className="text-slate-400">Portfolio records</dt>
                    <dd className="font-medium text-navy-800">{division.projects_count ?? 0}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <dt className="text-slate-400">Services</dt>
                    <dd className="font-medium text-navy-800">{division.services.length}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Based in</dt>
                    <dd className="text-right font-medium text-navy-800">
                      {site?.contact.city || 'Lagos, Nigeria'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5">
                  <Link to={contactLink} className="btn-gold w-full !py-3">
                    Enquire about this division
                  </Link>
                  {site?.contact.whatsapp_url && (
                    <a
                      href={site.contact.whatsapp_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn-outline w-full !py-3"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp our team
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-[22px] border border-slate-200/80 bg-cream-50 p-6">
                <p className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-navy-800">
                  Speak to us directly
                </p>
                <div className="mt-4 space-y-3 text-[12.5px]">
                  {site?.contact.phone && (
                    <a
                      href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="flex items-center gap-2.5 text-slate-600 hover:text-navy-800"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-600" />
                      {site.contact.phone}
                    </a>
                  )}
                  {site?.contact.email && (
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="flex items-center gap-2.5 break-all text-slate-600 hover:text-navy-800"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-gold-600" />
                      {site.contact.email}
                    </a>
                  )}
                </div>
              </div>

              {division.features.length > 0 && (
                <div className="rounded-[22px] border border-slate-200/80 bg-white p-6">
                  <p className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-navy-800">
                    Why clients choose us
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {division.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[12.5px] text-slate-500">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2.4} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Equipment */}
      {(division.equipment?.length ?? 0) > 0 && (
        <section className="relative isolate overflow-hidden bg-navy-950 py-16 lg:py-24">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <div className="container-page relative">
            <Reveal>
              <SectionHeading
                eyebrow="Equipment & Inventory"
                title="The capability behind our LED division"
                intro="An event-ready inventory, maintained and configured for the requirements of each venue and audience."
                tone="dark"
              />
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {division.equipment?.map((item, index) => (
                <Reveal key={item.id} delay={index * 80}>
                  <div className="group h-full overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.04]">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      className="aspect-[16/10]"
                      fallbackIcon="led"
                      imgClassName="opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-[15px] text-white">{item.name}</h3>
                        {item.quantity && (
                          <span className="shrink-0 rounded-full bg-gold-400/15 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-gold-300">
                            {item.quantity}
                          </span>
                        )}
                      </div>
                      {item.spec && (
                        <p className="mt-1.5 font-serif text-[13px] italic text-gold-300/80">
                          {item.spec}
                        </p>
                      )}
                      <p className="mt-3 text-[12.5px] leading-relaxed text-white/45">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related projects */}
      {(division.projects?.length ?? 0) > 0 && (
        <section className="bg-cream-50 py-16 lg:py-24">
          <div className="container-page">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow="Portfolio"
                  title="Projects & capability records"
                  intro="Verified work and clearly labelled proposed projects from this division."
                />
              </Reveal>
              <Link to={`/projects?division=${division.slug}`} className="link-arrow shrink-0">
                View portfolio
                <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {division.projects?.map((project, index) => (
                <Reveal key={project.slug} delay={index * 80}>
                  <ProjectCard project={{ ...project, division: division }} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {(division.faqs?.length ?? 0) > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="container-page grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Questions"
                title="Frequently asked"
                intro="Answers to the questions we hear most often about this division."
              />
              <Link to={contactLink} className="link-arrow mt-6">
                Ask us something else
                <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
            </Reveal>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={division.faqs ?? []} />
            </div>
          </div>
        </section>
      )}

      <CTASection
        eyebrow={division.is_established ? 'Book With Confidence' : 'Investment Enquiries'}
        title={division.cta_title || 'Ready to take the next step?'}
        text={
          division.cta_text ||
          'Contact our team to discuss requirements, availability and the right way forward.'
        }
        primaryLabel="Contact Our Team"
        primaryTo={contactLink}
        secondaryLabel="All Divisions"
        secondaryTo="/divisions"
      />
    </>
  )
}
