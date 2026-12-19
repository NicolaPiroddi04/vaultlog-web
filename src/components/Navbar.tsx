import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { User, Library } from 'lucide-react'
import logo from '../assets/VaultLogWebLogoV4_semi.png'

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY
      const isMobile = window.innerWidth < 896 // metà esatta tra md (768px) e lg (1024px)

      // In cima alla pagina resta sempre visibile
      if (currentScrollY < 50) {
        setIsVisible(true)
      } else if (isMobile) {
        // Su mobile resta nascosta finché non torni in cima
        setIsVisible(false)
      } else if (currentScrollY > lastScrollY.current) {
        // Desktop: scorrendo verso il basso → nascondi
        setIsVisible(false)
      } else {
        // Desktop: scorrendo verso l'alto → mostra
        setIsVisible(true)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden">
            <img src={logo} alt="VaultLog logo" className="h-full w-full object-cover" />
          </div>
          <span className="inline text-xl font-bold tracking-tight text-zinc-100">
            VaultLog
          </span>
        </NavLink>
        {/* Diventerà account da fare */}
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all ${isActive
              ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
              : 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
            }`
          }
        >
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">Account</span>
        </NavLink>
      </div>
    </header>
  )
}
