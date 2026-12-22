import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaginationProps {
  currentPage: number
  lastPage: number
  onChange: (page: number) => void
  className?: string
}

export function Pagination({ currentPage, lastPage, onChange, className }: PaginationProps) {
  if (lastPage <= 1) return null

  const pages: number[] = []

  for (let page = 1; page <= lastPage; page += 1) {
    if (page === 1 || page === lastPage || Math.abs(page - currentPage) <= 1) {
      pages.push(page)
    }
  }

  return (
    <nav
      aria-label="Pagination"
      className={cn('mt-12 flex flex-wrap items-center justify-center gap-2', className)}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-700 transition hover:border-navy-300 hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((page, index) => {
        const previous = pages[index - 1]
        const showGap = previous !== undefined && page - previous > 1

        return (
          <span key={page} className="flex items-center gap-2">
            {showGap && <span className="px-1 text-slate-400">…</span>}
            <button
              type="button"
              onClick={() => onChange(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={cn(
                'flex h-10 min-w-10 items-center justify-center rounded-full px-3 font-display text-[12.5px] font-semibold transition',
                page === currentPage
                  ? 'bg-navy-800 text-white'
                  : 'border border-slate-200 text-navy-700 hover:border-navy-300 hover:bg-navy-50',
              )}
            >
              {page}
            </button>
          </span>
        )
      })}

      <button
        type="button"
        onClick={() => onChange(Math.min(lastPage, currentPage + 1))}
        disabled={currentPage === lastPage}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-700 transition hover:border-navy-300 hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}

interface EmptyStateProps {
  title: string
  message: string
  actionLabel?: string
  actionTo?: string
}

export function EmptyState({ title, message, actionLabel, actionTo }: EmptyStateProps) {
  return (
    <div className="rounded-[22px] border border-dashed border-slate-300 bg-cream-50 px-6 py-16 text-center">
      <p className="font-display text-lg font-semibold text-navy-800">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-slate-500">{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-outline mt-6 inline-flex">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
