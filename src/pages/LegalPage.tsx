import { Link } from 'react-router-dom'
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react'
import { useSite } from '@/context/SiteContext'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { PageLoader, ErrorState } from '@/components/Loading'

type Policy = 'privacy' | 'terms' | 'cookies'

const POLICIES: Array<{ key: Policy; label: string; title: string; path: string }> = [
  { key: 'privacy', label: 'Privacy Policy', title: 'Privacy Policy', path: '/privacy' },
  { key: 'terms', label: 'Terms & Conditions', title: 'Terms & Conditions', path: '/terms' },
  { key: 'cookies', label: 'Cookie Policy', title: 'Cookie Policy', path: '/cookies' },
]

const CONTENT_KEY: Record<Policy, 'privacy_policy' | 'terms_conditions' | 'cookie_policy'> = {
  privacy: 'privacy_policy',
  terms: 'terms_conditions',
  cookies: 'cookie_policy',
}

export function LegalPage({ policy }: { policy: Policy }) {
  const { site, loading, error, refresh } = useSite()
  const meta = POLICIES.find((item) => item.key === policy) ?? POLICIES[0]
  const content = site?.legal[CONTENT_KEY[policy]]

  useSeo({
    title: `${meta.title} | Goshen-Zion Global Ltd`,
    description: `${meta.title} for the Goshen-Zion Global Ltd website, a Nigerian business based in Egbeda, Lagos State.`,
    image: site?.seo.og_image,
    imageAlt: `${meta.title} — Goshen-Zion Global Ltd`,
  })

  if (loading) return <PageLoader fullScreen />
  if (error || !site) return <ErrorState onRetry={refresh} />

  return (
    <>
      <PageHero
        eyebrow="Legal & Policies"
        title={meta.title}
        intro="Please read this policy carefully. It explains the standards and commitments that apply to our website and business communications."
        crumbs={[{ label: meta.title }]}
        size="compact"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Legal documents
                </p>
                <nav className="mt-4 space-y-1">
                  {POLICIES.map((item) => (
                    <Link
                      key={item.key}
                      to={item.path}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-3 text-[12.5px] font-medium transition',
                        item.key === policy
                          ? 'bg-navy-800 text-white'
                          : 'text-slate-600 hover:bg-cream-50 hover:text-navy-800',
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="h-3.5 w-3.5" />
                        {item.label}
                      </span>
                      <ArrowRight className="h-3 w-3 opacity-50" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="rounded-[22px] border border-slate-200/80 bg-cream-50 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gold-600 shadow-sm">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <p className="mt-4 font-display text-[13px] font-semibold text-navy-800">
                  Questions about this policy?
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                  Contact our corporate office and we will respond within a reasonable period.
                </p>
                <Link to="/contact" className="link-arrow mt-4 text-[11.5px]">
                  Contact us
                  <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Goshen-Zion Global Ltd
                </p>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                  Effective 2026
                </p>
              </div>

              <RichText html={content} className="mt-7" />
            </div>

            {site.legal.legal_note && (
              <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
                <p className="text-[11.5px] leading-relaxed text-navy-800">
                  <strong className="font-semibold">Legal note:</strong> {site.legal.legal_note}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
