import { supabase } from './supabase'
import type { GameEntry, MangaEntry, MediaEntry, MediaStatus, MediaType, MovieEntry } from '../types/media'

interface MediaRow {
  id: string
  user_id: string
  type: MediaType
  title: string
  release_date: number | null
  cover_url: string
  banner_url: string | null
  about: string
  genres: string
  status: MediaStatus
  score: number | null
  updated_at: string
  videos: string | null
  platform: string | null
  publisher: string | null
  developer: string | null
  duration: number | null
  director: string | null
  screenwriter: string | null
  chapters: number | null
  author: string | null
  write_status: string | null
}

function rowToEntry(row: MediaRow): MediaEntry {
  const base = {
    id: row.id,
    title: row.title,
    releaseDate: row.release_date ?? undefined,
    coverUrl: row.cover_url,
    bannerUrl: row.banner_url ?? undefined,
    about: row.about,
    genres: row.genres,
    status: row.status,
    score: row.score,
    updatedAt: row.updated_at,
  }

  if (row.type === 'game') {
    return {
      ...base,
      type: 'game',
      videos: row.videos ?? undefined,
      platform: row.platform ?? undefined,
      publisher: row.publisher ?? undefined,
      developer: row.developer ?? undefined,
    } satisfies GameEntry
  }

  if (row.type === 'movie') {
    return {
      ...base,
      type: 'movie',
      videos: row.videos ?? undefined,
      duration: row.duration ?? undefined,
      director: row.director ?? undefined,
      screenwriter: row.screenwriter ?? undefined,
    } satisfies MovieEntry
  }

  return {
    ...base,
    type: 'manga',
    chapters: row.chapters ?? undefined,
    author: row.author ?? undefined,
    writeStatus: row.write_status ?? undefined,
  } satisfies MangaEntry
}

function entryToRow(entry: MediaEntry, userId: string): MediaRow {
  const common: MediaRow = {
    id: entry.id,
    user_id: userId,
    type: entry.type,
    title: entry.title,
    release_date: entry.releaseDate ?? null,
    cover_url: entry.coverUrl,
    banner_url: entry.bannerUrl ?? null,
    about: entry.about ?? '',
    genres: entry.genres ?? '',
    status: entry.status,
    score: entry.score,
    updated_at: entry.updatedAt || new Date().toISOString(),
    videos: null,
    platform: null,
    publisher: null,
    developer: null,
    duration: null,
    director: null,
    screenwriter: null,
    chapters: null,
    author: null,
    write_status: null,
  }

  if (entry.type === 'game') {
    return {
      ...common,
      videos: entry.videos ?? null,
      platform: entry.platform ?? null,
      publisher: entry.publisher ?? null,
      developer: entry.developer ?? null,
    }
  }

  if (entry.type === 'movie') {
    return {
      ...common,
      videos: entry.videos ?? null,
      duration: entry.duration ?? null,
      director: entry.director ?? null,
      screenwriter: entry.screenwriter ?? null,
    }
  }

  return {
    ...common,
    chapters: entry.chapters ?? null,
    author: entry.author ?? null,
    write_status: entry.writeStatus ?? null,
  }
}

export async function fetchMediaEntries(userId: string): Promise<MediaEntry[]> {
  const { data, error } = await supabase
    .from('media_entries')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })

  if (error) throw error
  return (data as MediaRow[]).map(rowToEntry)
}

export async function upsertMediaEntry(entry: MediaEntry, userId: string): Promise<MediaEntry> {
  const row = entryToRow(
    { ...entry, updatedAt: entry.updatedAt || new Date().toISOString() },
    userId
  )

  const { data, error } = await supabase
    .from('media_entries')
    .upsert(row, { onConflict: 'user_id,id' })
    .select()
    .single()

  if (error) throw error
  return rowToEntry(data as MediaRow)
}

export async function deleteMediaEntry(id: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('media_entries')
    .delete()
    .eq('user_id', userId)
    .eq('id', id)

  if (error) throw error
}

export async function importLocalMediaToSupabase(
  entries: MediaEntry[],
  userId: string
): Promise<void> {
  if (entries.length === 0) return

  const rows = entries.map((entry) => entryToRow(entry, userId))
  const { error } = await supabase
    .from('media_entries')
    .upsert(rows, { onConflict: 'user_id,id' })

  if (error) throw error
}
