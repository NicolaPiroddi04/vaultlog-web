// src/components/BottomDock.tsx
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Gamepad2, Film, BookOpen, Plus } from 'lucide-react'
import type { MediaType } from '../types/media'
import { TYPE_BG, TYPE_BORDER } from '../constants/mediaStyles'

function getActiveTypeFromPath(pathname: string): MediaType {
  if (pathname.startsWith('/movies')) return 'movie'
  if (pathname.startsWith('/manga')) return 'manga'
  if (pathname.startsWith('/games')) return 'game'

  const lastSection = localStorage.getItem('vaultlog_last_section')
  if (lastSection === '/movies') return 'movie'
  if (lastSection === '/manga') return 'manga'
  return 'game'
}

const NAV_ITEMS: {
  to: string
  label: string
  type: MediaType
  icon: typeof Gamepad2
}[] = [
  { to: '/games', label: 'Games', type: 'game', icon: Gamepad2 },
  { to: '/movies', label: 'Movies', type: 'movie', icon: Film },
  { to: '/manga', label: 'Manga', type: 'manga', icon: BookOpen },
]

export default function BottomDock() {
  const location = useLocation()
  const [activeType, setActiveType] = useState<MediaType>(() =>
    getActiveTypeFromPath(location.pathname)
  )

  useEffect(() => {
    setActiveType(getActiveTypeFromPath(location.pathname))
  }, [location.pathname])

  useEffect(() => {
    function handleTypeChange(event: Event) {
      const nextType = (event as CustomEvent<MediaType>).detail
      setActiveType(nextType)
    }

    window.addEventListener('vaultlog:type-change', handleTypeChange)
    return () => window.removeEventListener('vaultlog:type-change', handleTypeChange)
  }, [])

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-6 left-1/2 z-50 flex w-fit -translate-x-1/2 items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/80 p-2 shadow-2xl shadow-black/50 backdrop-blur-md"
    >
      {NAV_ITEMS.map(({ to, label, type, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded-full px-5 py-2.5 text-base font-medium transition-all duration-200 ${
              isActive
                ? `bg-zinc-800 border ${TYPE_BORDER[type]}`
                : 'text-zinc-400 border border-transparent hover:bg-zinc-800/50 hover:text-zinc-100'
            }`
          }
        >
          <Icon className="size-5" />
          <span className="hidden sm:inline">{label}</span>
        </NavLink>
      ))}

      <div className="mx-1.5 h-6 w-px bg-zinc-800" />

      <NavLink
        to="/search"
        aria-label="Add or search media"
        className={`flex size-12 items-center justify-center rounded-full text-zinc-950 transition-all duration-200 hover:scale-105 ${TYPE_BG[activeType]}`}
      >
        <Plus className="size-6 stroke-[2.5]" />
      </NavLink>
    </nav>
  )
}
