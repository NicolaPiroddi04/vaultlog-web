import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { LibraryPage } from './pages/LibraryPage'
import { SearchPage } from './pages/SearchPage'
import { MediaDetailPage } from './pages/MediaDetailPage'
import { useState } from 'react'
import type { MediaEntry } from './types/media'
import { INITIAL_MOCK_MEDIA } from './data/mockMedia'

function RootRedirect() {
  const lastSection = localStorage.getItem('vaultlog_last_section') || '/games'
  return <Navigate to={lastSection} replace />
}

function App() {
  const [mediaList, setMediaList] = useState<MediaEntry[]>(INITIAL_MOCK_MEDIA)
  
  //all'update di un media viene richiamato questo che cambia i dati salvati
  function handleUpdateMedia(updated: MediaEntry) {
    setMediaList((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <Navbar />

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/games" element={<LibraryPage category="game" mediaList={mediaList}/>} />
            <Route path="/movies" element={<LibraryPage category="movie" mediaList={mediaList}/>} />
            <Route path="/manga" element={<LibraryPage category="manga" mediaList={mediaList}/>} />
            <Route path="/media/:id" element={<MediaDetailPage mediaList={mediaList} onUpdateMedia={handleUpdateMedia}/>}/>
            <Route path="/search" element={<SearchPage />} />
            {/* Qualsiasi URL inesistente riporta alla root */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App