import { Loader2, RefreshCw, WifiOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoaderProps {
  label?: string
  className?: string
  fullScreen?: boolean
}

export function PageLoader({ label = 'Loading content', className, fullScreen }: LoaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4 text-center',
        fullScreen ? 'min-h-[70vh]' : 'py-24',
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 animate-spin text-gold-500" strokeWidth={1.8} />
      <p className="font-display text-[12px] font-medium uppercase tracking-[0.22em] text-slate-400">
        {label}
      </p>
    </div>
  )
}

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  title = 'We could not load this content',
  message = 'Please check your connection and try again. If the problem continues, contact our team.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-navy-700">
        <WifiOff className="h-6 w-6" strokeWidth={1.6} />
      </span>
      <h2 className="mt-6 text-2xl">{title}</h2>
      <p className="mt-3 max-w-md text-[14.5px] text-slate-500">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-navy mt-7">
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  )
}

export function CardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="surface-card overflow-hidden">
          <div className="aspect-[4/3] animate-pulse bg-slate-100" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  )
}
