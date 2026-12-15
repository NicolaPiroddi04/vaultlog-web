import type { MediaEntry } from '../types/media'

export const INITIAL_MOCK_MEDIA: MediaEntry[] = [
  {
    id: 'igdb-119133',
    type: 'game',
    title: 'Elden Ring',
    releaseDate: 1645747200000, // Feb 25, 2022
    coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg',
    bannerUrl: 'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc8d2i.jpg',
    about:
      'An action RPG set in the Lands Between, crafted by Hidetaka Miyazaki and George R. R. Martin.',
    genres: 'Role-playing (RPG), Adventure',
    platform: 'PC, PlayStation 5, Xbox Series X|S',
    developer: 'FromSoftware',
    publisher: 'Bandai Namco Entertainment',
    status: 'completed',
    score: 96,
    updatedAt: '2026-10-15T18:30:00.000Z',
  },
  {
    id: 'igdb-1942',
    type: 'game',
    title: 'The Witcher 3: Wild Hunt',
    releaseDate: 1431993600000, // May 19, 2015
    coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg',
    bannerUrl: 'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc6f0p.jpg',
    about:
      'Play as Geralt of Rivia, a monster slayer searching for his adopted daughter in a war-torn fantasy world.',
    genres: 'Role-playing (RPG), Adventure',
    platform: 'PC, PlayStation 5, Xbox Series X|S, Nintendo Switch',
    developer: 'CD Projekt RED',
    publisher: 'CD Projekt',
    status: 'completed',
    score: 94,
    updatedAt: '2026-09-20T14:10:00.000Z',
  },
  {
    id: 'igdb-119171',
    type: 'game',
    title: "Baldur's Gate 3",
    releaseDate: 1691020800000, // Aug 3, 2023
    coverUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co670h.jpg',
    bannerUrl: 'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc9b1k.jpg',
    about:
      'Gather your party and return to the Forgotten Realms in a tale of fellowship, betrayal, and survival.',
    genres: 'Role-playing (RPG), Strategy, Turn-based strategy (TBS)',
    platform: 'PC, PlayStation 5, Xbox Series X|S',
    developer: 'Larian Studios',
    publisher: 'Larian Studios',
    status: 'in_progress',
    score: 95,
    updatedAt: '2026-11-02T21:00:00.000Z',
  },
  {
    id: 'omdb-tt0816692',
    type: 'movie',
    title: 'Interstellar',
    releaseDate: 1415318400000, // Nov 7, 2014
    coverUrl: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_SX300.jpg',
    about:
      'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft to find a new planet for humans.',
    genres: 'Adventure, Drama, Sci-Fi',
    director: 'Christopher Nolan',
    screenwriter: 'Jonathan Nolan, Christopher Nolan',
    status: 'completed',
    score: 92,
    updatedAt: '2026-08-12T22:15:00.000Z',
  },
  {
    id: 'jikan-2',
    type: 'manga',
    title: 'Berserk',
    releaseDate: 620006400000, // Aug 25, 1989
    coverUrl: 'https://cdn.myanimelist.net/images/manga/1/157897l.jpg',
    about:
      'Guts, a former mercenary now known as the Black Swordsman, is out for revenge in a brutal dark fantasy world.',
    genres: 'Action, Adventure, Award Winning, Drama, Fantasy, Horror',
    author: 'Kentaro Miura',
    writeStatus: 'Publishing',
    status: 'in_progress',
    score: 98,
    updatedAt: '2026-11-10T17:45:00.000Z',
  },
]