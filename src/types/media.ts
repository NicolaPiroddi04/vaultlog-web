export type MediaType = 'game' | 'movie' | 'manga'

export type MediaStatus = 'completed' | 'in_progress' | 'backlog' | 'dropped' | 'paused' 

interface BaseMediaEntry {
  id: string
  title: string
  releaseDate?: number
  coverUrl: string
  bannerUrl?: string
  about: string
  genres: string
  status: MediaStatus
  score: number | null 
  updatedAt: string
}

export interface GameEntry extends BaseMediaEntry {
  type: 'game'
  videos?: string
  platform?: string
  publisher?: string
  developer?: string
}

export interface MovieEntry extends BaseMediaEntry {
  type: 'movie'
  videos?: string
  duration?: number
  director?: string
  screenwriter?: string
}

export interface MangaEntry extends BaseMediaEntry {
  type: 'manga'
  chapters?: number
  author?: string
  writeStatus?: string
}

export type MediaEntry = GameEntry | MovieEntry | MangaEntry

export const MEDIA_STATUS_LABELS: Record<MediaStatus, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  backlog: 'Backlog',
  dropped: 'Dropped',
  paused: 'Paused',
}
