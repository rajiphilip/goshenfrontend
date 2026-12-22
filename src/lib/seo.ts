import { useEffect } from 'react'

interface SeoOptions {
  title?: string | null
  description?: string | null
  image?: string | null
  keywords?: string | null
  type?: 'website' | 'article'
  noIndex?: boolean
}

const SITE_NAME = 'Goshen-Zion Global Ltd'

function upsertMeta(attribute: 'name' | 'property', key: string, content?: string | null) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)

  if (!content) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }

  link.href = href
}

export function useSeo({
  title,
  description,
  image,
  keywords,
  type = 'website',
  noIndex,
}: SeoOptions) {
  useEffect(() => {
    const resolvedTitle =
      !title || title.includes(SITE_NAME) ? title || SITE_NAME : `${title} | ${SITE_NAME}`

    document.title = resolvedTitle

    const url = window.location.href
    const canonical = `${window.location.origin}${window.location.pathname}`

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywords)
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : null)
    upsertMeta('property', 'og:title', resolvedTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    upsertMeta('name', 'twitter:title', resolvedTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
    upsertCanonical(canonical)
  }, [title, description, image, keywords, type, noIndex])
}

interface JsonLdProps {
  data: Record<string, unknown>
}

/** Injects a JSON-LD block for search engines while mounted. */
export function JsonLd({ data }: JsonLdProps) {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(data)
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [data])

  return null
}
