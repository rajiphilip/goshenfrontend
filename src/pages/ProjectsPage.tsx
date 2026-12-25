import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { usePageData } from '@/lib/usePage'
import { useSite } from '@/context/SiteContext'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { RichText } from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { ProjectCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { PageLoader, ErrorState, CardsSkeleton } from '@/components/Loading'
import { EmptyState } from '@/components/Pagination'

export function ProjectsPage() {
  const { site } = useSite()
  const { sections, loading, error, reload } = usePageData('projects')
  const { data: response, loading: projectsLoading } = useApi(
    () => api.projects({ per_page: 30 }),
    ['projects-index'],
  )
  const [searchParams, setSearchParams] = useSearchParams()

  const hero = sections.hero
  const capabilities = sections.capabilities
  const note = sections.note

  const divisionFilter = searchParams.get('division') ?? ''
  const statusFilter = searchParams.get('status') ?? ''

  useSeo({
    title: 'Projects & LED Screen Portfolio in Lagos, Nigeria | Goshen-Zion Global Ltd',
    description:
      'Explore the LED screen capabilities, equipment, completed work and development pipeline of Goshen-Zion Global Ltd in Lagos and Nigeria. Completed and proposed projects are clearly labelled.',
    image: hero?.image ?? site?.seo.og_image,
    imageAlt: 'Projects and LED screen portfolio of Goshen-Zion Global Ltd in Lagos, Nigeria',
    keywords:
      'LED screen rental projects Lagos, event display portfolio Nigeria, Goshen-Zion Global projects, LED display installation Lagos, event technology portfolio Nigeria',
  })

  const allProjects = response?.data ?? []

  const projects = useMemo(
    () =>
      allProjects.filter((project) => {
        const divisionMatch = divisionFilter
          ? project.division?.slug === divisionFilter
          : true
        const statusMatch = statusFilter ? project.status === statusFilter : true
        return divisionMatch && statusMatch
      }),
    [allProjects, divisionFilter, statusFilter],
  )

  function setFilter(key: 'division' | 'status', value: string) {
    const next = new URLSearchParams(searchParams)

    if (value) next.set(key, value)
    else next.delete(key)

    setSearchParams(next, { replace: true })
  }

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'Projects & Portfolio'}
        title={hero?.heading || 'Our Work. Our Capabilities. Our Vision.'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'Projects & Portfolio' }]}
      />

      {/* Filters */}
      <section className="sticky top-[74px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="container-page flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <FilterChip
              active={!divisionFilter}
              onClick={() => setFilter('division', '')}
              label="All divisions"
            />
            {site?.divisions.map((division) => (
              <FilterChip
                key={division.slug}
                active={divisionFilter === division.slug}
                onClick={() => setFilter('division', division.slug)}
                label={
                  {
                    'led-screen-rental': 'LED Rental',
                    'agriculture-agro-processing': 'Agriculture',
                    'hospitality-event-services': 'Hospitality',
                    'real-estate-property-investments': 'Real Estate',
                  }[division.slug] ?? division.name
                }
              />
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="flex gap-1.5">
              {[
                ['', 'All work'],
                ['completed', 'Completed'],
                ['proposed', 'Proposed'],
              ].map(([value, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setFilter('status', value)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] transition',
                    statusFilter === value
                      ? 'bg-gold-400 text-navy-950'
                      : 'border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-navy-800',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:inline">
              {projects.length} record{projects.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Portfolio Records"
                title="Verified work & labelled proposals"
                intro="Only actual projects and authorised photographs are presented as completed work. Future concepts appear as proposed projects."
              />
              {(divisionFilter || statusFilter) && (
                <button
                  type="button"
                  onClick={() => setSearchParams({}, { replace: true })}
                  className="link-arrow shrink-0"
                >
                  Clear filters
                </button>
              )}
            </div>
          </Reveal>

          <div className="mt-10">
            {projectsLoading ? (
              <CardsSkeleton count={6} />
            ) : projects.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <Reveal key={project.slug} delay={(index % 3) * 80}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No projects match these filters"
                message="Try a different division or status, or view our full portfolio."
                actionLabel="View all projects"
                actionTo="/projects"
              />
            )}
          </div>

          <div className="mt-12 flex flex-col items-start gap-3 rounded-2xl border border-slate-200/80 bg-cream-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" strokeWidth={1.6} />
              <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate-500">
                {note?.body
                  ? note.body.replace(/<[^>]*>/g, '')
                  : 'Photography may include representative images where project photography is not yet available. Records are updated as verified material is supplied.'}
              </p>
            </div>
            <Link to="/contact" className="link-arrow shrink-0">
              Project enquiries
              <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      {(capabilities?.items.length ?? 0) > 0 && (
        <section className="bg-cream-50 py-16 lg:py-24">
          <div className="container-page">
            <Reveal>
              <SectionHeading
                eyebrow={capabilities?.eyebrow || 'What We Deliver'}
                title={capabilities?.heading || 'Capabilities across our divisions'}
                intro={capabilities?.subheading}
              />
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities?.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="group h-full rounded-[20px] border border-slate-200/80 bg-white p-6 transition duration-500 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-[var(--shadow-card)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-gold-300">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-[15.5px]">{item.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-[1.75] text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Note */}
      {note && (
        <section className="bg-white py-16 lg:py-20">
          <div className="container-page">
            <Reveal>
              <div className="relative overflow-hidden rounded-[26px] border border-gold-200 bg-gradient-to-br from-cream-50 via-white to-cream-100 p-8 sm:p-12">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-200/30 blur-2xl" />
                <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <span className="eyebrow">{note.eyebrow || 'A Transparent Portfolio'}</span>
                    <h2 className="mt-4 text-[26px] sm:text-[32px]">
                      {note.heading || 'Actual work and proposed projects are clearly labelled'}
                    </h2>
                    <RichText html={note.body} className="mt-4 text-[13.5px]" />
                  </div>
                  <div className="lg:col-span-4 lg:justify-self-end">
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-gold-200 bg-white text-gold-500 shadow-[var(--shadow-card)]">
                      <ShieldCheck className="h-9 w-9" strokeWidth={1.3} />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Your Next Project"
        title="Let's talk about what you are planning."
        text="From a single event display to a long-term development partnership, our team will help you define the right approach."
        primaryLabel="Request a Quote"
        primaryTo="/contact"
        secondaryLabel="Explore Divisions"
        secondaryTo="/divisions"
      />
    </>
  )
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-semibold transition',
        active
          ? 'border-navy-800 bg-navy-800 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-navy-300',
      )}
    >
      {label}
    </button>
  )
}
