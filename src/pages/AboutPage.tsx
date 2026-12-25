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
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState } from '@/components/Loading'

export function AboutPage() {
  const { site } = useSite()
  const { sections, loading, error, reload } = usePageData('about')

  const hero = sections.hero
  const whoWeAre = sections.who_we_are
  const founder = sections.founder
  const chairmanMessage = sections.chairman_message
  const visionMission = sections.vision_mission
  const coreValues = sections.core_values
  const philosophy = sections.philosophy

  const founderName = founder?.heading || 'Victor Akinyemi'
  const founderTitle =
    founder?.subheading || 'Founder, Chairman & Chief Executive Officer (CEO), Goshen-Zion Global Ltd'

  useSeo({
    title: 'About Goshen-Zion Global Ltd | Nigerian Business Group in Lagos',
    description:
      'Learn about Goshen-Zion Global Ltd, a diversified Nigerian business enterprise based in Egbeda, Lagos, led by founder Victor Akinyemi and guided by integrity, professionalism and sustainable growth.',
    image: hero?.image ?? site?.seo.og_image,
    imageAlt: 'About Goshen-Zion Global Ltd — a diversified Nigerian business enterprise in Lagos',
    keywords:
      'about Goshen-Zion Global Ltd, Nigerian business company, Lagos business group, Victor Akinyemi, diversified company Nigeria, Goshen-Zion Global Lagos',
  })

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  const established = site?.divisions.find((division) => division.is_established)

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'About Us'}
        title={hero?.heading || 'A diversified Nigerian business enterprise'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Who we are */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <SmartImage
                src={whoWeAre?.image}
                alt="Representative image of a business planning session"
                className="aspect-[4/5] rounded-[26px] shadow-[var(--shadow-soft)]"
                fallbackIcon="briefcase"
              />
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[var(--shadow-soft)] sm:-right-6">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Our foundation
                </p>
                <p className="mt-2 max-w-[190px] font-serif text-[19px] italic leading-snug text-navy-800">
                  Trust. Sound management. Customer satisfaction.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <SectionHeading
              eyebrow={whoWeAre?.eyebrow || 'Who We Are'}
              title={whoWeAre?.heading}
              intro={whoWeAre?.subheading}
            />
            <RichText html={whoWeAre?.body} className="mt-7" />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['Entrepreneurship', 'Identifying and developing viable opportunities.'],
                ['Strategic investment', 'Building long-term value across selected sectors.'],
                ['Operational excellence', 'Disciplined delivery and quality standards.'],
                ['Customer focus', 'Placing client needs at the centre of our work.'],
              ].map(([title, text]) => (
                <div key={title} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-display text-[12.5px] font-semibold text-navy-800">{title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder profile */}
      {founder && (
        <section className="relative overflow-hidden bg-white py-20 lg:py-28">
          <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-gold-100/40 blur-3xl" />
          <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-[30px] border border-gold-300/70 sm:block" />
                <SmartImage
                  src={founder.image}
                  alt={`${founderName}, ${founderTitle}`}
                  className="relative aspect-[4/5] rounded-[26px] shadow-[var(--shadow-soft)]"
                  imgClassName="object-top"
                  fallbackIcon="users"
                />
                <div className="absolute -bottom-6 right-0 max-w-[260px] rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[var(--shadow-soft)] sm:-right-6">
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Founder &amp; Chairman
                  </p>
                  <p className="mt-1.5 font-serif text-[20px] italic leading-snug text-navy-800">
                    {founderName}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <SectionHeading
                eyebrow={founder.eyebrow || 'Meet Our Founder'}
                title={founderName}
                intro={founder.subheading}
              />
              <RichText html={founder.body} className="mt-7" />

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  'University of Nigeria',
                  'Lagos Business School',
                  'London School of Business and Finance',
                ].map((credential) => (
                  <span
                    key={credential}
                    className="rounded-full border border-gold-200/80 bg-gold-50/70 px-4 py-1.5 text-[11px] font-medium text-navy-800"
                  >
                    {credential}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Chairman & CEO message */}
      {chairmanMessage && (
        <section className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-28">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

          <div className="container-page relative grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow={chairmanMessage.eyebrow || 'A Message from the Chairman & CEO'}
                title={chairmanMessage.heading || 'Welcome to Goshen-Zion Global Ltd.'}
                intro={chairmanMessage.subheading}
                tone="dark"
              />

              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <SmartImage
                  src={chairmanMessage.image || founder?.image}
                  alt={`Portrait of ${founderName}`}
                  className="h-16 w-16 shrink-0 rounded-full ring-2 ring-gold-400/40"
                  fallbackIcon="users"
                />
                <div>
                  <p className="font-display text-[13px] font-semibold text-white">{founderName}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-white/50">
                    Founder, Chairman &amp; Chief Executive Officer
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-8" delay={120}>
              <div className="relative rounded-[26px] border border-white/10 bg-white/[0.04] p-7 sm:p-10">
                <span className="block font-serif text-[64px] italic leading-none text-gold-400/60">
                  &ldquo;
                </span>
                <RichText html={chairmanMessage.body} tone="dark" className="-mt-4 max-w-3xl" />

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="font-serif text-[21px] italic text-gold-300">{founderName}</p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
                    Founder, Chairman &amp; Chief Executive Officer
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/35">Goshen-Zion Global Ltd.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Vision & mission */}
      <section className="relative overflow-hidden bg-cream-50 py-20 lg:py-28">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold-200/30 blur-3xl" />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow={visionMission?.eyebrow || 'Purpose'}
              title={visionMission?.heading || 'Our Vision & Mission'}
              intro={visionMission?.subheading}
              align="center"
            />
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {(visionMission?.items ?? []).map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <div className="group relative h-full overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-8 shadow-[var(--shadow-card)] transition duration-500 hover:border-gold-300/70 hover:shadow-soft sm:p-10">
                  <span className="absolute right-6 top-6 font-serif text-[64px] italic leading-none text-gold-100 transition group-hover:text-gold-200/80">
                    0{index + 1}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-300">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={coreValues?.eyebrow || 'What Guides Us'}
              title={coreValues?.heading || 'Our Core Values'}
              intro={coreValues?.subheading}
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-200/70 sm:grid-cols-2 lg:grid-cols-3">
            {(coreValues?.items ?? []).map((item, index) => (
              <div
                key={item.title}
                className="group relative bg-white p-7 transition duration-500 hover:bg-cream-50 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy-100 bg-cream-50 text-navy-800 transition group-hover:border-gold-300 group-hover:text-gold-600">
                    <Icon name={item.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 text-[16px]">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.75] text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-28">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

        <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={philosophy?.eyebrow || 'Our Business Philosophy'}
              title={philosophy?.heading || 'Practical solutions. Sustainable enterprises.'}
              intro={philosophy?.subheading}
              tone="dark"
            />
            <RichText html={philosophy?.body} tone="dark" className="mt-7 max-w-xl" />

            <div className="mt-8 flex flex-wrap gap-3">
              {['Quality', 'Responsible investment', 'Professional management'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-medium text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <SmartImage
              src={philosophy?.image}
              alt="Business planning at Goshen-Zion Global Ltd"
              className="aspect-[4/3] rounded-[26px] border border-white/10"
              fallbackIcon="chart"
            />
          </Reveal>
        </div>
      </section>

      {/* Established division note */}
      {established && (
        <section className="border-b border-slate-200 bg-white">
          <div className="container-page flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600">
                <Icon name={established.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[13.5px] font-semibold text-navy-800">
                  {established.name}
                </p>
                <p className="mt-1 text-[12.5px] text-slate-500">
                  Operational since 1 November 2026. Other divisions are planned investments.
                </p>
              </div>
            </div>
            <Link to={`/divisions/${established.slug}`} className="link-arrow shrink-0">
              Explore the division
              <ArrowRight className="h-4 w-4 text-gold-600 transition" />
            </Link>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Our Commitment"
        title="A corporate organisation positioned for long-term growth."
        text="We believe successful businesses are built on trust, sound management and the ability to identify and develop opportunities. We would be pleased to hear from you."
        primaryLabel="Contact Our Team"
        primaryTo="/contact"
        secondaryLabel="Explore Our Divisions"
        secondaryTo="/divisions"
      />
    </>
  )
}
