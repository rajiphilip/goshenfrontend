import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { api } from '@/lib/api'
import type { SiteResponse } from '@/lib/types'

interface SiteContextValue {
  site: SiteResponse | null
  loading: boolean
  error: string | null
  refresh: () => void
}

const SiteContext = createContext<SiteContextValue | null>(null)

let cachedSite: Promise<SiteResponse> | null = null

function loadSite(force = false): Promise<SiteResponse> {
  if (force || !cachedSite) {
    cachedSite = api.site().catch((error) => {
      cachedSite = null
      throw error
    })
  }

  return cachedSite
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<SiteResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [token, setToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    loadSite(token > 0)
      .then((data) => {
        if (cancelled) return
        setSite(data)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (cancelled) return
        setError(
          cause instanceof Error
            ? cause.message
            : 'We could not load the website content. Please try again.',
        )
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [token])

  const refresh = useCallback(() => setToken((value) => value + 1), [])

  return (
    <SiteContext.Provider value={{ site, loading, error, refresh }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite(): SiteContextValue {
  const context = useContext(SiteContext)

  if (!context) {
    throw new Error('useSite must be used inside a SiteProvider')
  }

  return context
}
