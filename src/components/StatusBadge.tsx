import { Check, Clock, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = 'established' | 'completed' | 'proposed' | 'planned' | string

interface StatusBadgeProps {
  status: Status
  label?: string | null
  className?: string
  tone?: 'auto' | 'on-image'
}

export function StatusBadge({ status, label, className, tone = 'auto' }: StatusBadgeProps) {
  const isLive = status === 'established' || status === 'completed'
  const Icon = isLive ? Check : status === 'proposed' ? Sparkles : Clock

  const resolvedLabel =
    label ||
    (status === 'established'
      ? 'Operational'
      : status === 'completed'
        ? 'Completed'
        : status === 'proposed'
          ? 'Proposed Project'
          : 'Planned Investment')

  return (
    <span
      className={cn(
        'chip',
        isLive
          ? 'border-gold-400/70 bg-gold-400 text-navy-950'
          : tone === 'on-image'
            ? 'border-white/30 bg-navy-950/70 text-white backdrop-blur'
            : 'border-navy-200 bg-white text-navy-700',
        className,
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={2.4} />
      {resolvedLabel}
    </span>
  )
}
