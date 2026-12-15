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
  platform?: string
  publisher?: string
  developer?: string
}

export interface MovieEntry extends BaseMediaEntry {
  type: 'movie'
  director?: string
  screenwriter?: string
}

export interface MangaEntry extends BaseMediaEntry {
  type: 'manga'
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

// Restituisce le classi Tailwind e il colore esadecimale da Rosso (0) a Verde (100), Bianco se non rankato
//MOMENTANEO DA RIMUOVERE
export function getScoreStyle(score: number | null): {
  badge: string
  ringColor: string
  label: string
} {
  if (score === null) {
    return {
      badge: 'bg-white/15 text-white border-white/40',
      ringColor: '#ffffff', 
      label: 'N/R',
    }
  }
  if (score >= 85) {
    return {
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50',
      ringColor: '#10b981', 
      label: String(score),
    }
  }
  if (score >= 70) {
    return {
      badge: 'bg-lime-500/20 text-lime-300 border-lime-500/50',
      ringColor: '#84cc16', 
      label: String(score),
    }
  }
  if (score >= 55) {
    return {
      badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
      ringColor: '#eab308', 
      label: String(score),
    }
  }
  if (score >= 40) {
    return {
      badge: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
      ringColor: '#f97316', 
      label: String(score),
    }
  }
  return {
    badge: 'bg-red-500/20 text-red-300 border-red-500/50',
    ringColor: '#ef4444', 
    label: String(score),
  }
}