import { NavLink } from 'react-router-dom'
import { Gamepad2, Film, BookOpen, Search, Library } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/games', label: 'Videogiochi', icon: Gamepad2 },
  { to: '/movies', label: 'Film', icon: Film },
  { to: '/manga', label: 'Manga', icon: BookOpen },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
            <Library className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-zinc-100 hidden sm:inline">
            VaultLog
          </span>
        </NavLink>

        {/* 3 Sezioni Libreria Paritarie */}
        <nav className="flex items-center gap-1 rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                }`
              }
            >
              <Icon className="h-4 w-4 text-indigo-400" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Pulsante Cerca / Aggiungi */}
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all shrink-0 ${
              isActive
                ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                : 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
            }`
          }
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Aggiungi</span>
        </NavLink>
      </div>
    </header>
  )
}