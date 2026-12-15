import type { MediaEntry } from '../types/media'

export type DiscoverySection = 'popular' | 'top' | 'anticipated'

export interface DiscoveryItem {
  section: DiscoverySection
  entry: MediaEntry
}

export const MOCK_DISCOVERY: DiscoveryItem[] = [
  // --- GAMES (temporanei finché non colleghiamo fetchDiscoveryGames) ---
  {
    section: 'popular',
    entry: {
      id: 'igdb-26758',
      type: 'game',
      title: 'Super Mario Odyssey',
      releaseDate: 1509062400000,
      coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1mxf.jpg',
      about: 'Explore incredible places far from the Mushroom Kingdom with Mario and his new ally Cappy.',
      genres: 'Platform, Adventure',
      platform: 'Nintendo Switch',
      developer: 'Nintendo EPD',
      publisher: 'Nintendo',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'top',
    entry: {
      id: 'igdb-732',
      type: 'game',
      title: 'Grand Theft Auto: San Andreas',
      releaseDate: 1098748800000,
      coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2lb9.jpg',
      about: 'Carl Johnson returns to Los Santos in the early 90s to save his family and take control of the streets.',
      genres: 'Shooter, Racing, Adventure',
      platform: 'PC, PlayStation 2, Xbox',
      developer: 'Rockstar North',
      publisher: 'Rockstar Games',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'igdb-52189',
      type: 'game',
      title: 'Grand Theft Auto VI',
      releaseDate: 1793491200000,
      coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7i31.jpg',
      about: 'Grand Theft Auto VI heads to the state of Leonida, home to the neon-soaked streets of Vice City.',
      genres: 'Shooter, Adventure',
      platform: 'PlayStation 5, Xbox Series X|S',
      developer: 'Rockstar Games',
      publisher: 'Rockstar Games',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },

  // --- MOVIES ---
  {
    section: 'popular',
    entry: {
      id: 'omdb-tt15239678',
      type: 'movie',
      title: 'Dune: Part Two',
      releaseDate: 1709251200000,
      coverUrl: 'https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_SX300.jpg',
      about: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
      genres: 'Action, Adventure, Drama',
      director: 'Denis Villeneuve',
      screenwriter: 'Denis Villeneuve, Jon Spaihts',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'top',
    entry: {
      id: 'omdb-tt0062622',
      type: 'movie',
      title: '2001: A Space Odyssey',
      releaseDate: -55123200000,
      coverUrl: 'https://m.media-amazon.com/images/M/MV5BNjU0NDFkMTQtZWY5OS00MmZhLTg3Y2QtZmJhMzMzMWYyYjc2XkEyXkFqcGc@._V1_SX300.jpg',
      about: 'After uncovering a mysterious artifact buried beneath the Lunar surface, a spacecraft is sent to Jupiter to find its origins.',
      genres: 'Adventure, Sci-Fi',
      director: 'Stanley Kubrick',
      screenwriter: 'Stanley Kubrick, Arthur C. Clarke',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'omdb-tt14539740',
      type: 'movie',
      title: 'The Odyssey',
      releaseDate: 1784246400000,
      coverUrl: 'https://placehold.co/400x600/18181b/71717a?text=The+Odyssey',
      about: 'Mythic action epic chronicling Odysseus’s perilous journey home after the Trojan War.',
      genres: 'Action, Adventure, Fantasy',
      director: 'Christopher Nolan',
      screenwriter: 'Christopher Nolan',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },

  // --- MANGA ---
  {
    section: 'popular',
    entry: {
      id: 'jikan-656',
      type: 'manga',
      title: 'Vagabond',
      releaseDate: 904780800000,
      coverUrl: 'https://cdn.myanimelist.net/images/manga/1/259070l.jpg',
      about: 'A fictionalized account of the life of Japanese swordsman Musashi Miyamoto.',
      genres: 'Action, Adventure, Award Winning',
      author: 'Takehiko Inoue',
      writeStatus: 'On Hiatus',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'top',
    entry: {
      id: 'jikan-642',
      type: 'manga',
      title: 'Vinland Saga',
      releaseDate: 1113350400000,
      coverUrl: 'https://cdn.myanimelist.net/images/manga/2/188925l.jpg',
      about: 'Young Thorfinn grows up listening to stories of old sailors that have traveled the ocean and reached the place of legend, Vinland.',
      genres: 'Action, Adventure, Award Winning, Drama',
      author: 'Makoto Yukimura',
      writeStatus: 'Publishing',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'jikan-113138',
      type: 'manga',
      title: 'Chainsaw Man',
      releaseDate: 1543795200000,
      coverUrl: 'https://cdn.myanimelist.net/images/manga/3/216464l.jpg',
      about: 'Denji is robbed of a normal teenage life, left with nothing but his deadbeat father’s overwhelming debt and his chainsaw dog Pochita.',
      genres: 'Action, Award Winning, Supernatural',
      author: 'Tatsuki Fujimoto',
      writeStatus: 'Publishing',
      status: 'backlog',
      score: null,
      updatedAt: '2026-12-01T12:00:00.000Z',
    },
  },
]