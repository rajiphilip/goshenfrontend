export interface Brand {
  name: string
  tagline: string | null
  short_description: string | null
  logo: string | null
  logo_mark: string | null
  office_hours: string | null
  registration_number: string | null
  copyright: string | null
  operational_note: string | null
}

export interface ContactDetails {
  email: string | null
  email_alt: string | null
  phone: string | null
  phone_alt: string | null
  whatsapp: string | null
  whatsapp_url: string | null
  address: string | null
  city: string | null
  country: string | null
  map_embed: string | null
  intro: string | null
}

export interface SocialLink {
  key: string
  label: string
  icon: string
  url: string
}

export interface SiteSeo {
  title: string | null
  description: string | null
  keywords: string | null
  og_image: string | null
}

export interface LegalContent {
  privacy_policy: string | null
  terms_conditions: string | null
  cookie_policy: string | null
  legal_note: string | null
}

export interface EnquiryCategoryOption {
  value: string
  label: string
  short_label: string
}

export interface Division {
  id: number
  name: string
  slug: string
  status: 'established' | 'planned'
  status_label: string
  status_short: string
  is_established: boolean
  tagline: string | null
  summary: string | null
  description: string | null
  services: string[]
  objectives: string[]
  features: string[]
  customers: string[]
  cta_title: string | null
  cta_text: string | null
  icon: string | null
  cover_image: string | null
  gallery: string[]
  meta_title: string | null
  meta_description: string | null
  projects_count?: number
  projects?: Project[]
  equipment?: Equipment[]
  faqs?: Faq[]
}

export interface Equipment {
  id: number
  name: string
  quantity: string | null
  spec: string | null
  description: string | null
  image: string | null
}

export interface Project {
  id: number
  title: string
  slug: string
  category: string | null
  category_label: string | null
  client: string | null
  location: string | null
  event_date: string | null
  description: string | null
  cover_image: string | null
  gallery: string[]
  video_url: string | null
  status: 'completed' | 'proposed' | string
  status_label: string
  is_featured: boolean
  published_at: string | null
  division: Pick<Division, 'id' | 'name' | 'slug' | 'icon'> | null
}

export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string | null
  body?: string | null
  cover_image: string | null
  tags: string[]
  status: string
  is_featured: boolean
  published_at: string | null
  formatted_date: string | null
  views: number
  reading_time: number | string | null
  category: Pick<PostCategory, 'id' | 'name' | 'slug'> | null
  author: {
    name: string
    job_title: string | null
    avatar: string | null
  } | null
}

export interface PostCategory {
  id: number
  name: string
  slug: string
  posts_count?: number
}

export interface SectionItem {
  title: string | null
  subtitle: string | null
  description: string | null
  icon: string | null
  value: string | null
  image: string | null
}

export interface Slider {
  id: number
  eyebrow: string | null
  title: string
  subtitle: string | null
  description: string | null
  image: string | null
  image_alt: string | null
  cta_label: string | null
  cta_url: string | null
  secondary_cta_label: string | null
  secondary_cta_url: string | null
  sort_order: number
}

export interface GalleryItem {
  id: number
  title: string
  description: string | null
  category: string | null
  type: 'image' | 'video' | string
  url: string | null
  poster: string | null
  alt_text: string | null
  sort_order: number
}

export interface PageSection {
  key: string
  label: string | null
  layout: 'text' | 'items' | string
  eyebrow: string | null
  heading: string | null
  subheading: string | null
  body: string | null
  image: string | null
  items: SectionItem[]
}

export interface PageResponse {
  page: string
  label: string
  sections: PageSection[]
}

export interface SiteResponse {
  brand: Brand
  contact: ContactDetails
  social: SocialLink[]
  seo: SiteSeo
  legal: LegalContent
  enquiry_categories: EnquiryCategoryOption[]
  divisions: Division[]
}

export interface Faq {
  id: number
  question: string
  answer: string
  division_id: number | null
}

export interface PaginationLink {
  url: string | null
  label: string
  active: boolean
}

export interface Paginated<T> {
  data: T[]
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
  meta: {
    current_page: number
    from: number | null
    last_page: number
    links: PaginationLink[]
    path: string
    per_page: number
    to: number | null
    total: number
  }
}

export interface EnquiryPayload {
  name: string
  organisation?: string
  email: string
  phone?: string
  category: string
  subject?: string
  message: string
  consent: boolean
  website?: string
  source?: string
}

export interface CategoryListResponse {
  data: PostCategory[]
}
