import type {
  CategoryListResponse,
  Division,
  EnquiryPayload,
  Faq,
  GalleryItem,
  PageResponse,
  Paginated,
  Post,
  Project,
  SiteResponse,
  Slider,
} from './types'

const BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1').replace(/\/+$/, '')

export class ApiError extends Error {
  status: number
  errors: Record<string, string[]>

  constructor(message: string, status: number, errors: Record<string, string[]> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

type Query = Record<string, string | number | boolean | undefined | null>

function buildQuery(params?: Query): string {
  if (!params) return ''

  const search = new URLSearchParams()

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    search.set(key, String(value))
  }

  const query = search.toString()

  return query ? `?${query}` : ''
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    })
  } catch {
    throw new ApiError(
      'We could not reach the server. Please check your connection and try again.',
      0,
    )
  }

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const payload = isJson ? await response.json().catch(() => null) : null

  if (!response.ok) {
    const message =
      (payload && typeof payload.message === 'string' && payload.message) ||
      'Something went wrong. Please try again.'

    throw new ApiError(message, response.status, payload?.errors ?? {})
  }

  return payload as T
}

export const api = {
  baseUrl: BASE_URL,

  site: () => request<SiteResponse>('/site'),

  page: (page: string) => request<PageResponse>(`/pages/${page}`),

  divisions: () => request<{ data: Division[] }>('/divisions'),

  division: (slug: string) => request<{ data: Division }>(`/divisions/${slug}`),

  projects: (params?: Query) => request<Paginated<Project>>(`/projects${buildQuery(params)}`),

  project: (slug: string) => request<{ data: Project }>(`/projects/${slug}`),

  posts: (params?: Query) => request<Paginated<Post>>(`/posts${buildQuery(params)}`),

  post: (slug: string) => request<{ data: Post }>(`/posts/${slug}`),

  postCategories: () => request<CategoryListResponse>('/post-categories'),

  faqs: (params?: Query) => request<{ data: Faq[] }>(`/faqs${buildQuery(params)}`),

  sliders: () => request<{ data: Slider[] }>('/sliders'),

  gallery: (params?: Query) => request<{ data: GalleryItem[] }>(`/gallery${buildQuery(params)}`),

  enquire: (payload: EnquiryPayload) =>
    request<{ message: string; reference: string }>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  subscribe: (email: string, source = 'website footer') =>
    request<{ message: string }>('/subscribers', {
      method: 'POST',
      body: JSON.stringify({ email, source }),
    }),
}
