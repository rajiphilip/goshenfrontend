import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError } from './api'

interface AsyncState<T> {
  data: T | null
  error: string | null
  loading: boolean
  notFound: boolean
}

/**
 * Small data-fetching helper for the public API.
 * `deps` is serialised so callers can pass inline arrays safely.
 */
export function useApi<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    loading: true,
    notFound: false,
  })

  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const depsKey = JSON.stringify(deps)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    setState((previous) => ({ ...previous, loading: true, error: null, notFound: false }))

    fetcherRef
      .current()
      .then((data) => {
        if (cancelled) return
        setState({ data, error: null, loading: false, notFound: false })
      })
      .catch((error: unknown) => {
        if (cancelled) return

        const status = error instanceof ApiError ? error.status : 0
        const message =
          error instanceof Error ? error.message : 'Unable to load this content right now.'

        setState({
          data: null,
          error: message,
          loading: false,
          notFound: status === 404,
        })
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depsKey, reloadToken])

  const reload = useCallback(() => setReloadToken((token) => token + 1), [])

  return { ...state, reload }
}
