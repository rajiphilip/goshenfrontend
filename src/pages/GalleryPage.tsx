import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Play, X, ZoomIn } from 'lucide-react'
import { api } from '@/lib/api'
import type { GalleryItem } from '@/lib/types'
import { useApi } from '@/lib/useApi'
import { usePageData } from '@/lib/usePage'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState, CardsSkeleton } from '@/components/Loading'
import { EmptyState } from '@/components/Pagination'

type GalleryFilter = 'all' | 'image' | 'video'

export function GalleryPage() {
  const { sections, loading, error, reload } = usePageData('gallery')
  const { data: galleryResponse, loading: galleryLoading } = useApi(
    () => api.gallery(),
    ['gallery-index'],
  )
  const [filter, setFilter] = useState<GalleryFilter>('all')
  const [activeId, setActiveId] = useState<number | null>(null)

  const hero = sections.hero
  const allItems = galleryResponse?.data ?? []

  const items = useMemo(
    () => (filter === 'all' ? allItems : allItems.filter((item) => item.type === filter)),
    [allItems, filter],
  )

  const counts = useMemo(
    () => ({
      all: allItems.length,
      image: allItems.filter((item) => item.type === 'image').length,
      video: allItems.filter((item) => item.type === 'video').length,
    }),
    [allItems],
  )

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? null,
    [items, activeId],
  )
  const activeIndex = activeItem ? items.findIndex((item) => item.id === activeItem.id) : -1

  const closeViewer = () => setActiveId(null)

  const showPrevious = () => {
    if (activeIndex < 0 || items.length === 0) return
    setActiveId(items[(activeIndex - 1 + items.length) % items.length].id)
  }

  const showNext = () => {
    if (activeIndex < 0 || items.length === 0) return
    setActiveId(items[(activeIndex + 1) % items.length].id)
  }

  useEffect(() => {
    if (activeId === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveId(null)
      if (event.key === 'ArrowLeft') {
        if (activeIndex >= 0 && items.length > 0) {
          setActiveId(items[(activeIndex - 1 + items.length) % items.length].id)
        }
      }
      if (event.key === 'ArrowRight') {
        if (activeIndex >= 0 && items.length > 0) {
          setActiveId(items[(activeIndex + 1) % items.length].id)
        }
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeId, activeIndex, items])

  useSeo({
    title: 'LED Screen Rental Gallery in Lagos, Nigeria | Goshen-Zion Global Ltd',
    description:
      'Browse photos and videos of LED screens and live event setups by Goshen-Zion Global Ltd in Lagos, Nigeria — churches, conferences, weddings, concerts and technical demonstrations.',
    image: hero?.image,
    imageAlt: 'LED screen rental gallery — live events in Lagos, Nigeria by Goshen-Zion Global Ltd',
    keywords:
      'LED screen rental gallery Lagos, LED display photos Nigeria, event screens Lagos, church LED screens Nigeria, Goshen-Zion Global gallery',
  })

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  const filters: Array<{ value: GalleryFilter; label: string; count: number }> = [
    { value: 'all', label: 'All media', count: counts.all },
    { value: 'image', label: 'Photos', count: counts.image },
    { value: 'video', label: 'Videos', count: counts.video },
  ]

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'Gallery'}
        title={hero?.heading || 'Moments From Our Events & Operations'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'Gallery' }]}
      />

      {/* Filter bar */}
      <section className="sticky top-[74px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {filters.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setFilter(option.value)
                  setActiveId(null)
                }}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold transition',
                  filter === option.value
                    ? 'bg-navy-800 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-navy-300',
                )}
              >
                {option.label}
                <span
                  className={cn(
                    'text-[9px]',
                    filter === option.value ? 'text-white/55' : 'text-slate-400',
                  )}
                >
                  {option.count}
                </span>
              </button>
            ))}
          </div>

          <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:inline">
            {items.length} item{items.length === 1 ? '' : 's'}
          </span>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="bg-cream-50 py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Gallery"
              title="LED screens in action"
              intro="Browse photos and videos from live events, church services, technical demos and the setup work behind every production."
            />
          </Reveal>

          <div className="mt-10">
            {galleryLoading && allItems.length === 0 ? (
              <CardsSkeleton count={6} />
            ) : items.length === 0 ? (
              <EmptyState
                title="No gallery items yet"
                message="We are preparing photos and videos from our recent work. Please check back soon."
                actionLabel="Contact our team"
                actionTo="/contact"
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => (
                  <Reveal key={item.id} delay={(index % 3) * 80}>
                    <GalleryCard item={item} onOpen={() => setActiveId(item.id)} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your Next Event"
        title="Let's bring your event to life on screen."
        text="From a single LED display to a full event setup, our team will help you plan the right solution for your venue and audience."
        primaryLabel="Request a Quote"
        primaryTo="/contact"
        secondaryLabel="Explore LED Rentals"
        secondaryTo="/divisions/led-screen-rental"
      />

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeViewer}
        >
          <button
            type="button"
            onClick={closeViewer}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 sm:right-6 sm:top-6"
            aria-label="Close gallery viewer"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  showPrevious()
                }}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/60 text-white transition hover:bg-white/10 sm:left-6"
                aria-label="Previous item"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  showNext()
                }}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/60 text-white transition hover:bg-white/10 sm:right-6"
                aria-label="Next item"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="overflow-hidden rounded-2xl bg-navy-950 shadow-2xl">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.id}
                  src={activeItem.url || undefined}
                  poster={activeItem.poster || undefined}
                  controls
                  autoPlay
                  muted
                  playsInline
                  onVolumeChange={(event) => {
                    if (!event.currentTarget.muted) {
                      event.currentTarget.muted = true
                    }
                  }}
                  className="max-h-[72vh] w-full bg-black object-contain"
                >
                  Your browser does not support video playback.
                </video>
              ) : (
                <img
                  src={activeItem.url || undefined}
                  alt={activeItem.alt_text || activeItem.title}
                  className="max-h-[72vh] w-full bg-navy-950 object-contain"
                />
              )}
            </div>

            <div className="mt-5 px-1 pb-2 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-300">
                  {activeItem.type === 'video' ? (
                    <Film className="h-3 w-3" />
                  ) : (
                    <ImageIcon className="h-3 w-3" />
                  )}
                  {activeItem.type === 'video' ? 'Video' : 'Photo'}
                </span>
                {activeItem.category && (
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/45">
                    {activeItem.category}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-[20px] font-semibold text-white sm:text-[24px]">
                {activeItem.title}
              </h3>
              {activeItem.description && (
                <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-white/60">
                  {activeItem.description}
                </p>
              )}
              {items.length > 1 && (
                <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35">
                  {activeIndex + 1} / {items.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const isVideo = item.type === 'video'

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white text-left shadow-[var(--shadow-card)] transition duration-500 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-[var(--shadow-soft)]"
    >
      <span className="relative block aspect-[4/3] overflow-hidden bg-navy-950">
        {isVideo ? (
          item.poster ? (
            <img
              src={item.poster}
              alt={item.alt_text || item.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <video
              src={item.url || undefined}
              muted
              playsInline
              preload="metadata"
              className="pointer-events-none h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          )
        ) : (
          <img
            src={item.url || undefined}
            alt={item.alt_text || item.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        )}

        <span className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/10" />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/75 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
          {isVideo ? <Film className="h-3 w-3 text-gold-300" /> : <ImageIcon className="h-3 w-3 text-gold-300" />}
          {isVideo ? 'Video' : 'Photo'}
        </span>

        {isVideo ? (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-navy-950/55 text-white backdrop-blur transition duration-300 group-hover:scale-110 group-hover:border-gold-300/60 group-hover:bg-gold-400 group-hover:text-navy-950">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </span>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-navy-950/55 text-white backdrop-blur">
              <ZoomIn className="h-5 w-5" />
            </span>
          </span>
        )}
      </span>

      <span className="flex flex-1 flex-col p-5">
        {item.category && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
            {item.category}
          </span>
        )}
        <span className="mt-2 font-display text-[16px] font-semibold leading-snug text-navy-800 transition group-hover:text-gold-700">
          {item.title}
        </span>
        {item.description && (
          <span className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-slate-500">
            {item.description}
          </span>
        )}
      </span>
    </button>
  )
}
