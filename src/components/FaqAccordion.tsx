import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import type { Faq } from '@/lib/types'
import { cn } from '@/lib/utils'
import { RichText } from './RichText'

interface FaqAccordionProps {
  faqs: Faq[]
  className?: string
}

export function FaqAccordion({ faqs, className }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null)

  if (faqs.length === 0) return null

  return (
    <div className={cn('divide-y divide-slate-200/80 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white', className)}>
      {faqs.map((faq) => {
        const isOpen = openId === faq.id

        return (
          <div key={faq.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-5 px-5 py-5 text-left transition hover:bg-cream-50 sm:px-7"
            >
              <span
                className={cn(
                  'font-display text-[14.5px] font-semibold leading-snug transition sm:text-[15.5px]',
                  isOpen ? 'text-navy-800' : 'text-navy-800',
                )}
              >
                {faq.question}
              </span>
              <span
                className={cn(
                  'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition',
                  isOpen
                    ? 'border-gold-400 bg-gold-400 text-navy-950'
                    : 'border-slate-200 text-slate-500',
                )}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>

            <div
              className={cn(
                'grid transition-all duration-500 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 sm:px-7">
                  <RichText html={faq.answer} className="text-[13.5px] leading-[1.8] text-slate-500" />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
