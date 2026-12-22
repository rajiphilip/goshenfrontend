import { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'

interface NewsletterFormProps {
  tone?: 'light' | 'dark'
  className?: string
}

export function NewsletterForm({ tone = 'light', className }: NewsletterFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const dark = tone === 'dark'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim()) return

    setStatus('loading')

    try {
      const response = await api.subscribe(email.trim())
      setStatus('success')
      setMessage(response.message)
      setEmail('')
    } catch (error) {
      setStatus('error')
      setMessage(
        error instanceof Error ? error.message : 'Unable to subscribe right now. Please try again.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div
        className={cn(
          'flex items-start gap-3 rounded-2xl border px-5 py-4 text-[13.5px]',
          dark
            ? 'border-gold-400/30 bg-gold-400/10 text-white/80'
            : 'border-gold-200 bg-gold-50 text-navy-800',
          className,
        )}
        role="status"
      >
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400 text-navy-950">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        <p>{message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={cn('w-full', className)} noValidate>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (status === 'error') setStatus('idle')
            }}
            placeholder="Your email address"
            className={cn(
              'h-12 w-full rounded-full border px-5 text-[13.5px] transition focus:outline-none focus:ring-4',
              dark
                ? 'border-white/15 bg-white/5 text-white placeholder:text-white/35 focus:border-gold-400/60 focus:ring-gold-400/10'
                : 'border-slate-300 bg-white text-navy-800 placeholder:text-slate-400 focus:border-gold-400 focus:ring-gold-400/15',
            )}
          />
        </label>
        <button
          type="submit"
          disabled={status === 'loading'}
          className={cn('btn-gold h-12 shrink-0 !py-0', dark && 'shadow-none')}
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Subscribe
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </>
          )}
        </button>
      </div>

      {status === 'error' && (
        <p className="mt-2.5 text-[12px] font-medium text-rose-400" role="alert">
          {message}
        </p>
      )}

      <p className={cn('mt-3 text-[11px] leading-relaxed', dark ? 'text-white/35' : 'text-slate-400')}>
        Company updates only. Unsubscribe at any time — see our{' '}
        <a href="/privacy" className="underline underline-offset-2 hover:text-gold-500">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}
