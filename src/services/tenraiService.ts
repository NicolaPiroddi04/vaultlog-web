import type { MangaEntry } from '../types/media'
import type { DiscoverySection } from '../data/mockDiscovery'

const TENRAI_BASE_URL = 'https://api.tenrai.org/v1'

interface TenraiMangaRaw {
  mal_id: number
  title: string
  title_english?: string | null
  type?: string | null
  status?: string
  synopsis?: string | null
  chapters?: number
  published?: {
    from?: string | null
  }
  images?: {
    jpg?: {
      image_url?: string
      large_image_url?: string
    }
    webp?: {
      image_url?: string
      large_image_url?: string
    }
  }
  authors?: {
    name: string
    role?: string | null
  }[]
  genres?: {
    name: string
  }[]
}

interface TenraiPagedResponse {
  pagination: {
    last_visible_page: number
    has_next_page: boolean
    current_page: number
  }
  data: TenraiMangaRaw[]
}

function mapTenraiToMangaEntry(raw: TenraiMangaRaw): MangaEntry {
  const title = raw.title_english || raw.title

  const coverUrl =
    raw.images?.webp?.large_image_url ||
    raw.images?.jpg?.large_image_url ||
    raw.images?.jpg?.image_url ||
    'https://placehold.co/400x600/18181b/71717a?text=No+Cover'

  const releaseDate = raw.published?.from ? Date.parse(raw.published.from) : undefined

  // Formatta i nomi da "Urasawa, Naoki" a "Naoki Urasawa" se necessario
  const authors =
    raw.authors?.map((a) => {
      const parts = a.name.split(', ')
      return parts.length === 2 ? `${parts[1]} ${parts[0]}` : a.name
    }) ?? []

  const uniqueAuthors = Array.from(new Set(authors))

  return {
    id: `mal-${raw.mal_id}`,
    type: 'manga',
    title,
    releaseDate: Number.isNaN(releaseDate) ? undefined : releaseDate,
    coverUrl,
    chapters: raw.chapters ?? undefined,
    about: raw.synopsis ?? '',
    genres: raw.genres?.map((g) => g.name).join(', ') ?? '',
    author: uniqueAuthors.length > 0 ? uniqueAuthors.join(', ') : undefined,
    writeStatus: raw.status,
    status: 'backlog',
    score: null,
    updatedAt: new Date().toISOString(),
  }
}

async function fetchTenraiManga(params: Record<string, string | number>) {
  const url = new URL(`${TENRAI_BASE_URL}/manga`)
  url.searchParams.set('type', 'manga') // Solo manga (esclude light novel, manhwa, manhua)
  url.searchParams.set('sfw', 'true')

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value))
  }

  const res = await fetch(url.toString())
  if (!res.ok) {
    throw new Error(`Tenrai API error: ${res.status}`)
  }

  const json = (await res.json()) as TenraiPagedResponse
  return {
    items: json.data.map(mapTenraiToMangaEntry),
    hasMore: json.pagination.has_next_page,
  }
}

// Ricerca testuale paginata (page parte da 1)
export async function searchManga(searchTerm: string, page = 1, limit = 24) {
  return fetchTenraiManga({
    q: searchTerm,
    page,
    limit,
  })
}

// Singola sezione discovery (usata da ExploreSectionPage)
export async function fetchDiscoveryManga(
  section: DiscoverySection,
  page = 1,
  limit = 24
) {
  if (section === 'popular') {
    return fetchTenraiManga({
      status: 'publishing',
      order_by: 'members',
      sort: 'desc',
      page,
      limit,
    })
  }

  if (section === 'top') {
    return fetchTenraiManga({
      order_by: 'score',
      sort: 'desc',
      min_scored_by: 5000,
      page,
      limit,
    })
  }

  // anticipated: manga non ancora pubblicati ordinati per membri
  return fetchTenraiManga({
    status: 'upcoming',
    order_by: 'members',
    sort: 'desc',
    page,
    limit,
  })
}

// Carica tutte e 3 le vetrine Explore per SearchPage
export async function fetchAllDiscoveryManga(limit = 6) {
  const [popularRes, topRes, anticipatedRes] = await Promise.all([
    fetchDiscoveryManga('popular', 1, limit),
    fetchDiscoveryManga('top', 1, limit),
    fetchDiscoveryManga('anticipated', 1, limit),
  ])

  return {
    popular: popularRes.items,
    top: topRes.items,
    anticipated: anticipatedRes.items,
  }
}