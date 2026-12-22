import { Link } from 'react-router-dom'
import { ArrowRight, Home } from 'lucide-react'
import { useSeo } from '@/lib/seo'

export function NotFoundPage() {
  useSeo({
    title: 'Page not found | Goshen-Zion Global Ltd',
    description: 'The page you are looking for could not be found.',
    noIndex: true,
  })

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-400/[0.07] blur-3xl" />

      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-serif text-[110px] italic leading-none text-gold-400/90 sm:text-[150px]">
          404
        </p>
        <h1 className="mt-4 max-w-2xl text-[32px] text-white sm:text-[42px]">
          This page has moved on.
        </h1>
        <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-white/55">
          The page you are looking for could not be found. It may have been renamed, or the link
          may be out of date.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-gold">
            <Home className="h-4 w-4" />
            Back to home
          </Link>
          <Link to="/contact" className="btn-ghost-light">
            Contact us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-white/35">
          {[
            ['About', '/about'],
            ['Divisions', '/divisions'],
            ['Projects', '/projects'],
            ['Investment', '/investment'],
            ['News', '/news'],
          ].map(([label, to]) => (
            <Link key={to} to={to} className="transition hover:text-gold-300">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
