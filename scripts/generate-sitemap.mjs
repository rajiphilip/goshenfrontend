/**
 * Refreshes public/sitemap.xml before a production build.
 *
 * The file already in public/ is treated as the source of truth for core routes.
 * When the CMS API is reachable at build time, newly published divisions,
 * projects and news articles are merged in automatically. If the API is not
 * reachable, the existing sitemap is left untouched so builds never fail
 * because of a network problem.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SITE_URL = (process.env.VITE_SITE_URL || 'https://goshenzionglobal.com').replace(/\/+$/, '')
const API_URL = (
  process.env.VITE_API_URL ||
  process.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000/api/v1'
).replace(/\/+$/, '')

const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml')
const today = new Date().toISOString().slice(0, 10)

async function fetchCollection(resource) {
  const response = await fetch(`${API_URL}/${resource}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(2500),
  })

  if (!response.ok) {
    throw new Error(`${resource} returned ${response.status}`)
  }

  const payload = await response.json()
  return Array.isArray(payload?.data) ? payload.data : []
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

async function main() {
  const existing = await readFile(sitemapPath, 'utf8')
  const locations = new Map()

  for (const match of existing.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = match[1]
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim()
    if (!loc || !loc.startsWith(SITE_URL)) continue
    const priority = block.match(/<priority>([^<]+)<\/priority>/)?.[1]?.trim() || '0.7'
    const changefreq = block.match(/<changefreq>([^<]+)<\/changefreq>/)?.[1]?.trim() || 'monthly'
    locations.set(loc, { loc, priority, changefreq })
  }

  const [divisions, projects, posts] = await Promise.allSettled([
    fetchCollection('divisions'),
    fetchCollection('projects?per_page=100'),
    fetchCollection('posts?per_page=100'),
  ])

  const addPath = (prefix, items, priority) => {
    if (items.status !== 'fulfilled') return
    for (const item of items.value) {
      if (!item?.slug) continue
      const loc = `${SITE_URL}${prefix}/${item.slug}`
      if (!locations.has(loc)) {
        locations.set(loc, {
          loc,
          priority,
          changefreq: prefix === '/news' ? 'weekly' : 'monthly',
        })
      }
    }
  }

  addPath('/divisions', divisions, '0.8')
  addPath('/projects', projects, '0.6')
  addPath('/news', posts, '0.6')

  const urls = [...locations.values()].map(({ loc, priority, changefreq }) => {
    const isHome = loc === `${SITE_URL}/`

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      ...(isHome
        ? [
            '    <image:image>',
            `      <image:loc>${SITE_URL}/og-image.jpg</image:loc>`,
            '      <image:title>LED screen rental in Lagos, Nigeria — Goshen-Zion Global Ltd</image:title>',
            '    </image:image>',
          ]
        : []),
      '  </url>',
    ].join('\n')
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')

  await writeFile(sitemapPath, xml, 'utf8')

  const failures = [divisions, projects, posts].filter((result) => result.status === 'rejected')
  console.log(
    `Sitemap refreshed with ${locations.size} URLs${
      failures.length ? ` (CMS API partially unavailable: ${failures.length} request(s) skipped)` : ''
    }.`,
  )
}

main().catch((error) => {
  console.warn(`Sitemap refresh skipped: ${error instanceof Error ? error.message : String(error)}`)
})
