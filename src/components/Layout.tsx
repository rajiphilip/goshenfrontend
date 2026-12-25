import { useEffect, useMemo } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useSite } from '@/context/SiteContext'
import { JsonLd, siteGraphSchema } from '@/lib/seo'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from './WhatsAppButton'
import { ScrollToTop } from './ScrollToTop'

export function Layout() {
  const { site } = useSite()
  const { pathname } = useLocation()

  const structuredData = useMemo(() => siteGraphSchema(site), [site])

  useEffect(() => {
    document.documentElement.lang = 'en-NG'
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd id="site-structured-data" data={structuredData} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollToTop />
      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
