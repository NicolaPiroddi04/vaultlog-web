import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Search, ArrowRight } from "lucide-react"
import type { MediaType } from "../types/media"
import Card from "../components/Card"
import { MOCK_DISCOVERY, type DiscoverySection } from "../data/mockDiscovery"

const MEDIA_TYPE_OPTIONS: { value: MediaType; label: string }[] = [
  { value: "game", label: "Videogiochi" },
  { value: "movie", label: "Film" },
  { value: "manga", label: "Manga" },
]

const DISCOVERY_SECTIONS: { id: DiscoverySection; label: string }[] = [
  { id: "popular", label: "Popolari del momento" },
  { id: "top", label: "Più votati di sempre" },
  { id: "anticipated", label: "Più attesi" },
]

const CATEGORY_SLUG: Record<MediaType, string> = {
  game: 'games',
  movie: 'movies',
  manga: 'manga',
}

export function SearchPage() {
  const [selectedType, setSelectedType] = useState<MediaType>(() => {
    const lastSection = localStorage.getItem("vaultlog_last_section")
    if (lastSection === "/movies") return "movie"
    if (lastSection === "/manga") return "manga"
    return "game"
  })

  const [query, setQuery] = useState("")
  const [submittedQuery, setSubmittedQuery] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()

  const activeOption = MEDIA_TYPE_OPTIONS.find((opt) => opt.value === selectedType)

  // Chiusura del dropdown quando si preme fuori
  useEffect(() => {
    if (!isDropdownOpen) return

    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isDropdownOpen])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setSubmittedQuery(query.trim())
  }

  const isSearching = submittedQuery.length > 0

  const searchResults = isSearching
    ? MOCK_DISCOVERY.filter(
      (item) =>
        item.entry.type === selectedType &&
        item.entry.title.toLowerCase().includes(submittedQuery.toLowerCase())
    ).map((item) => item.entry)
    : []

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Esplora e Aggiungi
        </h1>
        <p className="text-sm text-zinc-400">
          Cerca videogiochi, film o manga e assegnagli un punteggio da 0 a 100.
        </p>
      </div>

      {/* Barra di ricerca unificata */}
      <div className="mx-auto flex h-12 max-w-xl items-center rounded-full border border-zinc-800 bg-zinc-900/80">
        <div ref={dropdownRef} className="relative px-4">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="text-sm font-medium text-zinc-200 hover:text-white"
          >
            {activeOption?.label} ▾
          </button>

          {isDropdownOpen && (
            <div className="absolute left-0 top-full z-30 mt-3 w-44 rounded-xl border border-zinc-800 bg-zinc-900 p-1.5 shadow-xl">
              {MEDIA_TYPE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSelectedType(option.value)
                    setIsDropdownOpen(false)
                    setQuery("")
                    setSubmittedQuery("")
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${selectedType === option.value
                      ? "bg-zinc-800 font-medium text-white"
                      : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="h-5 w-px bg-zinc-800" />

        <form onSubmit={handleSearch} className="flex flex-1 items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cerca ${activeOption?.label.toLowerCase()}...`}
            className="flex-1 bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            className="flex items-center rounded-r-full px-4 py-3 text-zinc-400 hover:text-zinc-100"
          >
            <Search className="size-5" />
          </button>
        </form>
      </div>

      {/* Risultati della ricerca OPPURE Vetrine Discovery */}
      {isSearching ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-100">
              Risultati per "{submittedQuery}" ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setSubmittedQuery("")
              }}
              className="text-sm text-zinc-400 hover:text-zinc-100"
            >
              ← Torna a Esplora
            </button>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
              {searchResults.map((entry) => (
                <Card
                  key={entry.id}
                  item={entry}
                  onSelect={() =>
                    navigate(`/media/${entry.id}`, { state: { previewItem: entry } })
                  }
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center text-sm text-zinc-500">
              Nessun risultato trovato per "{submittedQuery}".
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {DISCOVERY_SECTIONS.map((section) => {
            const sectionItems = MOCK_DISCOVERY.filter(
              (item) => item.entry.type === selectedType && item.section === section.id
            ).map((item) => item.entry)

            return (
              <div
                key={section.id}
                className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 pb-4 transition-colors duration-200 hover:border-zinc-600"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-50" />

                <div className="relative z-10">
                  <div className="flex justify-between p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{section.label}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/search/${CATEGORY_SLUG[selectedType]}/${section.id}`)}
                      className="flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white"
                    >
                      <span>View All</span>
                      <ArrowRight className="size-5 text-zinc-400" />
                    </button>
                  </div>

                  <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
                    {sectionItems.map((item) => (
                      <Card
                        key={item.id}
                        item={item}
                        onSelect={() =>
                          navigate(`/media/${item.id}`, { state: { previewItem: item } })
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}