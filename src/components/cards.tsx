import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Division, Post, Project } from '@/lib/types'
import { cn, formatDate, stripHtml, truncate } from '@/lib/utils'
import { StatusBadge } from './StatusBadge'
import { SmartImage } from './MediaImage'
import { Icon } from './Icon'

export function DivisionCard({ division, className }: { division: Division; className?: string }) {
  return (
    <Link
      to={`/divisions/${division.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition duration-500 hover:-translate-y-1.5 hover:border-gold-300/70 hover:shadow-soft',
        className,
      )}
    >
      <div className="relative">
        <SmartImage
          src={division.cover_image}
          alt={division.name}
          fallbackIcon={division.icon ?? 'led'}
          className="aspect-[16/10]"
          imgClassName="transition duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/50 to-transparent" />
        <div className="absolute left-4 top-4">
          <StatusBadge
            status={division.status}
            label={division.is_established ? 'Operational' : 'Planned Investment'}
          />
        </div>
        <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md">
          <Icon name={division.icon} className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[19px] leading-snug text-navy-800 transition group-hover:text-navy-950 sm:text-[20px]">
          {division.name}
        </h3>
        {division.tagline && (
          <p className="mt-1.5 font-serif text-[15px] italic text-gold-600">{division.tagline}</p>
        )}
        <p className="mt-3 text-[13.5px] leading-[1.75] text-slate-500 line-clamp-3">
          {division.summary}
        </p>

        {division.services.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {division.services.slice(0, 3).map((service) => (
              <span
                key={service}
                className="rounded-full bg-slate-100/80 px-2.5 py-1 text-[10.5px] font-medium text-slate-600"
              >
                {service}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-slate-100 pt-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {division.is_established
                ? `${division.projects_count ?? 0} portfolio record${(division.projects_count ?? 0) === 1 ? '' : 's'}`
                : 'Development pipeline'}
            </span>
            <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-semibold text-navy-800">
              Explore
              <ArrowUpRight className="h-3.5 w-3.5 text-gold-600 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition duration-500 hover:-translate-y-1.5 hover:border-gold-300/70 hover:shadow-soft',
        className,
      )}
    >
      <div className="relative">
        <SmartImage
          src={project.cover_image}
          alt={project.title}
          fallbackIcon={project.division?.icon ?? 'led'}
          className="aspect-[4/3]"
          imgClassName="transition duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={project.status} label={project.status_label} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold-600">
          {project.category && <span>{project.category}</span>}
          {project.event_date && (
            <span className="text-slate-400">{formatDate(project.event_date)}</span>
          )}
        </div>

        <h3 className="mt-3 text-[18px] leading-snug text-navy-800 line-clamp-2">{project.title}</h3>

        <p className="mt-2.5 text-[13px] leading-[1.7] text-slate-500 line-clamp-2">
          {truncate(stripHtml(project.description), 140)}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          {project.location ? (
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] text-slate-400">
              <MapPin className="h-3 w-3 shrink-0 text-gold-500" />
              <span className="truncate">{project.location}</span>
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-[11.5px] font-semibold text-navy-800">
            View
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-600 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function PostCard({
  post,
  featured = false,
  className,
}: {
  post: Post
  featured?: boolean
  className?: string
}) {
  return (
    <Link
      to={`/news/${post.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition duration-500 hover:-translate-y-1.5 hover:border-gold-300/70 hover:shadow-soft',
        featured && 'md:grid md:grid-cols-2 md:items-stretch',
        className,
      )}
    >
      <div className="relative">
        <SmartImage
          src={post.cover_image}
          alt={post.title}
          fallbackIcon="sparkle"
          className={cn('aspect-[16/10]', featured && 'md:h-full md:aspect-auto')}
          imgClassName="transition duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        {post.category && (
          <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur">
            {post.category.name}
          </span>
        )}
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'md:justify-center md:p-8')}>
        <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          <span className="text-gold-600">{post.formatted_date || formatDate(post.published_at)}</span>
          {post.reading_time && (
            <>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{post.reading_time} min read</span>
            </>
          )}
        </div>

        <h3
          className={cn(
            'mt-3 leading-snug text-navy-800',
            featured ? 'text-[23px] sm:text-[27px]' : 'text-[18px]',
          )}
        >
          {post.title}
        </h3>

        {post.excerpt && (
          <p
            className={cn(
              'mt-3 text-[13.5px] leading-[1.75] text-slate-500',
              featured ? 'line-clamp-3' : 'line-clamp-3',
            )}
          >
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2 pt-5 font-display text-[11.5px] font-semibold text-navy-800">
          Read article
          <ArrowUpRight className="h-3.5 w-3.5 text-gold-600 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  )
}
