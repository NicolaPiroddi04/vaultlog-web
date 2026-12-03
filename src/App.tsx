import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { LibraryPage } from './pages/LibraryPage'
import { SearchPage } from './pages/SearchPage'

function RootRedirect() {
  const lastSection = localStorage.getItem('vaultlog_last_section') || '/games'
  return <Navigate to={lastSection} replace />
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <Navbar />

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/games" element={<LibraryPage category="game" />} />
            <Route path="/movies" element={<LibraryPage category="movie" />} />
            <Route path="/manga" element={<LibraryPage category="manga" />} />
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