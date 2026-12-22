import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Send } from 'lucide-react'
import { api, ApiError } from '@/lib/api'
import type { EnquiryCategoryOption } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ContactFormProps {
  categories: EnquiryCategoryOption[]
  className?: string
}

interface FormValues {
  name: string
  organisation: string
  email: string
  phone: string
  category: string
  subject: string
  message: string
  consent: boolean
  website: string
}

const FIELD_CLASS =
  'h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-[13.5px] text-navy-800 shadow-sm transition placeholder:text-slate-400 focus:border-gold-400 focus:outline-none focus:ring-4 focus:ring-gold-400/15'

const LABEL_CLASS =
  'mb-2 block font-display text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy-800'

export function ContactForm({ categories, className }: ContactFormProps) {
  const [searchParams] = useSearchParams()
  const presetCategory = searchParams.get('category') ?? ''
  const validPreset = categories.some((category) => category.value === presetCategory)
    ? presetCategory
    : ''

  const [values, setValues] = useState<FormValues>({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    category: validPreset,
    subject: '',
    message: '',
    consent: false,
    website: '',
  })

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [reference, setReference] = useState('')
  const [errors, setErrors] = useState<Record<string, string[]>>({})

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function fieldError(key: string): string | undefined {
    return errors[key]?.[0]
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')
    setErrors({})

    try {
      const response = await api.enquire({
        name: values.name.trim(),
        organisation: values.organisation.trim() || undefined,
        email: values.email.trim(),
        phone: values.phone.trim() || undefined,
        category: values.category,
        subject: values.subject.trim() || undefined,
        message: values.message.trim(),
        consent: values.consent,
        website: values.website || undefined,
        source: 'website contact form',
      })

      setReference(response.reference)
      setFeedback(response.message)
      setStatus('success')
    } catch (error) {
      setStatus('error')

      if (error instanceof ApiError) {
        setErrors(error.errors)
        setFeedback(error.message)
      } else {
        setFeedback(
          error instanceof Error
            ? error.message
            : 'Your enquiry could not be sent. Please try again or email us directly.',
        )
      }
    }
  }

  if (status === 'success') {
    return (
      <div
        className={cn(
          'rounded-[24px] border border-gold-200 bg-gradient-to-br from-cream-50 to-white p-8 text-center shadow-[var(--shadow-card)] sm:p-12',
          className,
        )}
        role="status"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-400/15 text-gold-600">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} />
        </span>
        <h3 className="mt-6 text-2xl">Thank you — your enquiry is with us.</h3>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-slate-500">
          {feedback || 'Our team will respond within one business day.'}
        </p>

        {reference && (
          <div className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Reference
            </span>
            <span className="font-display text-[13px] font-bold tracking-wide text-navy-800">
              {reference}
            </span>
          </div>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setValues({
                name: '',
                organisation: '',
                email: '',
                phone: '',
                category: '',
                subject: '',
                message: '',
                consent: false,
                website: '',
              })
              setStatus('idle')
              setFeedback('')
              setReference('')
            }}
          >
            Send another enquiry
          </button>
          <Link to="/divisions" className="btn-navy">
            Explore our divisions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8',
        className,
      )}
      noValidate
    >
      {status === 'error' && feedback && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={LABEL_CLASS}>
            Full name <span className="text-gold-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder="Your full name"
            className={cn(FIELD_CLASS, fieldError('name') && 'border-rose-300')}
          />
          {fieldError('name') && <p className="mt-1.5 text-[11.5px] text-rose-600">{fieldError('name')}</p>}
        </div>

        <div>
          <label htmlFor="organisation" className={LABEL_CLASS}>
            Organisation
          </label>
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            value={values.organisation}
            onChange={(event) => update('organisation', event.target.value)}
            placeholder="Company, church or organisation"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="email" className={LABEL_CLASS}>
            Email address <span className="text-gold-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder="you@example.com"
            className={cn(FIELD_CLASS, fieldError('email') && 'border-rose-300')}
          />
          {fieldError('email') && (
            <p className="mt-1.5 text-[11.5px] text-rose-600">{fieldError('email')}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={LABEL_CLASS}>
            Telephone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            placeholder="+234 ..."
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="category" className={LABEL_CLASS}>
            Enquiry category <span className="text-gold-600">*</span>
          </label>
          <select
            id="category"
            name="category"
            required
            value={values.category}
            onChange={(event) => update('category', event.target.value)}
            className={cn(
              FIELD_CLASS,
              'appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22%3E%3Cpath d=%22m4 6 4 4 4-4%22/%3E%3C/svg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10',
              !values.category && 'text-slate-400',
              fieldError('category') && 'border-rose-300',
            )}
          >
            <option value="" disabled>
              Select an enquiry category
            </option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
          {fieldError('category') && (
            <p className="mt-1.5 text-[11.5px] text-rose-600">{fieldError('category')}</p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className={LABEL_CLASS}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            value={values.subject}
            onChange={(event) => update('subject', event.target.value)}
            placeholder="How can we help?"
            className={FIELD_CLASS}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={LABEL_CLASS}>
            Your message <span className="text-gold-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            placeholder="Tell us about your event, project or partnership interest. Include dates, venue, audience size or any other useful details."
            className={cn(
              'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[13.5px] leading-relaxed text-navy-800 shadow-sm transition placeholder:text-slate-400 focus:border-gold-400 focus:outline-none focus:ring-4 focus:ring-gold-400/15',
              fieldError('message') && 'border-rose-300',
            )}
          />
          {fieldError('message') && (
            <p className="mt-1.5 text-[11.5px] text-rose-600">{fieldError('message')}</p>
          )}
        </div>
      </div>

      {/* Honeypot — hidden from people and assistive technology */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update('consent', event.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-gold-500 focus:ring-gold-400/30"
        />
        <label htmlFor="consent" className="text-[12.5px] leading-relaxed text-slate-500">
          I consent to Goshen-Zion Global Ltd contacting me about this enquiry. Please see our{' '}
          <Link to="/privacy" className="font-medium text-navy-800 underline decoration-gold-400 underline-offset-2">
            Privacy Policy
          </Link>
          . <span className="text-gold-600">*</span>
        </label>
      </div>
      {fieldError('consent') && (
        <p className="mt-1.5 text-[11.5px] text-rose-600">{fieldError('consent')}</p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-slate-400">
          We respond within one business day. Your details are kept confidential.
        </p>
        <button type="submit" disabled={status === 'submitting'} className="btn-gold shrink-0">
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Enquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
