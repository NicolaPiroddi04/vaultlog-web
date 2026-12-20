import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { LibraryPage } from './pages/LibraryPage'
import { SearchPage } from './pages/SearchPage'
import { MediaDetailPage } from './pages/MediaDetailPage'
import { LibrarySectionPage } from './pages/LibrarySectionPage'
import { ExploreSectionPage } from './pages/ExploreSectionPage'
import { useEffect, useState } from 'react'
import type { MediaEntry } from './types/media'
import { INITIAL_MOCK_MEDIA } from './data/mockMedia'
import BottomDock from './components/BottomDock'
import { Toast } from './components/Toast'
import type { User } from '@supabase/supabase-js'
import { supabase } from './services/supabase'
import { fetchMediaEntries, upsertMediaEntry, deleteMediaEntry, importLocalMediaToSupabase } from './services/mediaStorageService'
import { AccountPage } from './pages/AccountPage'


function RootRedirect() {
  const lastSection = localStorage.getItem('vaultlog_last_section') || '/games'
  return <Navigate to={lastSection} replace />
}

const LOCAL_STORAGE_KEY = 'vaultlog_media_v7'

function readLocalMedia(): MediaEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as MediaEntry[]) : []
  } catch {
    return []
  }
}

function App() {

  const [user, setUser] = useState<User | null>(null)
  const [mediaList, setMediaList] = useState<MediaEntry[]>(() => readLocalMedia())
  const [localCount, setLocalCount] = useState<number>(() => readLocalMedia().length)

  // Ascolta login / logout
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Carica da Supabase se loggato, altrimenti da localStorage
  useEffect(() => {
    if (!user) {
      const local = readLocalMedia()
      setMediaList(local)
      setLocalCount(local.length)
      return
    }

    let ignore = false
    fetchMediaEntries(user.id)
      .then((entries) => {
        if (!ignore) setMediaList(entries)
      })
      .catch((err) => console.error('Errore caricamento da Supabase:', err))

    return () => {
      ignore = true
    }
  }, [user])

  // Salva in localStorage solo quando NON sei loggato
  useEffect(() => {
    if (!user) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mediaList))
      setLocalCount(mediaList.length)
    }
  }, [mediaList, user])

  async function handleAddMedia(newEntry: MediaEntry) {
    const entryWithDate = { ...newEntry, updatedAt: new Date().toISOString() }
    setMediaList((prev) => [entryWithDate, ...prev.filter((m) => m.id !== newEntry.id)])

    if (user) {
      try {
        await upsertMediaEntry(entryWithDate, user.id)
      } catch (err) {
        console.error('Errore salvataggio su Supabase:', err)
      }
    }
  }

  async function handleUpdateMedia(updated: MediaEntry) {
    const entryWithDate = { ...updated, updatedAt: new Date().toISOString() }
    setMediaList((prev) => prev.map((m) => (m.id === updated.id ? entryWithDate : m)))

    if (user) {
      try {
        await upsertMediaEntry(entryWithDate, user.id)
      } catch (err) {
        console.error('Errore aggiornamento su Supabase:', err)
      }
    }
  }

  async function handleDeleteMedia(id: string) {
    setMediaList((prev) => prev.filter((m) => m.id !== id))

    if (user) {
      try {
        await deleteMediaEntry(id, user.id)
      } catch (err) {
        console.error('Errore eliminazione su Supabase:', err)
      }
    }
  }

  async function handleImportLocalToCloud() {
    if (!user) return
    const local = readLocalMedia()
    if (local.length === 0) return

    await importLocalMediaToSupabase(local, user.id)
    const refreshed = await fetchMediaEntries(user.id)
    setMediaList(refreshed)
    localStorage.removeItem(LOCAL_STORAGE_KEY)
    setLocalCount(0)
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <Navbar />

        <main className="mx-auto max-w-7xl px-4 pb-28 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/games" element={<LibraryPage category="game" mediaList={mediaList} />} />
            <Route path="/movies" element={<LibraryPage category="movie" mediaList={mediaList} />} />
            <Route path="/manga" element={<LibraryPage category="manga" mediaList={mediaList} />} />
            <Route path="/media/:id" element={<MediaDetailPage mediaList={mediaList} onUpdateMedia={handleUpdateMedia} onAddMedia={handleAddMedia} onRemoveMedia={handleDeleteMedia} />} />
            <Route path="/:category/:status" element={<LibrarySectionPage mediaList={mediaList} />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/search/:category/:section" element={<ExploreSectionPage />} />
            <Route path="/account" element={ <AccountPage user={user} mediaList={mediaList} localCount={localCount} onImportLocalToCloud={handleImportLocalToCloud} /> } />
            {/* Qualsiasi URL inesistente riporta alla root */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <BottomDock />
        <Toast />
      </div>
    </BrowserRouter>
  )
}

export default App