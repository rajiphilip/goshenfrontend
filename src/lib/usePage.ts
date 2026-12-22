import { useMemo } from 'react'
import { api } from './api'
import type { PageSection } from './types'
import { useApi } from './useApi'

/** Fetches a CMS page and exposes its sections keyed by section key. */
export function usePageData(page: string) {
  const { data, error, loading, reload } = useApi(() => api.page(page), [page])

  const sections = useMemo(() => {
    const map: Record<string, PageSection> = {}

    for (const section of data?.sections ?? []) {
      map[section.key] = section
    }

    return map
  }, [data])

  return { page: data, sections, loading, error, reload }
}
