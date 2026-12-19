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

function RootRedirect() {
  const lastSection = localStorage.getItem('vaultlog_last_section') || '/games'
  return <Navigate to={lastSection} replace />
}

function App() {
  const STORAGE_KEY = 'vaultlog_media_v7'

  //recupera la medialist salvata in locale
  const [mediaList, setMediaList] = useState<MediaEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return INITIAL_MOCK_MEDIA
    try {
      return JSON.parse(saved) as MediaEntry[]
    } catch {
      return INITIAL_MOCK_MEDIA
    }
  })

  // salva la mediaList in locale
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mediaList))
  }, [mediaList])

  //all'update di un media viene richiamato questo che cambia i dati salvati
  function handleUpdateMedia(updated: MediaEntry) {
    setMediaList((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    )
  }

  // aggiunge un nuovo elemento alla medialist
  function handleAddMedia(newEntry: MediaEntry) {
    setMediaList((prev) => [newEntry, ...prev])
  }

  // rimuove un elemento dalla medialist creando un array senza quell'id
  function handleDeleteMedia(id: string) {
    setMediaList((prev) => prev.filter((item) => item.id !== id))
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
            <Route path="/:category/:status"  element={<LibrarySectionPage mediaList={mediaList} />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/search/:category/:section" element={<ExploreSectionPage />} />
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