import { useEffect } from 'react'
import type { Faq, SiteResponse } from './types'

export const SITE_NAME = 'Goshen-Zion Global Ltd'
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? 'https://goshenzionglobal.com'
).replace(/\/+$/, '')

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const DEFAULT_KEYWORDS =
  'LED screen rental Lagos, LED display rental Nigeria, event screens Lagos, church LED screens, conference LED screens, wedding LED screens, Goshen-Zion Global Ltd'

const DEFAULT_PHONE = '+234 701 360 3544'
const DEFAULT_EMAIL = 'contact@goshenzionglobal.com'
const DEFAULT_ADDRESS =
  '3, Lateef Oluwanbe Street, Gemade Estate, Gowon, Egbeda, Lagos State, Nigeria.'
const DEFAULT_CITY = 'Egbeda, Lagos State'

interface SeoOptions {
  title?: string | null
  description?: string | null
  image?: string | null
  imageAlt?: string | null
  keywords?: string | null
  type?: 'website' | 'article'
  noIndex?: boolean
  publishedTime?: string | null
  modifiedTime?: string | null
  author?: string | null
  path?: string | null
}

function getSiteOrigin() {
  if (typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)) {
    return window.location.origin
  }

  return SITE_URL
}

function absoluteUrl(value?: string | null): string | null {
  if (!value) return null
  if (/^https?:\/\//i.test(value)) return value
  if (value.startsWith('//')) return `https:${value}`
  return `${SITE_URL}${value.startsWith('/') ? '' : '/'}${value}`
}

function normalizePath(path?: string | null) {
  if (!path && typeof window !== 'undefined') {
    path = window.location.pathname
  }

  const cleaned = (path || '/').split(/[?#]/)[0].replace(/\/+$/, '')
  return cleaned || '/'
}

export function canonicalUrl(path?: string | null) {
  return `${getSiteOrigin()}${normalizePath(path)}`
}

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

function upsertLink(
  rel: string,
  href: string | null,
  extra: Record<string, string> = {},
) {
  const selectorParts = [
    `link[rel="${rel}"]`,
    ...Object.entries(extra).map(([key, value]) => `[${key}="${value}"]`),
  ]
  const selector = `${selectorParts.join('')}`
  let link = document.head.querySelector<HTMLLinkElement>(selector)

  if (!href) {
    link?.remove()
    return
  }

  if (!link) {
    link = document.createElement('link')
    link.rel = rel
    for (const [key, value] of Object.entries(extra)) {
      link.setAttribute(key, value)
    }
    document.head.appendChild(link)
  }

  link.href = href
}

export function useSeo({
  title,
  description,
  image,
  imageAlt,
  keywords,
  type = 'website',
  noIndex,
  publishedTime,
  modifiedTime,
  author,
  path,
}: SeoOptions) {
  useEffect(() => {
    const resolvedTitle =
      !title || title.includes(SITE_NAME) ? title || SITE_NAME : `${title} | ${SITE_NAME}`

    document.title = resolvedTitle

    const url = canonicalUrl(path)
    const imageUrl = absoluteUrl(image) ?? DEFAULT_OG_IMAGE
    const resolvedDescription =
      description ||
      'Goshen-Zion Global Ltd provides professional LED screen rental and event technology in Lagos, Nigeria, with investment interests in agriculture, hospitality and real estate.'
    const resolvedKeywords = keywords || DEFAULT_KEYWORDS
    const resolvedAuthor = author || SITE_NAME

    upsertMeta('name', 'description', resolvedDescription)
    upsertMeta('name', 'keywords', resolvedKeywords)
    upsertMeta('name', 'author', resolvedAuthor)
    upsertMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    )
    upsertMeta('name', 'geo.region', 'NG-LA')
    upsertMeta('name', 'geo.placename', 'Lagos, Nigeria')

    upsertMeta('property', 'og:title', resolvedTitle)
    upsertMeta('property', 'og:description', resolvedDescription)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', imageAlt || resolvedTitle)
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_NG')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', resolvedTitle)
    upsertMeta('name', 'twitter:description', resolvedDescription)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertMeta('name', 'twitter:image:alt', imageAlt || resolvedTitle)

    if (type === 'article') {
      upsertMeta('property', 'article:published_time', publishedTime || null)
      upsertMeta('property', 'article:modified_time', modifiedTime || publishedTime || null)
      upsertMeta('property', 'article:author', resolvedAuthor)
    } else {
      upsertMeta('property', 'article:published_time', null)
      upsertMeta('property', 'article:modified_time', null)
      upsertMeta('property', 'article:author', null)
    }

    upsertLink('canonical', url)
    upsertLink('alternate', url, { hreflang: 'en-NG' })
    upsertLink('alternate', url, { hreflang: 'x-default' })
  }, [
    title,
    description,
    image,
    imageAlt,
    keywords,
    type,
    noIndex,
    publishedTime,
    modifiedTime,
    author,
    path,
  ])
}

interface JsonLdProps {
  data: Record<string, unknown>
  id?: string
}

/** Injects or updates a JSON-LD block for search engines while mounted. */
export function JsonLd({ data, id }: JsonLdProps) {
  const serialized = JSON.stringify(data)

  useEffect(() => {
    const existing = id ? (document.getElementById(id) as HTMLScriptElement | null) : null
    let script = existing
    let appended = false

    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      if (id) script.id = id
      document.head.appendChild(script)
      appended = true
    }

    script.textContent = serialized

    return () => {
      if (appended) script.remove()
    }
  }, [serialized, id])

  return null
}

