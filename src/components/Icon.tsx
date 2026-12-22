import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Leaf,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Monitor,
  MonitorPlay,
  Phone,
  PlayCircle,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap: Record<string, LucideIcon> = {
  led: MonitorPlay,
  layers: Layers,
  sparkle: Sparkles,
  chart: TrendingUp,
  'trending-up': TrendingUp,
  shield: ShieldCheck,
  users: Users,
  leaf: Leaf,
  star: Star,
  briefcase: Briefcase,
  monitor: Monitor,
  building: Building2,
  hospitality: UtensilsCrossed,
  mail: Mail,
  search: Search,
  'check-circle': CheckCircle2,
  check: Check,
  share: Share2,
  calendar: CalendarDays,
  clock: Clock,
  phone: Phone,
  'map-pin': MapPin,
  'bar-chart': BarChart3,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  menu: Menu,
  close: X,
  send: Send,
  loader: Loader2,
  alert: AlertCircle,
  play: PlayCircle,
}

interface IconProps {
  name?: string | null
  className?: string
  strokeWidth?: number
  fallback?: LucideIcon
}

export function Icon({ name, className, strokeWidth = 1.6, fallback = Sparkles }: IconProps) {
  const Component = (name && iconMap[name]) || fallback
  return <Component className={cn('h-5 w-5', className)} strokeWidth={strokeWidth} aria-hidden="true" />
}

interface SocialIconProps {
  name: string
  className?: string
}

/** Minimal, consistent brand glyphs for the social networks used in settings. */
export function SocialIcon({ name, className }: SocialIconProps) {
  const common = {
    className: cn('h-4 w-4', className),
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (name) {
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1H16V3Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...common}>
          <path d="M14 3v10.2a3.8 3.8 0 1 1-3.2-3.74" />
          <path d="M14 4.2A4.8 4.8 0 0 0 18.8 8" />
        </svg>
      )
    case 'x':
      return (
        <svg {...common}>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M7.5 10v7M7.5 7.2v.1M11.5 17v-4a2.5 2.5 0 0 1 5 0v4" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10.5 9.5l4.5 2.5-4.5 2.5z" />
        </svg>
      )
    default:
      return <Icon name="share" className={className} />
  }
}
