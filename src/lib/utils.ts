export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatMonthYear(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(date)
}

export function stripHtml(html?: string | null): string {
  if (!html) return ''
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function truncate(value: string, length = 160): string {
  if (value.length <= length) return value
  return `${value.slice(0, length).replace(/\s+\S*$/, '')}…`
}

/** Returns the first `count` paragraphs of trusted CMS HTML. */
export function htmlParagraphs(html?: string | null, count = 2): string {
  if (!html) return ''

  return html
    .split(/<\/p>/i)
    .filter((part) => part.trim())
    .slice(0, count)
    .map((part) => `${part.trim()}</p>`)
    .join('')
}

export function toParagraphs(value?: string | null): string[] {
  if (!value) return []
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

export function telHref(phone?: string | null): string | undefined {
  if (!phone) return undefined
  const cleaned = phone.replace(/[^\d+]/g, '')
  return cleaned ? `tel:${cleaned}` : undefined
}

export function mailHref(email?: string | null): string | undefined {
  return email ? `mailto:${email}` : undefined
}

export function mapsHref(address?: string | null): string | undefined {
  if (!address) return undefined
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export function readingTime(html?: string | null): number {
  const words = stripHtml(html).split(/\s+/).length
  return Math.max(1, Math.round(words / 220))
}

export function pad(value: number): string {
  return String(value).padStart(2, '0')
}
