import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShieldAlert } from 'lucide-react'
import { usePageData } from '@/lib/usePage'
import { useSite } from '@/context/SiteContext'
import { useSeo } from '@/lib/seo'
import { stripHtml } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { RichText } from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState } from '@/components/Loading'

export function InvestmentPage() {
  const { site } = useSite()
  const { sections, loading, error, reload } = usePageData('investment')

  const hero = sections.hero
  const partnershipAreas = sections.partnership_areas
  const whoWeWelcome = sections.who_we_welcome
  const process = sections.process
  const disclaimer = sections.disclaimer

  useSeo({
    title: 'Investment & Business Partnerships in Nigeria | Goshen-Zion Global Ltd',
    description:
      'Explore investment and partnership opportunities with Goshen-Zion Global Ltd in Lagos and Nigeria across event technology, agriculture, hospitality and real estate development.',
    image: hero?.image ?? site?.seo.og_image,
    imageAlt: 'Investment and business partnership opportunities in Lagos and Nigeria',
    keywords:
      'investment opportunities Nigeria, business partnerships Lagos, agriculture investment Nigeria, hospitality investment Lagos, real estate partnership Nigeria, Goshen-Zion Global investment',
  })

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'Investment Opportunities & Partnerships'}
        title={hero?.heading || 'Building Strategic Partnerships. Creating Shared Value.'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'Investment & Partnerships' }]}
      >
        <div className="flex flex-wrap gap-6 border-t border-white/10 pt-6">
          {[
            ['4', 'Business divisions'],
            ['1', 'Established operation'],
            ['Phased', 'Development approach'],
          ].map(([value, label]) => (
            <div key={label} className="min-w-[120px] border-l border-gold-400/40 pl-4">
              <p className="font-display text-[20px] font-semibold text-white">{value}</p>
              <p className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/40">
                {label}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Why Partner With Us"
              title="A diversified platform, built on professional management."
            />
            <p className="mt-6 text-[17px] leading-[1.8] text-slate-700">
              {stripHtml(hero?.body) ||
                'Goshen-Zion Global Ltd welcomes opportunities to engage with credible organisations, investors, entrepreneurs, suppliers and strategic business partners.'}
            </p>
            <p className="mt-4 text-[14px] leading-[1.85] text-slate-500">
              Our approach combines entrepreneurship, strategic investment and operational
              discipline. We are interested in relationships that align with our standards and
              create durable value for both parties.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact?category=partnerships" className="btn-navy">
                Discuss a Partnership
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/divisions" className="btn-outline">
                Our Divisions
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-[24px] border border-slate-200/80 bg-cream-50 p-7 sm:p-8">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                What we look for
              </p>
              <ul className="mt-5 space-y-5">
                {[
                  {
                    title: 'Credibility and track record',
                    text: 'Partners with relevant experience, sound governance and a clear operating history.',
                  },
                  {
                    title: 'Strategic alignment',
                    text: 'A shared view of quality, responsible growth and long-term commercial value.',
                  },
                  {
                    title: 'Transparent collaboration',
                    text: 'Open communication, documented roles and a professional approach to delivery.',
                  },
                ].map((item, index) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display text-[10.5px] font-bold text-gold-300">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="font-display text-[13px] font-semibold text-navy-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partnership areas */}
      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={partnershipAreas?.eyebrow || 'Where We Collaborate'}
              title={partnershipAreas?.heading || 'Areas of Partnership Interest'}
              intro={partnershipAreas?.subheading}
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(partnershipAreas?.items ?? []).map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="group relative h-full overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-gold-300">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16px] leading-snug">{item.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-[1.75] text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="flex flex-col gap-3 rounded-2xl border border-gold-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[12.5px] text-slate-500">
                Have a different opportunity in mind? We welcome conversations beyond these areas.
              </p>
              <Link
                to="/contact?category=partnerships"
                className="link-arrow shrink-0 text-[12px]"
              >
                Start a conversation
                <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who we welcome */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-16 lg:py-24">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

        <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={whoWeWelcome?.eyebrow || 'Who We Welcome'}
              title={whoWeWelcome?.heading || 'Partners who share our standards'}
              intro={whoWeWelcome?.subheading}
              tone="dark"
            />
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="font-serif text-[17px] italic leading-relaxed text-gold-200/90">
                “We value credibility, alignment and a long-term view of business.”
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {(whoWeWelcome?.items ?? []).map((item, index) => (
                <Reveal key={item.title} delay={index * 50}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition hover:border-gold-400/30 hover:bg-white/[0.07]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-300">
                      <Icon name={item.icon} className="h-4 w-4" />
                    </span>
                    <span className="text-[12.5px] font-medium text-white/70">{item.title}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold-400/20 bg-gold-400/[0.06] px-4 py-3.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2.4} />
                <p className="text-[11.5px] leading-relaxed text-white/50">
                  All partnerships are subject to due diligence, written agreement and applicable
                  Nigerian law.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={process?.eyebrow || 'How We Engage'}
              title={process?.heading || 'A clear, professional process'}
              intro={process?.subheading}
            />
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute left-[19px] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-gold-300 via-gold-200 to-transparent sm:block lg:left-0 lg:top-[22px] lg:h-px lg:w-full lg:bg-gradient-to-r" />

            <div className="grid gap-8 sm:gap-10 lg:grid-cols-4">
              {(process?.items ?? []).map((step, index) => (
                <Reveal key={step.title} delay={index * 100}>
                  <div className="relative flex gap-5 sm:gap-6 lg:block">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-navy-800 font-display text-[11px] font-bold text-gold-300 shadow-sm">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="lg:mt-6">
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                        {step.subtitle || `Step 0${index + 1}`}
                      </p>
                      <h3 className="mt-2 text-[16px] leading-snug">{step.title}</h3>
                      <p className="mt-2 text-[13px] leading-[1.75] text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-cream-50 py-16 lg:py-20">
        <div className="container-page">
          <Reveal>
            <div className="rounded-[24px] border border-gold-200 bg-white p-7 sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <ShieldAlert className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="eyebrow">{disclaimer?.eyebrow || 'Important Note'}</span>
                  <h2 className="mt-3 text-[22px] sm:text-[26px]">
                    {disclaimer?.heading || 'Partnership enquiries'}
                  </h2>
                  <RichText
                    html={disclaimer?.body}
                    className="mt-4 text-[13px] leading-[1.8] text-slate-500"
                  />
                  {site?.legal.legal_note && (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-[11.5px] leading-relaxed text-slate-400">
                      {site.legal.legal_note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Partnership Enquiries"
        title="Let's explore what we can build together."
        text="Tell us about your organisation, the opportunity you have in mind and how you would like to collaborate. We will arrange an initial conversation."
        primaryLabel="Submit a Partnership Enquiry"
        primaryTo="/contact?category=partnerships"
        secondaryLabel="Read About Us"
        secondaryTo="/about"
      />
    </>
  )
}
