import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Tag,
  User,
} from 'lucide-react'
import { api } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { useSeo, JsonLd, articleSchema } from '@/lib/seo'
import { formatDate, readingTime, stripHtml } from '@/lib/utils'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { SmartImage } from '@/components/MediaImage'
import { PostCard } from '@/components/cards'
import { CTASection } from '@/components/CTASection'
import { Reveal } from '@/components/Reveal'
import { PageLoader, ErrorState } from '@/components/Loading'
import { NotFoundPage } from './NotFoundPage'

export function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data, loading, error, notFound, reload } = useApi(() => api.post(slug as string), [slug])
  const { data: relatedResponse } = useApi(
    () => api.posts({ category: data?.data.category?.slug, exclude: slug, per_page: 4 }),
    [slug, data?.data.category?.slug],
  )

  const post = data?.data

  const articleJsonLd = useMemo(
    () =>
      post
        ? articleSchema({
            title: post.title,
            description: post.excerpt ?? stripHtml(post.body),
            image: post.cover_image,
            url: `/news/${post.slug}`,
            datePublished: post.published_at,
            author: post.author?.name,
          })
        : null,
    [post],
  )

  useSeo({
    title: post?.title ?? 'News Article',
    description: post?.excerpt || stripHtml(post?.body).slice(0, 155),
    image: post?.cover_image,
    imageAlt: post ? `${post.title} — Goshen-Zion Global Ltd` : undefined,
    keywords: post
      ? [...post.tags, post.category?.name || '', 'Nigeria business news', 'Lagos']
          .filter(Boolean)
          .join(', ')
      : undefined,
    type: 'article',
    publishedTime: post?.published_at,
    modifiedTime: post?.published_at,
    author: post?.author?.name,
  })

  if (loading) return <PageLoader fullScreen />
  if (notFound) return <NotFoundPage />
  if (error) return <ErrorState onRetry={reload} />
  if (!post) return <NotFoundPage />

  const related = (relatedResponse?.data ?? []).slice(0, 3)
  const minutes = post.reading_time || readingTime(post.body)

  return (
    <>
      {articleJsonLd && <JsonLd id="article-jsonld" data={articleJsonLd} />}

      <PageHero
        eyebrow={post.category?.name || 'News & Updates'}
        title={post.title}
        crumbs={[{ label: 'News', to: '/news' }, { label: post.title }]}
        size="compact"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] text-white/55">
          <span className="inline-flex items-center gap-2">
            <User className="h-3.5 w-3.5 text-gold-400" />
            {post.author?.name || 'Goshen-Zion Global Ltd'}
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5 text-gold-400" />
            {post.formatted_date || formatDate(post.published_at)}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold-400" />
            {minutes} min read
          </span>
        </div>
      </PageHero>

      <article className="bg-white pb-16 lg:pb-24">
        {post.cover_image && (
          <div className="container-page">
            <Reveal className="-mt-10 sm:-mt-14">
              <SmartImage
                src={post.cover_image}
                alt={post.title}
                eager
                className="aspect-[16/9] rounded-[24px] shadow-[var(--shadow-soft)]"
                fallbackIcon="sparkle"
              />
            </Reveal>
          </div>
        )}

        <div className="container-narrow mt-12">
          {post.excerpt && (
            <p className="border-l-2 border-gold-400 pl-5 font-serif text-[21px] italic leading-relaxed text-navy-800">
              {post.excerpt}
            </p>
          )}

          <RichText html={post.body} className="mt-9" />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-6">
              <Tag className="h-3.5 w-3.5 text-gold-600" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-cream-100 px-3 py-1 text-[10.5px] font-medium text-navy-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Share */}
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-cream-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-[12.5px] font-semibold text-navy-800">
                Share this article
              </p>
              <p className="mt-1 text-[11.5px] text-slate-400">
                Help others stay informed about our business.
              </p>
            </div>
            <ShareButtons title={post.title} />
          </div>

          {/* Author */}
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display text-[15px] font-bold text-gold-300">
              {(post.author?.name || 'GZ')
                .split(' ')
                .map((part) => part[0])
                .slice(0, 2)
                .join('')}
            </span>
            <div>
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                Published by
              </p>
              <p className="mt-1 font-display text-[14px] font-semibold text-navy-800">
                {post.author?.name || 'Goshen-Zion Global Ltd'}
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                {post.author?.job_title || 'Corporate Communications'}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link to="/news" className="link-arrow">
              <ArrowLeft className="h-4 w-4 text-gold-600" />
              Back to all news
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-cream-50 py-16 lg:py-24">
          <div className="container-page">
            <div className="flex items-end justify-between gap-6">
              <div>
                <span className="eyebrow">Continue Reading</span>
                <h2 className="mt-4 text-[26px] sm:text-[32px]">Related updates</h2>
              </div>
              <Link to="/news" className="link-arrow shrink-0">
                All news
                <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
              </Link>
            </div>

            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 80}>
                  <PostCard post={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Stay Informed"
        title="Receive verified company updates."
        text="Subscribe to our newsletter or contact our corporate office for information about our divisions and opportunities."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Explore Our Divisions"
        secondaryTo="/divisions"
      />
    </>
  )
}

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.href : ''

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="btn-outline !px-4 !py-2 text-[11px]">
        {copied ? <Check className="h-3.5 w-3.5 text-gold-600" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-outline !px-4 !py-2 text-[11px]"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-outline !px-4 !py-2 text-[11px]"
      >
        LinkedIn
      </a>
    </div>
  )
}
