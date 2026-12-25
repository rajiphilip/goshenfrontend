import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Newspaper } from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { usePageData } from '@/lib/usePage'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'
import { PageHero } from '@/components/PageHero'
import { PostCard } from '@/components/cards'
import { Pagination, EmptyState } from '@/components/Pagination'
import { CTASection } from '@/components/CTASection'
import { Reveal } from '@/components/Reveal'
import { PageLoader, ErrorState, CardsSkeleton } from '@/components/Loading'

export function NewsPage() {
  const { sections, loading, error, reload } = usePageData('news')
  const [searchParams, setSearchParams] = useSearchParams()

  const hero = sections.hero
  const category = searchParams.get('category') ?? ''
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1)

  const { data: categoriesResponse } = useApi(() => api.postCategories(), ['post-categories'])
  const { data: postsResponse, loading: postsLoading } = useApi(
    () => api.posts({ page, category: category || undefined, per_page: 9 }),
    [page, category],
  )

  useSeo({
    title: 'News & Business Updates | Goshen-Zion Global Ltd, Lagos Nigeria',
    description:
      'Read the latest company news, LED event technology insight, investment updates and business announcements from Goshen-Zion Global Ltd in Lagos, Nigeria.',
    image: hero?.image,
    imageAlt: 'News and business updates from Goshen-Zion Global Ltd in Lagos, Nigeria',
    keywords:
      'Goshen-Zion Global news, LED screen rental Lagos news, Nigeria business updates, event technology Nigeria, Lagos business announcements',
  })

  function setCategory(next: string) {
    const params = new URLSearchParams()

    if (next) params.set('category', next)

    setSearchParams(params, { replace: true })
  }

  function setPage(next: number) {
    const params = new URLSearchParams(searchParams)

    if (next <= 1) params.delete('page')
    else params.set('page', String(next))

    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) return <PageLoader fullScreen />
  if (error) return <ErrorState onRetry={reload} />

  const posts = postsResponse?.data ?? []
  const meta = postsResponse?.meta
  const categories = categoriesResponse?.data ?? []

  const showFeatured = page === 1 && !category && posts.length > 0 && posts[0].is_featured
  const featured = showFeatured ? posts[0] : null
  const gridPosts = featured ? posts.slice(1) : posts

  return (
    <>
      <PageHero
        eyebrow={hero?.eyebrow || 'News & Updates'}
        title={hero?.heading || 'Stay Connected with Goshen-Zion Global Ltd.'}
        intro={hero?.subheading}
        image={hero?.image}
        crumbs={[{ label: 'News & Updates' }]}
      />

      {/* Category filter */}
      <section className="sticky top-[74px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="container-page flex items-center gap-2 overflow-x-auto py-4">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold transition',
              !category
                ? 'border-navy-800 bg-navy-800 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-navy-300',
            )}
          >
            All updates
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(item.slug)}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold transition',
                category === item.slug
                  ? 'border-navy-800 bg-navy-800 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-navy-300',
              )}
            >
              {item.name}
              {typeof item.posts_count === 'number' && (
                <span
                  className={cn(
                    'text-[9px]',
                    category === item.slug ? 'text-white/50' : 'text-slate-400',
                  )}
                >
                  {item.posts_count}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                {category
                  ? categories.find((item) => item.slug === category)?.name || 'Category'
                  : 'Latest Updates'}
              </span>
              <h2 className="mt-4 text-[28px] sm:text-[34px]">
                {category ? 'Filtered updates' : 'News from across our business'}
              </h2>
            </div>
            {meta && (
              <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-slate-400">
                {meta.total} article{meta.total === 1 ? '' : 's'}
              </span>
            )}
          </div>

          <div className="mt-10">
            {postsLoading && posts.length === 0 ? (
              <CardsSkeleton count={6} />
            ) : posts.length === 0 ? (
              <EmptyState
                title="No updates published yet"
                message="There are no articles in this category at the moment. Please check back soon or explore our latest company news."
                actionLabel="View all updates"
                actionTo="/news"
              />
            ) : (
              <>
                {featured && (
                  <Reveal className="mb-8">
                    <PostCard post={featured} featured />
                  </Reveal>
                )}

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {gridPosts.map((post, index) => (
                    <Reveal key={post.slug} delay={(index % 3) * 80}>
                      <PostCard post={post} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>

          {meta && meta.last_page > 1 && (
            <Pagination currentPage={meta.current_page} lastPage={meta.last_page} onChange={setPage} />
          )}
        </div>
      </section>

      {/* Media / newsroom strip */}
      <section className="bg-cream-50 py-14">
        <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-navy-700 shadow-sm">
              <Newspaper className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <div>
              <p className="font-display text-[14px] font-semibold text-navy-800">
                Media & press enquiries
              </p>
              <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-slate-500">
                Journalists and media organisations can contact our corporate office for verified
                company information, statements and imagery.
              </p>
            </div>
          </div>
          <Link to="/contact?category=general" className="btn-outline shrink-0">
            Contact the newsroom
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTASection
        eyebrow="Stay Connected"
        title="Have a question about a story?"
        text="Our corporate office is available to clarify published information and respond to media or partnership enquiries."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Investment Opportunities"
        secondaryTo="/investment"
      />
    </>
  )
}
