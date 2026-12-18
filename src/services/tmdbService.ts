import type { MovieEntry } from '../types/media'
import type { DiscoverySection } from '../data/mockDiscovery'

const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY

// Mappa ufficiale degli ID generi film di TMDb
const TMDB_MOVIE_GENRES: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
}

interface TmdbMovieRaw {
  id: number
  title: string
  overview?: string
  release_date?: string // es. "2024-02-27"
  poster_path?: string | null
  backdrop_path?: string | null
  genre_ids?: number[]
}

interface TmdbPagedResponse {
  page: number
  total_pages: number
  results: TmdbMovieRaw[]
}

interface TmdbMovieDetailsResponse {
  runtime?: number
  credits?: {
    crew: {
      name: string
      job: string
    }[]
  }
  videos?: {
    results: {
      key: string
      site: string
      type: string
      official?: boolean
    }[]
  } 
}

function mapTmdbToMovieEntry(raw: TmdbMovieRaw): MovieEntry {
  const coverUrl = raw.poster_path
    ? `https://image.tmdb.org/t/p/w500${raw.poster_path}`
    : 'https://placehold.co/400x600/18181b/71717a?text=No+Cover'

  const bannerUrl = raw.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${raw.backdrop_path}`
    : undefined

  const genres =
    raw.genre_ids
      ?.map((id) => TMDB_MOVIE_GENRES[id])
      .filter(Boolean)
      .join(', ') ?? ''

  const releaseDate = raw.release_date ? Date.parse(raw.release_date) : undefined

  return {
    id: `tmdb-${raw.id}`,
    type: 'movie',
    title: raw.title,
    releaseDate: Number.isNaN(releaseDate) ? undefined : releaseDate,
    coverUrl,
    bannerUrl,
    about: raw.overview ?? '',
    genres,
    status: 'backlog',
    score: null,
    updatedAt: new Date().toISOString(),
  }
}

// Recupera regista e sceneggiatore per un singolo film (usato in MediaDetailPage)
// Recupera regista, sceneggiatore e trailer YouTube in una sola chiamata
export async function fetchMovieDetails(
  tmdbId: string | number
): Promise<{ director?: string; screenwriter?: string; videos?: string; duration?: number }> {
  const cleanId = String(tmdbId).replace(/^tmdb-/, '')
  const url = new URL(`${TMDB_BASE_URL}/movie/${cleanId}`)
  url.searchParams.set('api_key', TMDB_API_KEY)
  url.searchParams.set('language', 'en-US')
  url.searchParams.set('append_to_response', 'credits,videos')

  const res = await fetch(url.toString())
  if (!res.ok) return {}

  const data = (await res.json()) as TmdbMovieDetailsResponse

  const directors =
    data.credits?.crew
      .filter((person) => person.job === 'Director')
      .map((person) => person.name) ?? []

  const writers =
    data.credits?.crew
      .filter((person) => person.job === 'Screenplay' || person.job === 'Writer')
      .map((person) => person.name) ?? []

  const uniqueWriters = Array.from(new Set(writers))

  const videoResults = data.videos?.results ?? []
  const trailer =
    videoResults.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official
    ) ?? videoResults.find((v) => v.site === 'YouTube' && v.type === 'Trailer')

  return {
    duration: data.runtime && data.runtime > 0 ? data.runtime : undefined,
    director: directors.length > 0 ? directors.join(', ') : undefined,
    screenwriter: uniqueWriters.length > 0 ? uniqueWriters.join(', ') : undefined,
    videos: trailer ? `https://www.youtube.com/embed/${trailer.key}` : undefined,
  }
}


async function fetchTmdb(endpoint: string, params: Record<string, string | number> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', TMDB_API_KEY)
  url.searchParams.set('language', 'en-US')

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value))
  }

  const res = await fetch(url.toString())
  if (!res.ok) {
    throw new Error(`TMDb error: ${res.status}`)
  }

  const data = (await res.json()) as TmdbPagedResponse
  return {
    items: data.results.map(mapTmdbToMovieEntry),
    hasMore: data.page < data.total_pages,
  }
}

// Ricerca testuale paginata (page parte da 1)
export async function searchMovies(searchTerm: string, page = 1) {
  return fetchTmdb('/search/movie', {
    query: searchTerm,
    page,
    include_adult: 'false',
  })
}

// Vetrine Explore (Popular, Top Rated, Anticipated/Upcoming)
export async function fetchDiscoveryMovies(section: DiscoverySection, page = 1) {
  const endpointBySection: Record<DiscoverySection, string> = {
    popular: '/movie/popular',
    top: '/movie/top_rated',
    anticipated: '/movie/upcoming',
  }

  return fetchTmdb(endpointBySection[section], { page })
}

