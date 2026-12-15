import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Search, ArrowRight } from "lucide-react"
import type { MediaEntry, MediaType } from "../types/media"
import Card from "../components/Card"
import { MOCK_DISCOVERY, type DiscoverySection } from "../data/mockDiscovery"
import { fetchDiscoveryGames, searchGames } from "../services/igdbService"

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
  game: "games",
  movie: "movies",
  manga: "manga",
}

const PAGE_SIZE = 24

export function SearchPage() {
  const [restored] = useState(() => {
    const raw = sessionStorage.getItem("search_state")
    if (!raw) return null
    sessionStorage.removeItem("search_state")
    return JSON.parse(raw)
  })

  const [selectedType, setSelectedType] = useState<MediaType>(() => {
    if (restored?.selectedType) return restored.selectedType
    const lastSection = localStorage.getItem("vaultlog_last_section")
    if (lastSection === "/movies") return "movie"
    if (lastSection === "/manga") return "manga"
    return "game"
  })

  const [gameDiscovery, setGameDiscovery] = useState<Record<DiscoverySection, MediaEntry[]>>(
    restored?.gameDiscovery ?? {
      popular: [],
      top: [],
      anticipated: [],
    }
  )
  const [searchResults, setSearchResults] = useState<MediaEntry[]>(
    restored?.searchResults ?? []
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState<boolean>(restored?.hasMore ?? true)
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  const [query, setQuery] = useState<string>(restored?.query ?? "")
  const [submittedQuery, setSubmittedQuery] = useState<string>(restored?.submittedQuery ?? "")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()

  const activeOption = MEDIA_TYPE_OPTIONS.find((opt) => opt.value === selectedType)

  const isSearching = submittedQuery.length > 0

  // Ripristina lo scroll quando torni indietro da una scheda dettaglio
  useEffect(() => {
    if (restored?.scrollY) {
      window.scrollTo(0, restored.scrollY)
    }
  }, [restored])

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

  // Sezioni explore che partono quando è selezionato game e non c'è niente in ricerca
  useEffect(() => {
    if (selectedType !== "game" || submittedQuery.trim() !== "") return
    if (gameDiscovery.popular.length > 0) return

    let ignore = false
    setIsLoading(true)
    setError(null)

    Promise.all([
      fetchDiscoveryGames("popular", 6),
      fetchDiscoveryGames("top", 6),
      fetchDiscoveryGames("anticipated", 6),
    ])
      .then(([popular, top, anticipated]) => {
        if (!ignore) setGameDiscovery({ popular, top, anticipated })
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [selectedType, submittedQuery, gameDiscovery.popular.length])

  // Quando submittedQuery ha del testo parte questo per ricerca
  useEffect(() => {
    const trimmed = submittedQuery.trim()
    if (!trimmed) {
      setSearchResults([])
      setHasMore(false)
      return
    }

    if (searchResults.length > 0) return

    if (selectedType !== "game") {
      setSearchResults(
        MOCK_DISCOVERY.filter(
          (item) =>
            item.entry.type === selectedType &&
            item.entry.title.toLowerCase().includes(trimmed.toLowerCase())
        ).map((item) => item.entry)
      )
      setHasMore(false)
      return
    }

    let ignore = false
    setIsLoading(true)
    setError(null)
    setHasMore(true)

    searchGames(trimmed, PAGE_SIZE, 0)
      .then((results) => {
        if (ignore) return
        setSearchResults(results)
        setHasMore(results.length === PAGE_SIZE)
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message || "Search failed.")
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [selectedType, submittedQuery, searchResults.length])

  const loadMoreResults = useCallback(() => {
    const trimmed = submittedQuery.trim()
    if (
      selectedType !== "game" ||
      !trimmed ||
      isLoading ||
      isLoadingMore ||
      !hasMore
    ) {
      return
    }

    setIsLoadingMore(true)

    searchGames(trimmed, PAGE_SIZE, searchResults.length)
      .then((nextBatch) => {
        setSearchResults((prev) => {
          const existingIds = new Set(prev.map((item) => item.id))
          const uniqueNext = nextBatch.filter((item) => !existingIds.has(item.id))
          return [...prev, ...uniqueNext]
        })
        setHasMore(nextBatch.length === PAGE_SIZE)
      })
      .catch((err: Error) => {
        setError(err.message || "Failed to load more results.")
      })
      .finally(() => {
        setIsLoadingMore(false)
      })
  }, [selectedType, submittedQuery, isLoading, isLoadingMore, hasMore, searchResults.length])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !isSearching) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMoreResults()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadMoreResults, isSearching])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setSearchResults([])
    setSubmittedQuery(query.trim())
  }

  function handleSelectCard(entry: MediaEntry) {
    sessionStorage.setItem(
      "search_state",
      JSON.stringify({
        selectedType,
        query,
        submittedQuery,
        gameDiscovery,
        searchResults,
        hasMore,
        scrollY: window.scrollY,
      })
    )
    navigate(`/media/${entry.id}`, { state: { previewItem: entry } })
  }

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
                    setSearchResults([])
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    selectedType === option.value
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

      {error && (
        <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Risultati della ricerca OPPURE Vetrine Discovery */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
          Loading...
        </div>
      ) : isSearching ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-100">
              Results for "{submittedQuery}" ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setSubmittedQuery("")
                setSearchResults([])
              }}
              className="text-sm text-zinc-400 hover:text-zinc-100"
            >
              ← Back to Explore
            </button>
          </div>

          {searchResults.length > 0 ? (
            <>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
                {searchResults.map((entry) => (
                  <Card
                    key={entry.id}
                    item={entry}
                    onSelect={() => handleSelectCard(entry)}
                  />
                ))}
              </div>

              <div ref={sentinelRef} className="flex justify-center py-8">
                {isLoadingMore && (
                  <span className="text-sm text-zinc-400">Loading more...</span>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center text-sm text-zinc-500">
              No results found for "{submittedQuery}".
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {DISCOVERY_SECTIONS.map((section) => {
            const sectionItems =
              selectedType === "game"
                ? gameDiscovery[section.id]
                : MOCK_DISCOVERY.filter(
                    (item) => item.entry.type === selectedType && item.section === section.id
                  ).map((item) => item.entry)

            if (sectionItems.length === 0) return null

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
                      onClick={() =>
                        navigate(`/search/${CATEGORY_SLUG[selectedType]}/${section.id}`)
                      }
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
                        onSelect={() => handleSelectCard(item)}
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