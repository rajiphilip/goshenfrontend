import { useMemo } from 'react'
import DOMPurify from 'dompurify'
import { cn } from '@/lib/utils'

interface RichTextProps {
  html?: string | null
  className?: string
  tone?: 'light' | 'dark'
}

/** Renders CMS HTML after sanitising it in the browser. */
export function RichText({ html, className, tone = 'light' }: RichTextProps) {
  const clean = useMemo(() => {
    if (!html) return ''

    return DOMPurify.sanitize(html, {
      USE_PROFILES: { html: true },
      ADD_ATTR: ['target', 'rel'],
    })
  }, [html])

  if (!clean) return null

  return (
    <div
      className={cn('rich-text', tone === 'dark' && 'rich-text-dark', className)}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  )
}