export function organizationSchema(site?: SiteResponse | null) {
  const contact = site?.contact
  const brand = site?.brand
  const socialLinks =
    site?.social.map((link) => link.url).filter(Boolean) ??
    [
      'https://www.facebook.com/goshenzion',
      'https://www.instagram.com/goshenzionglobal',
      'https://www.tiktok.com/@goshenzionglobal',
    ]

  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: brand?.name || SITE_NAME,
    alternateName: 'Goshen-Zion Global',
    description:
      brand?.short_description ||
      'A diversified Nigerian business enterprise providing professional LED screen rental and event technology in Lagos, with investment interests in agriculture, hospitality and real estate.',
    url: SITE_URL,
    logo: absoluteUrl(brand?.logo) || `${SITE_URL}/favicon.png`,
    image: absoluteUrl(site?.seo.og_image) || DEFAULT_OG_IMAGE,
    telephone: contact?.phone || DEFAULT_PHONE,
    email: contact?.email || DEFAULT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact?.address || DEFAULT_ADDRESS,
      addressLocality: contact?.city || DEFAULT_CITY,
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
    },
    areaServed: [
      { '@type': 'City', name: 'Lagos' },
      { '@type': 'Country', name: 'Nigeria' },
    ],
    founder: {
      '@type': 'Person',
      name: 'Victor Akinyemi',
      jobTitle: 'Founder, Chairman & Chief Executive Officer',
    },
    sameAs: socialLinks,
    knowsAbout: [
      'LED screen rental',
      'LED display rental',
      'Event technology',
      'Church LED screens',
      'Conference and corporate event displays',
      'Agriculture and agro-processing',
      'Hospitality and event services',
      'Real estate and property investment',
    ],
    openingHours: 'Mo-Fr 08:00-18:00',
    priceRange: '$$',
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      'Goshen-Zion Global Ltd — professional LED screen rental in Lagos, Nigeria, and diversified business investments.',
    inLanguage: 'en-NG',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function siteGraphSchema(site?: SiteResponse | null) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema(site), websiteSchema()],
  }
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

function plainText(html?: string | null) {
  return (html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function faqSchema(faqs: Array<Pick<Faq, 'question' | 'answer'>>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(faq.answer),
      },
    })),
  }
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string
  description?: string | null
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description: plainText(description) || `${name} services from ${SITE_NAME} in Lagos, Nigeria.`,
    url: canonicalUrl(path),
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'City', name: 'Lagos' },
      { '@type': 'Country', name: 'Nigeria' },
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: canonicalUrl('/contact'),
      servicePhone: DEFAULT_PHONE,
    },
  }
}

export function articleSchema({
  title,
  description,
  image,
  url,
  datePublished,
  author,
}: {
  title: string
  description?: string | null
  image?: string | null
  url: string
  datePublished?: string | null
  author?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: plainText(description) || title,
    image: image ? [absoluteUrl(image) || image] : [DEFAULT_OG_IMAGE],
    url: canonicalUrl(url),
    mainEntityOfPage: canonicalUrl(url),
    datePublished: datePublished || undefined,
    dateModified: datePublished || undefined,
    author: {
      '@type': author && author !== SITE_NAME ? 'Person' : 'Organization',
      name: author || SITE_NAME,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-NG',
  }
}
