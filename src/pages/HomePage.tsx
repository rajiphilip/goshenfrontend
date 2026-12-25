import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { usePageData } from '@/lib/usePage'
import { useSite } from '@/context/SiteContext'
import { useSeo, JsonLd, faqSchema } from '@/lib/seo'
import type { Faq } from '@/lib/types'
import { cn, htmlParagraphs, mailHref, mapsHref, stripHtml, telHref } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { SmartImage } from '@/components/MediaImage'
import { RichText } from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { StatusBadge } from '@/components/StatusBadge'
import { DivisionCard, PostCard, ProjectCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { FaqAccordion } from '@/components/FaqAccordion'
import { PageLoader, ErrorState, CardsSkeleton } from '@/components/Loading'

const LOCAL_FAQS: Faq[] = [
  {
    id: 1,
    division_id: null,
    question: 'Do you provide LED screen rental in Lagos?',
    answer:
      'Yes. Goshen-Zion Global Ltd is based in Egbeda, Lagos State, and provides professional LED screen rental for churches, weddings, conferences, concerts and corporate events across Lagos and Nigeria. Our event-ready inventory includes P3.91 indoor LED displays, modular cabinets and technical support.',
  },
  {
    id: 2,
    division_id: null,
    question: 'Which areas of Lagos and Nigeria do you serve?',
    answer:
      'We serve events throughout Lagos, including Egbeda, Ikeja, Agege, Oshodi, Surulere, Yaba, Ebute Metta, Apapa, Victoria Island, Ikoyi, Lekki, Ajah, Ikorodu, Festac, Ojo, Alimosho and Ibeju-Lekki. Events in other Nigerian states are considered by arrangement, based on event scope, logistics and equipment availability.',
  },
  {
    id: 3,
    division_id: null,
    question: 'What types of events do you support with LED screens?',
    answer:
      'Our LED display rental service supports church services and conventions, weddings, conferences, corporate presentations, concerts, stage productions, product launches, schools and community events. We help clients choose a screen configuration that suits the venue, audience and content.',
  },
  {
    id: 4,
    division_id: null,
    question: 'Do you deliver, install and support the LED screens on site?',
    answer:
      'Yes. Delivery, installation, configuration and on-site technical support are part of our LED screen rental service. Setup time, venue access, power, rigging and support requirements are confirmed in your quotation and event plan before the event date.',
  },
  {
    id: 5,
    division_id: null,
    question: 'How much does LED screen rental cost in Lagos?',
    answer:
      'The cost depends on your event date, venue, screen size, display configuration, setup duration and technical support requirements. Share your event details with our team and we will prepare a tailored quotation for your budget and production plan.',
  },
  {
    id: 6,
    division_id: null,
    question: 'How do I request a quote for my event?',
    answer:
      'Call +234 701 360 3544 or +234 803 447 0952, message us on WhatsApp, or complete the enquiry form on our Contact page. Include your event date, venue, audience size, screen requirements and setup schedule so we can respond quickly with availability and pricing.',
  },
]

const LOCAL_FAQ_SCHEMA = faqSchema(LOCAL_FAQS)

function isExternalHref(url: string) {
  return /^(https?:\/\/|\/\/|#|mailto:|tel:)/i.test(url)
}

function HeroActionLink({
  label,
  url,
  variant,
}: {
  label: string
  url: string
  variant: 'primary' | 'secondary'
}) {
  const className = variant === 'primary' ? 'btn-gold' : 'btn-ghost-light'
  const content = (
    <>
      {label}
      {variant === 'primary' && <ArrowRight className="h-4 w-4" />}
    </>
  )

  if (isExternalHref(url)) {
    return (
      <a
        href={url}
        className={className}
        {...(/^https?:\/\//i.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <Link to={url} className={className}>
      {content}
    </Link>
  )
}

export function HomePage() {
  const { site } = useSite()
  const { sections, loading, error, reload } = usePageData('home')
  const { data: slidersResponse } = useApi(() => api.sliders(), ['home-sliders'])

  const { data: projectsResponse } = useApi(
    () => api.projects({ featured: true, per_page: 6 }),
    ['home-featured'],
  )
  const { data: postsResponse } = useApi(() => api.posts({ per_page: 3 }), ['home-latest'])

  const slides = slidersResponse?.data ?? []

  const hero = sections.hero
  const welcome = sections.welcome
  const chairmanMessage = sections.chairman_message
  const led = sections.led_showcase
  const divisionsIntro = sections.divisions
  const whyChoose = sections.why_choose
  const commitment = sections.commitment

  const projects = (projectsResponse?.data ?? []).slice(0, 3)
  const posts = postsResponse?.data ?? []
  const ledDivision = site?.divisions.find((division) => division.is_established)

  useSeo({
    title: site?.seo.title ?? 'LED Screen Rental in Lagos, Nigeria | Goshen-Zion Global Ltd',
    description:
      site?.seo.description ??
      'Goshen-Zion Global Ltd provides professional LED screen rental and event technology in Lagos, Nigeria, with investment interests in agriculture, hospitality and real estate.',
    image: site?.seo.og_image,
    imageAlt: 'LED screen rental in Lagos, Nigeria — Goshen-Zion Global Ltd',
    keywords: site?.seo.keywords,
  })

  const [activeSlide, setActiveSlide] = useState(0)
  const [isSliderPaused, setIsSliderPaused] = useState(false)
  const slideCount = slides.length
  const activeSlideIndex = slideCount > 0 ? activeSlide % slideCount : 0
  const activeSlideData = slideCount > 0 ? slides[activeSlideIndex] : null

  useEffect(() => {
    setActiveSlide(0)
  }, [slideCount])

  useEffect(() => {
    if (
      slideCount <= 1 ||
      isSliderPaused ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slideCount)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [slideCount, isSliderPaused])

  if (loading) return <PageLoader fullScreen label="Preparing the experience" />
  if (error) return <ErrorState onRetry={reload} />

  const stats =
    led?.items.length && led.items.length > 0
      ? led.items
      : [
          { value: '6', title: 'LED screens', subtitle: 'Event-ready', description: '', icon: 'led', image: null },
          { value: '24', title: 'LED cabinets', subtitle: 'Complete', description: '', icon: 'layers', image: null },
          { value: 'P3.91', title: 'Pixel pitch', subtitle: 'Indoor clarity', description: '', icon: 'sparkle', image: null },
          { value: '12m²', title: 'Display area', subtitle: 'Approx. total', description: '', icon: 'chart', image: null },
        ]

  const slideEyebrow = activeSlideData?.eyebrow || hero?.eyebrow || 'Goshen-Zion Global Ltd'
  const slideHeading = activeSlideData?.title || hero?.heading || 'Building Business Opportunities.'
  const slideSubheading = activeSlideData?.subtitle || hero?.subheading || 'Delivering Innovative Solutions.'
  const slideDescription =
    activeSlideData?.description ||
    (hero?.body
      ? stripHtml(hero.body)
      : 'A diversified Nigerian business enterprise focused on developing business opportunities, delivering quality services and creating sustainable value.')
  const primaryCta = activeSlideData?.cta_label
    ? { label: activeSlideData.cta_label, url: activeSlideData.cta_url || '/contact' }
    : { label: 'Explore Our Divisions', url: '/divisions' }
  const secondaryCta = activeSlideData?.secondary_cta_label
    ? {
        label: activeSlideData.secondary_cta_label,
        url: activeSlideData.secondary_cta_url || '/contact',
      }
    : { label: 'Request a Quote', url: '/contact' }

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slideCount)
  }
  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slideCount) % slideCount)
  }

  return (
    <>
      <JsonLd id="home-faq-jsonld" data={LOCAL_FAQ_SCHEMA} />

      {/* ---------------------------------------------------------------- Hero */}
      <section
        className="relative isolate overflow-hidden bg-navy-950"
        aria-roledescription="carousel"
        aria-label="LED screen highlights"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        onFocusCapture={() => setIsSliderPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsSliderPaused(false)
          }
        }}
      >
        {slideCount > 0 ? (
          slides.map((slide, index) =>
            slide.image ? (
              <img
                key={slide.id}
                src={slide.image}
                alt={index === activeSlideIndex ? slide.image_alt || '' : ''}
                aria-hidden={index === activeSlideIndex ? undefined : true}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover object-center',
                  index === activeSlideIndex ? 'opacity-55 slide-kenburns' : 'opacity-0',
                )}
                style={{ transition: 'opacity 1200ms ease-out' }}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ) : null,
          )
        ) : (
          hero?.image && (
            <img
              src={hero.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
              loading="eager"
            />
          )
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gold-400/[0.07] blur-3xl" />

        <div className="container-page relative flex min-h-[640px] flex-col justify-center py-20 sm:py-24 lg:min-h-[760px] lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div key={activeSlideData?.id ?? 'fallback'} className="slider-copy-in">
                <span className="eyebrow eyebrow-light">{slideEyebrow}</span>

                <h1 className="mt-6 max-w-3xl text-[40px] leading-[1.04] text-white sm:text-[54px] lg:text-[62px]">
                  {slideHeading}
                  <span className="sr-only">
                    {' '}
                    — LED Screen Rental &amp; Event Technology in Lagos, Nigeria
                  </span>
                </h1>

                {slideSubheading && (
                  <p className="mt-4 max-w-2xl font-serif text-[26px] font-normal italic leading-[1.2] text-gold-300 sm:text-[32px] lg:text-[36px]">
                    {slideSubheading}
                  </p>
                )}

                <p className="mt-6 max-w-xl text-[15.5px] leading-[1.85] text-white/65">
                  {slideDescription}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <HeroActionLink
                    label={primaryCta.label}
                    url={primaryCta.url}
                    variant="primary"
                  />
                  <HeroActionLink
                    label={secondaryCta.label}
                    url={secondaryCta.url}
                    variant="secondary"
                  />
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[11.5px] text-white/45">
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400/60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
                    </span>
                    LED division operational
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-gold-400/80" />
                    Lagos, Nigeria
                  </span>
                  <span className="hidden items-center gap-2 sm:inline-flex">
                    <Sparkles className="h-3.5 w-3.5 text-gold-400/80" />
                    4 business divisions
                  </span>
                </div>

                {slideCount > 1 && (
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2" role="group" aria-label="Slider pagination">
                      {slides.map((slide, index) => (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveSlide(index)}
                          aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                          aria-current={index === activeSlideIndex ? 'true' : undefined}
                          className={cn(
                            'h-1.5 rounded-full transition-all duration-500',
                            index === activeSlideIndex
                              ? 'w-10 bg-gold-400'
                              : 'w-4 bg-white/25 hover:bg-white/50',
                          )}
                        />
                      ))}
                    </div>

                    <span className="font-display text-[10.5px] font-semibold tabular-nums tracking-[0.18em] text-white/45">
                      {String(activeSlideIndex + 1).padStart(2, '0')}
                      <span className="mx-1 text-white/20">/</span>
                      {String(slideCount).padStart(2, '0')}
                    </span>

                    <div className="ml-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={showPreviousSlide}
                        aria-label="Previous slide"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-gold-300/50 hover:text-gold-200"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={showNextSlide}
                        aria-label="Next slide"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-gold-300/50 hover:text-gold-200"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* LED capability card */}
            <div className="lg:col-span-5 lg:pl-6">
              <div className="rounded-[26px] border border-white/12 bg-white/[0.055] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                    Established Division
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300">
                    <Icon name={ledDivision?.icon ?? 'led'} className="h-4 w-4" />
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[19px] font-semibold leading-snug text-white">
                  LED Screen Rental &amp; Event Technology
                </h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">
                  Professional display solutions for churches, conferences, weddings, concerts and
                  corporate events.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
                  {stats.slice(0, 4).map((stat, index) => (
                    <div key={stat.title ?? stat.value ?? index} className="bg-navy-950/50 px-4 py-4">
                      <span className="block font-display text-[24px] font-semibold leading-none tracking-tight text-white">
                        {stat.value}
                      </span>
                      <span className="mt-2 block text-[9px] font-semibold uppercase tracking-[0.14em] text-white/40">
                        {stat.title}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to={ledDivision ? `/divisions/${ledDivision.slug}` : '/divisions'}
                  className="mt-6 inline-flex items-center gap-2 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold-300 transition hover:text-gold-200"
                >
                  Explore the division
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="container-page flex items-center justify-between py-4">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {site?.divisions.slice(0, 4).map((division) => (
                <Link
                  key={division.slug}
                  to={`/divisions/${division.slug}`}
                  className="group inline-flex items-center gap-2.5 text-[11px] text-white/40 transition hover:text-white/80"
                >
                  <Icon name={division.icon} className="h-3.5 w-3.5 text-gold-400/70" />
                  <span className="hidden sm:inline">{division.name}</span>
                  <span className="sm:hidden">{division.status_short}</span>
                  {division.is_established ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  )}
                </Link>
              ))}
            </div>
            <span className="hidden shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-white/25 md:inline-flex">
              Scroll
              <ChevronDown className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Welcome */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-gold-100/40 blur-3xl" />

        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-[30px] border border-gold-300/70 sm:block" />
              <SmartImage
                src={welcome?.image}
                alt="Representative image of a business planning session"
                className="relative aspect-[4/5] rounded-[26px] shadow-[var(--shadow-soft)]"
                fallbackIcon="briefcase"
              />
              <div className="absolute -bottom-6 right-0 max-w-[240px] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-soft)] sm:-right-6">
                <p className="font-serif text-3xl italic leading-none text-gold-500">“</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
                  Built on trust, sound management and a commitment to customer satisfaction.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <SectionHeading
              eyebrow={welcome?.eyebrow || 'Welcome'}
              title={welcome?.heading || 'A business built to create lasting value'}
              intro={welcome?.subheading}
            />

            <RichText
              html={htmlParagraphs(welcome?.body, 2)}
              className="mt-6 text-[14.5px] leading-[1.85]"
            />

            <div className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-slate-100 pt-7">
              <div>
                <span className="font-display text-2xl font-semibold text-navy-800">2026</span>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  LED operations launched
                </p>
              </div>
              <div>
                <span className="font-display text-2xl font-semibold text-navy-800">4</span>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  Business divisions
                </p>
              </div>
            </div>

            <Link to="/about" className="link-arrow mt-8">
              Read our story
              <ArrowRight className="h-4 w-4 text-gold-600 transition" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------- Chairman & CEO message */}
      {chairmanMessage && (
        <section className="relative overflow-hidden bg-cream-50 py-20 lg:py-28">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold-200/30 blur-3xl" />
          <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow={chairmanMessage.eyebrow || 'A Message from the Chairman & CEO'}
                title={chairmanMessage.heading || 'Welcome to Goshen-Zion Global Ltd.'}
                intro={chairmanMessage.subheading}
              />

              <div className="mt-8 overflow-hidden rounded-[24px] border border-navy-100 bg-navy-950 p-6 text-white shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-4">
                  <SmartImage
                    src={chairmanMessage.image}
                    alt="Portrait of Victor Akinyemi, Founder, Chairman & Chief Executive Officer"
                    className="h-16 w-16 shrink-0 rounded-full ring-2 ring-gold-400/50"
                    fallbackIcon="users"
                  />
                  <div>
                    <p className="font-display text-[13px] font-semibold text-white">
                      Victor Akinyemi
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/50">
                      Founder, Chairman &amp; Chief Executive Officer
                    </p>
                  </div>
                </div>
                <p className="mt-5 border-t border-white/10 pt-5 font-serif text-[17px] italic leading-relaxed text-gold-300">
                  &ldquo;To build a sustainable, respected and forward-thinking company that
                  creates value today and leaves a lasting legacy for tomorrow.&rdquo;
                </p>
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-300 transition hover:text-gold-200"
                >
                  Meet our founder
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-8" delay={120}>
              <div className="relative h-full rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
                <span className="block font-serif text-[64px] italic leading-none text-gold-400/70">
                  &ldquo;
                </span>
                <RichText
                  html={chairmanMessage.body}
                  className="-mt-4 max-w-3xl text-[14px] leading-[1.85]"
                />

                <div className="mt-8 border-t border-slate-100 pt-6">
                  <p className="font-serif text-[21px] italic text-navy-800">Victor Akinyemi</p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                    Founder, Chairman &amp; Chief Executive Officer
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Goshen-Zion Global Ltd.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------- LED spotlight */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-28">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-gold-400/[0.08] blur-3xl" />

        <div className="container-page relative">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow={led?.eyebrow || 'Established Division'}
                title={led?.heading || 'LED Screen Rental & Event Technology'}
                tone="dark"
              />

              <p className="mt-3 font-serif text-[22px] italic text-gold-300">
                {led?.subheading || 'Bringing Every Event to Life.'}
              </p>

              <RichText html={led?.body} tone="dark" className="mt-6 max-w-xl" />

              <ul className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
                {[
                  'Professional event support',
                  'Flexible rental arrangements',
                  'Technical assistance',
                  'Customer-focused service',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-white/60">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={ledDivision ? `/divisions/${ledDivision.slug}` : '/divisions'}
                  className="btn-gold"
                >
                  Discover LED Rentals
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact?category=led_screen_rental" className="btn-ghost-light">
                  Check Availability
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={140}>
              <div className="relative">
                <SmartImage
                  src={led?.image}
                  alt="LED display at a live event"
                  className="aspect-[5/4] rounded-[26px] border border-white/10"
                  fallbackIcon="led"
                />
                <div className="absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/10" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-navy-950/75 px-5 py-4 backdrop-blur-md">
                  <div>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                      Event-ready inventory
                    </span>
                    <span className="mt-1 block font-display text-[13.5px] font-semibold text-white">
                      P3.91 indoor displays · 12m² total
                    </span>
                  </div>
                  <StatusBadge status="established" label="Operational" className="shrink-0" />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.title ?? stat.value ?? index} className="bg-navy-900/80 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[30px] font-semibold leading-none text-white sm:text-[34px]">
                    {stat.value}
                  </span>
                  <Icon name={stat.icon} className="h-5 w-5 text-gold-400/70" />
                </div>
                <p className="mt-3 font-display text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-300/90">
                  {stat.title}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/40">
                  {stat.description || stat.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------- Local SEO: Lagos & Nigeria */}
      <section
        className="relative overflow-hidden bg-white py-20 lg:py-28"
        aria-labelledby="led-rental-lagos-heading"
      >
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-gold-100/40 blur-3xl" />
        <div className="container-page relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow">Serving Lagos &amp; Nigeria</span>
              <h2
                id="led-rental-lagos-heading"
                className="mt-5 text-[30px] leading-[1.12] sm:text-[38px] lg:text-[42px]"
              >
                LED Screen Rental in Lagos, Nigeria
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.85] text-slate-600">
                Looking for reliable LED screen rental in Lagos? Goshen-Zion Global Ltd provides
                professional LED display rental and event technology for churches, weddings,
                conferences, concerts and corporate events across Lagos and Nigeria. From our
                corporate office in Egbeda, Lagos State, we supply event-ready P3.91 indoor LED
                screens, modular cabinets and on-site technical support that help your message,
                stage or brand stand out.
              </p>
              <p className="mt-4 text-[14px] leading-[1.85] text-slate-500">
                Whether you are planning a church convention in Ikeja, a wedding reception in
                Lekki, a corporate conference on Victoria Island or a concert in Surulere, our team
                helps you choose the right display configuration for your venue, audience and
                content. Events outside Lagos are considered by arrangement, based on scope,
                logistics and equipment availability.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'Egbeda',
                  'Ikeja',
                  'Agege',
                  'Oshodi',
                  'Surulere',
                  'Yaba',
                  'Ebute Metta',
                  'Apapa',
                  'Victoria Island',
                  'Ikoyi',
                  'Lekki',
                  'Ajah',
                  'Ikorodu',
                  'Festac',
                  'Ojo',
                  'Alimosho',
                  'Ibeju-Lekki',
                ].map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-cream-50 px-3 py-1 text-[11px] font-medium text-navy-700"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact?category=led_screen_rental" className="btn-gold">
                  Request an LED Rental Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/divisions/${ledDivision?.slug || 'led-screen-rental'}`}
                  className="btn-outline"
                >
                  Explore LED Screen Rental
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={120}>
              <div className="rounded-[26px] border border-slate-200/80 bg-cream-50 p-7 shadow-[var(--shadow-card)] sm:p-8">
                <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Why book with us
                </span>
                <h3 className="mt-3 text-[22px] leading-snug text-navy-800">
                  Event-ready displays, delivered with care.
                </h3>
                <ul className="mt-5 space-y-3">
                  {[
                    'Event-ready P3.91 indoor LED displays',
                    'Modular LED cabinets for stages, walls and venues',
                    'Delivery, installation and on-site technical support',
                    'Quotations tailored to your event and budget',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 space-y-3 border-t border-slate-200/80 pt-6 text-[12.5px] leading-relaxed text-slate-600">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <a
                      href={mapsHref(
                        site?.contact.address ||
                          '3, Lateef Oluwanbe Street, Gemade Estate, Gowon, Egbeda, Lagos State, Nigeria.',
                      )}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="transition hover:text-gold-700"
                    >
                      {site?.contact.address ||
                        '3, Lateef Oluwanbe Street, Gemade Estate, Gowon, Egbeda, Lagos State, Nigeria.'}
                    </a>
                  </p>
                  {site?.contact.phone && (
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <Phone className="h-4 w-4 shrink-0 text-gold-600" />
                      <a href={telHref(site.contact.phone)} className="hover:text-gold-700">
                        {site.contact.phone}
                      </a>
                      {site.contact.phone_alt && (
                        <>
                          <span className="text-slate-300">·</span>
                          <a href={telHref(site.contact.phone_alt)} className="hover:text-gold-700">
                            {site.contact.phone_alt}
                          </a>
                        </>
                      )}
                    </p>
                  )}
                  {site?.contact.email && (
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-gold-600" />
                      <a
                        href={mailHref(site.contact.email)}
                        className="break-all hover:text-gold-700"
                      >
                        {site.contact.email}
                      </a>
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  <Link to="/gallery" className="link-arrow text-[11.5px]">
                    View our gallery
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-600" />
                  </Link>
                  <Link to="/projects" className="link-arrow text-[11.5px]">
                    See our portfolio
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-600" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 border-t border-slate-100 pt-14 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Local Questions"
                title="LED screen rental in Lagos: FAQs"
                intro="Quick answers for event planners, churches, businesses and families planning a display in Lagos or elsewhere in Nigeria."
              />
              <Link
                to="/contact?category=led_screen_rental"
                className="link-arrow mt-6 text-[12px]"
              >
                Ask us about your event
                <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              <FaqAccordion faqs={LOCAL_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Divisions */}
      <section className="bg-cream-50 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={divisionsIntro?.eyebrow || 'What We Do'}
                title={divisionsIntro?.heading || 'Our Business Divisions'}
                intro={divisionsIntro?.subheading}
              />
            </Reveal>
            <Reveal delay={100}>
              <Link to="/divisions" className="btn-outline shrink-0">
                All divisions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {site?.divisions.map((division, index) => (
              <Reveal key={division.slug} delay={index * 80}>
                <DivisionCard division={division} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="flex flex-col gap-3 rounded-2xl border border-gold-200/70 bg-gold-50/60 px-6 py-5 text-[12.5px] leading-relaxed text-navy-800 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl">
                <strong className="font-semibold">A transparent portfolio:</strong>{' '}
                {stripHtml(divisionsIntro?.body) ||
                  'LED Screen Rental is established and operational. Agriculture, hospitality and real estate are planned investment and development divisions.'}
              </p>
              <Link
                to="/investment"
                className="inline-flex shrink-0 items-center gap-1.5 font-display text-[11.5px] font-semibold text-gold-700"
              >
                Investment opportunities
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- Why choose us */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={whyChoose?.eyebrow || 'Our Difference'}
              title={whyChoose?.heading || 'Why Choose Goshen-Zion Global Ltd?'}
              intro={whyChoose?.subheading}
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(whyChoose?.items ?? []).map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="group relative h-full overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-[var(--shadow-card)]">
                  <span className="absolute right-5 top-4 font-display text-[38px] font-bold leading-none text-slate-100 transition group-hover:text-gold-100">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-navy-100 bg-cream-50 text-navy-800 transition group-hover:border-gold-300 group-hover:bg-gold-50 group-hover:text-gold-600">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 text-[16px] leading-snug">{item.title}</h3>
                  <p className="relative mt-2.5 text-[13px] leading-[1.75] text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Projects */}
      {(projects.length > 0 || !projectsResponse) && (
        <section className="bg-cream-50 py-20 lg:py-28">
          <div className="container-page">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow="Projects & Portfolio"
                  title="Capability you can see"
                  intro="Equipment demonstrations, completed assignments and projects in our development pipeline — each clearly labelled."
                />
              </Reveal>
              <Reveal delay={100}>
                <Link to="/projects" className="btn-outline shrink-0">
                  View all projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-12">
              {projects.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project, index) => (
                    <Reveal key={project.slug} delay={index * 80}>
                      <ProjectCard project={project} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <CardsSkeleton count={3} />
              )}
            </div>
          </div>
        </section>
      )}

      {/* --------------------------------------------------------------- News */}
      {posts.length > 0 && (
        <section className="bg-white py-20 lg:py-28">
          <div className="container-page">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow="News & Updates"
                  title="The latest from our business"
                  intro="Verified company announcements, sector insight and progress across our divisions."
                />
              </Reveal>
              <Reveal delay={100}>
                <Link to="/news" className="btn-outline shrink-0">
                  All news
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={post.slug} delay={index * 80}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------- CTA */}
      <CTASection
        image={hero?.image}
        eyebrow={commitment?.eyebrow || 'Our Corporate Commitment'}
        title={commitment?.heading || "Let's build opportunities together."}
        text={
          stripHtml(commitment?.body) ||
          'Our ambition is to build a reputable business organisation that creates opportunities, establishes valuable partnerships and contributes to economic development.'
        }
        primaryLabel="Start a Conversation"
        primaryTo="/contact"
        secondaryLabel="Explore Our Divisions"
        secondaryTo="/divisions"
      />
    </>
  )
}
