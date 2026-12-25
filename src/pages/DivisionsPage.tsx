import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { usePageData } from '@/lib/usePage'
import { useSite } from '@/context/SiteContext'
import { useSeo } from '@/lib/seo'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { RichText } from '@/components/RichText'
import { SmartImage } from '@/components/MediaImage'
import { Icon } from '@/components/Icon'
import { StatusBadge } from '@/components/StatusBadge'
import { DivisionCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState } from '@/components/Loading'

export function DivisionsPage() {
  const { site } = useSite()
  const { sections, loading, error, reload } = usePageData('divisions')

  const hero = sections.hero
  const establishedSection = sections.established
  const plannedSection = sections.planned

  useSeo({
    title: 'Business Divisions in Lagos, Nigeria | Goshen-Zion Global Ltd',
    description:
      'Explore Goshen-Zion Global Ltd divisions in Lagos, Nigeria: LED screen rental and event technology, agriculture and agro-processing, hospitality and event services, and real estate investments.',
    image: hero?.image ?? site?.seo.og_image,
    imageAlt: 'Business divisions of Goshen-Zion Global Ltd in Lagos, Nigeria',
    keywords:
      'Goshen-Zion Global divisions, LED screen rental Lagos, agriculture investment Nigeria, hospitality investment Lagos, real estate investment Nigeria, diversified business Lagos',
  })

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  const divisions = site?.divisions ?? []
  const established = divisions.find((division) => division.is_established)
  const planned = divisions.filter((division) => !division.is_established)

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'Our Business Divisions'}
        title={hero?.heading || 'Four divisions. One commitment to excellence.'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'Business Divisions' }]}
      />

      {/* Summary strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
          {[
            ['4', 'Business divisions'],
            ['1', 'Established operation'],
            ['3', 'Planned investments'],
            ['2026', 'LED division launched'],
          ].map(([value, label]) => (
            <div key={label} className="border-l border-gold-300/70 pl-4">
              <p className="font-display text-[26px] font-semibold leading-none text-navy-800">
                {value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Established division */}
      {established && (
        <section className="bg-white py-20 lg:py-28">
          <div className="container-page">
            <Reveal>
              <SectionHeading
                eyebrow={establishedSection?.eyebrow || 'Established Division'}
                title={establishedSection?.heading || 'LED Screen Rental & Event Technology'}
                intro={establishedSection?.subheading}
              />
            </Reveal>

            <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-6">
                <div className="relative">
                  <SmartImage
                    src={establishedSection?.image || established.cover_image}
                    alt={established.name}
                    className="aspect-[4/3] rounded-[26px] shadow-[var(--shadow-soft)]"
                    fallbackIcon="led"
                  />
                  <div className="absolute left-5 top-5">
                    <StatusBadge status="established" label="Operational" />
                  </div>
                  <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[var(--shadow-card)] backdrop-blur sm:left-10 sm:right-auto sm:max-w-sm">
                    <p className="font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                      Event-ready inventory
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      {[
                        ['6', 'LED screens'],
                        ['24', 'Cabinets'],
                        ['P3.91', 'Pixel pitch'],
                        ['12m²', 'Display area'],
                      ].map(([value, label]) => (
                        <div key={label}>
                          <span className="font-display text-[17px] font-semibold text-navy-800">
                            {value}
                          </span>
                          <span className="ml-1.5 text-[10px] uppercase tracking-wide text-slate-400">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-6 lg:pt-2" delay={120}>
                <p className="font-serif text-[23px] italic leading-snug text-gold-600">
                  {established.tagline}
                </p>
                <RichText html={establishedSection?.body} className="mt-5" />

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {established.services.slice(0, 6).map((service) => (
                    <div key={service} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {service}
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link to={`/divisions/${established.slug}`} className="btn-navy">
                    Explore the division
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact?category=led_screen_rental"
                    className="btn-outline"
                  >
                    Request a quote
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Planned divisions */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={plannedSection?.eyebrow || 'Planned Investment Divisions'}
              title={plannedSection?.heading || 'Agriculture, hospitality and real estate'}
              intro={plannedSection?.subheading}
            />
          </Reveal>

          <Reveal className="mt-6 max-w-3xl">
            <RichText html={plannedSection?.body} className="text-[14px]" />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {planned.map((division, index) => (
              <Reveal key={division.slug} delay={index * 90}>
                <DivisionCard division={division} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Development approach */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="Planned divisions, developed with discipline"
              intro="Each planned division is progressed in phases, with clear commercial objectives and the right partners in place before investment is committed."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: 'search',
                title: 'Opportunity assessment',
                text: 'We evaluate location, market demand, commercial viability and development potential.',
              },
              {
                icon: 'users',
                title: 'Partnership & structure',
                text: 'We identify operating partners, advisers and the structure required to deliver responsibly.',
              },
              {
                icon: 'chart',
                title: 'Phased development',
                text: 'Projects progress against agreed milestones, with feasibility and due diligence completed first.',
              },
            ].map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="relative h-full rounded-[22px] border border-slate-200/80 bg-white p-7 shadow-[var(--shadow-card)]">
                  <span className="absolute right-6 top-5 font-display text-[11px] font-semibold tracking-[0.18em] text-slate-300">
                    0{index + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-gold-300">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[16px]">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.75] text-slate-500">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work With Us"
        title="Which division can we help you with?"
        text="Whether you need an LED display for an event or want to discuss an investment opportunity in one of our planned divisions, our team is ready to help."
        primaryLabel="Contact Our Team"
        primaryTo="/contact"
        secondaryLabel="Investment & Partnerships"
        secondaryTo="/investment"
      />
    </>
  )
}
