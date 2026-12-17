import type { GameEntry } from '../types/media'
import type { DiscoverySection } from '../data/mockDiscovery'


// dati come arrivano da igdb
interface IgdbGameRaw {
  id: number
  name: string
  summary?: string
  first_release_date?: number
  cover?: { image_id: string }
  screenshots?: { image_id: string }[]
  genres?: { name: string }[]
  platforms?: { name: string }[]
  videos?: { video_id: string; name?: string }[]
  involved_companies?: {
    developer: boolean
    publisher: boolean
    company: { name: string }
  }[]
}


//campi richiesti
const GAME_FIELDS = `
  fields name, summary, first_release_date,
  cover.image_id, screenshots.image_id, genres.name, platforms.name,
  involved_companies.developer, involved_companies.publisher, involved_companies.company.name, videos.video_id, videos.name;
`


//mappatura da igdb a media.ts
function mapIgdbToGameEntry(raw: IgdbGameRaw): GameEntry {
  const developer = raw.involved_companies?.find((c) => c.developer)?.company.name
  const publisher = raw.involved_companies?.find((c) => c.publisher)?.company.name

  const platform = raw.platforms?.map((p) => p.name).join(', ')
  const genres = raw.genres?.map((g) => g.name).join(', ') ?? ''

  const trailerId = raw.videos?.[0]?.video_id
  const trailerUrl = trailerId ? `https://www.youtube.com/embed/${trailerId}` : undefined

  const coverUrl = raw.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${raw.cover.image_id}.jpg`
    : 'https://placehold.co/400x600/18181b/71717a?text=No+Cover'

  const bannerUrl = raw.screenshots?.[0]?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_screenshot_big/${raw.screenshots[0].image_id}.jpg`
    : undefined

  return {
    id: `igdb-${raw.id}`,
    type: 'game',
    title: raw.name,
    releaseDate: raw.first_release_date ? raw.first_release_date * 1000 : undefined,
    coverUrl,
    bannerUrl,
    about: raw.summary ?? '',
    genres,
    platform,
    developer,
    publisher,
    videos: trailerUrl,
    status: 'backlog',
    score: null,
    updatedAt: new Date().toISOString(),
  }
}


// query al proxy Vite
async function queryIgdb(apicalypseQuery: string): Promise<GameEntry[]> {
  const res = await fetch('/api/igdb/games', {
    method: 'POST',
    body: apicalypseQuery,
  })

  if (!res.ok) {
    throw new Error(`IGDB error: ${res.status}`)
  }

  const rawList = (await res.json()) as IgdbGameRaw[]
  return rawList.map(mapIgdbToGameEntry)
}


//ricerca testuale
export async function searchGames(searchTerm: string, limit = 20, offset = 0): Promise<GameEntry[]> {
  const safeTerm = searchTerm.replace(/"/g, '')
  const query = `
    ${GAME_FIELDS}
    search "${safeTerm}";
    where version_parent = null;
    limit ${limit};
    offset ${offset};
  `
  return queryIgdb(query)
}


//Sezioni explore
export async function fetchDiscoveryGames( section: DiscoverySection, limit = 6, offset = 0 ): Promise<GameEntry[]> {
  const nowUnix = Math.floor(Date.now() / 1000)

  let filterAndSort = ''
  if (section === 'popular') {
    filterAndSort = `where total_rating_count > 50 & first_release_date > ${nowUnix - 60 * 60 * 24 * 365 * 2}; sort total_rating_count desc;`
  } else if (section === 'top') {
    filterAndSort = `where total_rating != null & total_rating_count > 200; sort total_rating desc;`
  } else {
    filterAndSort = `where first_release_date > ${nowUnix} & hypes > 10; sort hypes desc;`
  }

  const query = `
    ${GAME_FIELDS}
    ${filterAndSort}
    limit ${limit};
    offset ${offset};
  `
  return queryIgdb(query)
}