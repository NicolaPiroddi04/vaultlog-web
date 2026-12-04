import type { MediaEntry } from '../types/media'

export type DiscoverySection = 'popular' | 'top' | 'anticipated'

export interface DiscoveryItem {
  section: DiscoverySection
  entry: MediaEntry
}

const NOW = '2026-12-04T12:00:00.000Z'
const cover = (t: string) => `https://placehold.co/400x600/18181b/e4e4e7?text=${encodeURIComponent(t)}`

export const MOCK_DISCOVERY: DiscoveryItem[] = [
  // GAME
  {
    section: 'popular',
    entry: {
      id: 'disc-g1',
      externalId: 'igdb-267306',
      type: 'game',
      title: 'Clair Obscur: Expedition 33',
      releaseYear: 2025,
      coverUrl: cover('Expedition 33'),
      bannerUrl: 'https://placehold.co/1280x540/09090b/e4e4e7?text=Expedition+33',
      status: 'backlog',
      score: 94,
      platform: 'PC',
      developer: 'Sandfall Interactive',
      publisher: 'Kepler Interactive',
      updatedAt: NOW,
    },
  },
  {
    section: 'top',
    entry: {
      id: 'disc-g2',
      externalId: 'igdb-26226',
      type: 'game',
      title: 'Outer Wilds',
      releaseYear: 2019,
      coverUrl: cover('Outer Wilds'),
      status: 'backlog',
      score: 98,
      platform: 'PC',
      developer: 'Mobius Digital',
      publisher: 'Annapurna Interactive',
      updatedAt: NOW,
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'disc-g3',
      externalId: 'igdb-194592',
      type: 'game',
      title: 'The Witcher IV',
      releaseYear: 2027,
      coverUrl: cover('The Witcher IV'),
      status: 'backlog',
      score: null,
      platform: 'PC',
      developer: 'CD Projekt Red',
      publisher: 'CD Projekt',
      updatedAt: NOW,
    },
  },

  // MOVIE
  {
    section: 'popular',
    entry: {
      id: 'disc-m1',
      externalId: 'tmdb-693134',
      type: 'movie',
      title: 'Dune: Parte Due',
      releaseYear: 2024,
      coverUrl: cover('Dune 2'),
      status: 'backlog',
      score: 91,
      director: 'Denis Villeneuve',
      screenwriter: 'Denis Villeneuve',
      updatedAt: NOW,
    },
  },
  {
    section: 'top',
    entry: {
      id: 'disc-m2',
      externalId: 'tmdb-62',
      type: 'movie',
      title: '2001: Odissea nello spazio',
      releaseYear: 1968,
      coverUrl: cover('2001'),
      status: 'backlog',
      score: 97,
      director: 'Stanley Kubrick',
      screenwriter: 'Stanley Kubrick',
      updatedAt: NOW,
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'disc-m3',
      externalId: 'tmdb-1368337',
      type: 'movie',
      title: 'The Odyssey',
      releaseYear: 2026,
      coverUrl: cover('The Odyssey'),
      status: 'backlog',
      score: null,
      director: 'Christopher Nolan',
      screenwriter: 'Christopher Nolan',
      updatedAt: NOW,
    },
  },

  // MANGA
  {
    section: 'popular',
    entry: {
      id: 'disc-mg1',
      externalId: 'mal-116778',
      type: 'manga',
      title: 'Chainsaw Man',
      releaseYear: 2018,
      coverUrl: cover('Chainsaw Man'),
      status: 'backlog',
      score: 90,
      author: 'Tatsuki Fujimoto',
      writeStatus: 'In corso',
      updatedAt: NOW,
    },
  },
  {
    section: 'top',
    entry: {
      id: 'disc-mg2',
      externalId: 'mal-2',
      type: 'manga',
      title: 'Berserk',
      releaseYear: 1989,
      coverUrl: cover('Berserk'),
      status: 'backlog',
      score: 99,
      author: 'Kentaro Miura',
      writeStatus: 'In corso',
      updatedAt: NOW,
    },
  },
  {
    section: 'anticipated',
    entry: {
      id: 'disc-mg3',
      externalId: 'mal-151987',
      type: 'manga',
      title: 'The JOJOLands',
      releaseYear: 2023,
      coverUrl: cover('The JOJOLands'),
      status: 'backlog',
      score: null,
      author: 'Hirohiko Araki',
      writeStatus: 'In corso',
      updatedAt: NOW,
    },
  },
]