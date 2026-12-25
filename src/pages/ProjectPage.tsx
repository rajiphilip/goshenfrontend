import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  MapPin,
  Sparkles,
  Tag,
} from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { useSite } from '@/context/SiteContext'
import { useSeo } from '@/lib/seo'
import { formatDate, stripHtml } from '@/lib/utils'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { StatusBadge } from '@/components/StatusBadge'
import { Gallery } from '@/components/Gallery'
import { ProjectCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { Reveal } from '@/components/Reveal'
import { PageLoader, ErrorState } from '@/components/Loading'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const { site } = useSite()
  const { data, loading, error, notFound, reload } = useApi(
    () => api.project(slug as string),
    [slug],
  )
  const { data: relatedResponse } = useApi(
    () => api.projects({ per_page: 12, division: data?.data.division?.slug }),
    [slug, data?.data.division?.slug],
  )

  const project = data?.data

  useSeo({
    title: project
      ? `${project.title}${project.location ? ` — ${project.location}` : ''}`
      : 'Project',
    description:
      stripHtml(project?.description).slice(0, 155) ||
      'Project and capability record from Goshen-Zion Global Ltd in Lagos, Nigeria.',
    image: project?.cover_image ?? site?.seo.og_image,
    imageAlt: project
      ? `${project.title} — Goshen-Zion Global Ltd`
      : 'Project — Goshen-Zion Global Ltd',
    keywords: project
      ? [
          project.title,
          project.category_label || project.category || '',
          project.division?.name || '',
          project.location || 'Lagos, Nigeria',
          'Goshen-Zion Global Ltd',
        ]
          .filter(Boolean)
          .join(', ')
      : undefined,
  })

  if (loading) return <PageLoader fullScreen />
  if (notFound) return <NotFoundPage />
  if (error) return <ErrorState onRetry={reload} />
  if (!project) return <NotFoundPage />

  const related = (relatedResponse?.data ?? [])
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3)

  const isProposed = project.status === 'proposed'
  const category =
    project.division?.slug === 'led-screen-rental'
      ? 'led_screen_rental'
      : project.division?.slug === 'agriculture-agro-processing'
        ? 'agriculture'
        : project.division?.slug === 'hospitality-event-services'
          ? 'hospitality'
          : project.division?.slug === 'real-estate-property-investments'
            ? 'real_estate'
            : 'general'

  return (
    <>
      <PageHero
        eyebrow={project.category_label || project.category || 'Project'}
        title={project.title}
        image={project.cover_image}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title }]}
        size="compact"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <StatusBadge status={project.status} label={project.status_label} />
          {project.division && (
            <Link
              to={`/divisions/${project.division.slug}`}
              className="inline-flex items-center gap-2 text-[12px] text-white/60 transition hover:text-gold-300"
            >
              <Tag className="h-3.5 w-3.5 text-gold-400" />
              {project.division.name}
            </Link>
          )}
          {project.location && (
            <span className="inline-flex items-center gap-2 text-[12px] text-white/60">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              {project.location}
            </span>
          )}
          {project.event_date && (
            <span className="inline-flex items-center gap-2 text-[12px] text-white/60">
              <CalendarDays className="h-3.5 w-3.5 text-gold-400" />
              {formatDate(project.event_date)}
            </span>
          )}
        </div>
      </PageHero>

      {isProposed && (
        <div className="border-b border-gold-200 bg-gold-50">
          <div className="container-page flex items-start gap-3 py-4">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
            <p className="text-[12.5px] leading-relaxed text-navy-800">
              <strong className="font-semibold">Proposed project.</strong> This record describes a
              development concept or pipeline item. It does not represent a completed project,
              confirmed acquisition or operating commitment.
            </p>
          </div>
        </div>
      )}

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="eyebrow">Project Overview</span>
              <RichText html={project.description} className="mt-5" />
            </Reveal>

            {project.gallery.length > 0 && (
              <Reveal className="mt-12">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-[21px]">Project gallery</h2>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    {isProposed ? 'Representative imagery' : 'Project imagery'}
                  </span>
                </div>
                <Gallery images={project.gallery} alt={project.title} />
              </Reveal>
            )}

            {isProposed && (
              <div className="mt-10 rounded-2xl border border-slate-200 bg-cream-50 p-6">
                <p className="font-display text-[13px] font-semibold text-navy-800">
                  About our development pipeline
                </p>
                <p className="mt-2 text-[12.5px] leading-[1.8] text-slate-500">
                  Proposed projects are evaluated on location, commercial viability, development
                  potential and long-term value. Any investment decision follows feasibility
                  studies, professional due diligence and the required statutory approvals.
                </p>
                <Link to="/investment" className="link-arrow mt-4">
                  Explore investment opportunities
                  <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                </Link>
              </div>
            )}

            <div className="mt-12">
              <Link to="/projects" className="link-arrow">
                <ArrowLeft className="h-4 w-4 text-gold-600" />
                Back to all projects
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-800">
                  Project details
                </h2>

                <dl className="mt-5 space-y-3.5 text-[12.5px]">
                  <DetailRow label="Status" value={project.status_label} />
                  <DetailRow label="Division" value={project.division?.name ?? '—'} />
                  <DetailRow label="Category" value={project.category ?? '—'} />
                  {project.client && <DetailRow label="Client" value={project.client} />}
                  <DetailRow label="Location" value={project.location ?? '—'} />
                  {project.event_date && (
                    <DetailRow label="Date" value={formatDate(project.event_date)} />
                  )}
                </dl>

                <div className="mt-6 space-y-2.5">
                  <Link to={`/contact?category=${category}`} className="btn-gold w-full !py-3">
                    Discuss a similar project
                  </Link>
                  <CopyLinkButton />
                </div>
              </div>

              {project.division && (
                <Link
                  to={`/divisions/${project.division.slug}`}
                  className="group block overflow-hidden rounded-[22px] border border-slate-200/80 bg-cream-50 p-6 transition hover:border-gold-300"
                >
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Division
                  </p>
                  <p className="mt-2 font-display text-[15px] font-semibold leading-snug text-navy-800">
                    {project.division.name}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-navy-700">
                    Explore division
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              )}

              {site?.contact.email && (
                <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 text-[12.5px] text-slate-500">
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-800">
                    Project enquiries
                  </p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-2 block break-all text-navy-700 underline decoration-gold-400 underline-offset-2"
                  >
                    {site.contact.email}
                  </a>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream-50 py-16 lg:py-24">
          <div className="container-page">
            <div className="flex items-end justify-between gap-6">
              <div>
                <span className="eyebrow">More from the portfolio</span>
                <h2 className="mt-4 text-[26px] sm:text-[32px]">Related projects</h2>
              </div>
              <Link to="/projects" className="link-arrow shrink-0">
                View all
                <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
              </Link>
            </div>

            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 80}>
                  <ProjectCard project={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Project Enquiries"
        title="Planning something similar?"
        text="Share your requirements with our team and we will advise on capability, availability and the next steps."
        primaryLabel="Talk to Our Team"
        primaryTo={`/contact?category=${category}`}
        secondaryLabel="View All Projects"
        secondaryTo="/projects"
      />
    </>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <dt className="shrink-0 text-slate-400">{label}</dt>
      <dd className="text-right font-medium text-navy-800">{value}</dd>
    </div>
  )
}

function CopyLinkButton() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button type="button" onClick={copy} className="btn-outline w-full !py-3">
      {copied ? <Check className="h-4 w-4 text-gold-600" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Link copied' : 'Copy project link'}
    </button>
  )
}
