import { useParams, useNavigate } from 'react-router-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import type { MediaEntry, MediaType } from '../types/media'
import type { DiscoverySection } from '../data/mockDiscovery'
import Card from '../components/Card'
import { fetchDiscoveryGames } from '../services/igdbService'
import { fetchDiscoveryMovies } from '../services/tmdbService'
import { fetchDiscoveryManga } from '../services/tenraiService'
import { TYPE_GRADIENT } from '../constants/mediaStyles'

const SLUG_TO_TYPE: Record<string, MediaType> = {
  games: 'game',
  movies: 'movie',
  manga: 'manga',
}

const TYPE_TITLES: Record<MediaType, string> = {
  game: 'Games',
  movie: 'Movies',
  manga: 'Manga',
}

const SECTION_TITLES: Record<DiscoverySection, string> = {
  popular: 'Popular Now',
  top: 'All-Time Top Rated',
  anticipated: 'Most Anticipated',
}

const PAGE_SIZE = 24

export function ExploreSectionPage() {
  const { category, section } = useParams()
  const navigate = useNavigate()

  const storageKey = `explore_section_${category}_${section}`

  const [restored] = useState(() => {
    const raw = sessionStorage.getItem(storageKey)
    if (!raw) return null
    sessionStorage.removeItem(storageKey)
    return JSON.parse(raw)
  })

  const [items, setItems] = useState<MediaEntry[]>(restored?.items ?? [])
  const [page, setPage] = useState<number>(restored?.page ?? 1)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState<boolean>(restored?.hasMore ?? true)
  const [error, setError] = useState<string | null>(null)

  const sentinelRef = useRef<HTMLDivElement | null>(null)

  const validType = category ? SLUG_TO_TYPE[category] : undefined
  const validSection =
    section && section in SECTION_TITLES ? (section as DiscoverySection) : undefined

  // Ripristina lo scroll quando torni indietro da una scheda dettaglio
  useEffect(() => {
    if (restored?.scrollY) {
      window.scrollTo(0, restored.scrollY)
    }
  }, [restored])

  // Caricamento iniziale unificato (Games, Movies, Manga)
  useEffect(() => {
    if (!validType || !validSection) return
    if (items.length > 0) return

    let ignore = false
    setIsLoading(true)
    setError(null)
    setPage(1)

    const fetchInitial =
      validType === 'game'
        ? fetchDiscoveryGames(validSection, PAGE_SIZE, 0).then((results) => ({
            items: results,
            hasMore: results.length === PAGE_SIZE,
          }))
        : validType === 'movie'
          ? fetchDiscoveryMovies(validSection, 1)
          : fetchDiscoveryManga(validSection, 1, PAGE_SIZE)

    fetchInitial
      .then((res) => {
        if (ignore) return
        setItems(res.items)
        setHasMore(res.hasMore)
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message || 'Failed to load section.')
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [validType, validSection, items.length])

  // Caricamento infinito unificato
  const loadMore = useCallback(() => {
    if (!validType || !validSection || isLoading || isLoadingMore || !hasMore) {
      return
    }

    setIsLoadingMore(true)
    const nextPage = page + 1

    const fetchNext =
      validType === 'game'
        ? fetchDiscoveryGames(validSection, PAGE_SIZE, items.length).then((results) => ({
            items: results,
            hasMore: results.length === PAGE_SIZE,
          }))
        : validType === 'movie'
          ? fetchDiscoveryMovies(validSection, nextPage)
          : fetchDiscoveryManga(validSection, nextPage, PAGE_SIZE)

    fetchNext
      .then((res) => {
        setItems((prev) => {
          const existingIds = new Set(prev.map((item) => item.id))
          const uniqueNext = res.items.filter((item) => !existingIds.has(item.id))
          return [...prev, ...uniqueNext]
        })
        if (validType !== 'game') setPage(nextPage)
        setHasMore(res.hasMore)
      })
      .catch((err: Error) => {
        setError(err.message || 'Failed to load more results.')
      })
      .finally(() => {
        setIsLoadingMore(false)
      })
  }, [validType, validSection, isLoading, isLoadingMore, hasMore, items.length, page])

  // Osserva lo scroll fino al fondo pagina
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore()
        }
      },
      { rootMargin: '300px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadMore])

  if (!validType || !validSection) {
    return (
      <div className="space-y-4">
        <p className="text-zinc-400 ">Section not found.</p>
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="text-sm text-zinc-200 underline cursor-pointer"
        >
          Back to Explore
        </button>
      </div>
    )
  }

  function handleSelectCard(item: MediaEntry) {
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({
        items,
        hasMore,
        page,
        scrollY: window.scrollY,
      })
    )
    navigate(`/media/${item.id}`, { state: { previewItem: item } })
  }

  return (
    <section className="space-y-6 relative">
      <div
              className={`pointer-events-none absolute inset-x-0 -top-6 h-80 transition-colors duration-500 ${TYPE_GRADIENT[validType]
                }`}
            />

      <div className="flex flex-col gap-3 border-b border-zinc-800/80 pb-4">
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="inline-flex w-fit items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 cursor-pointer"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Explore</span>
        </button>

        <div className="flex items-baseline justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            {TYPE_TITLES[validType]} — {SECTION_TITLES[validSection]}
          </h1>
          <span className="text-sm text-zinc-400">{items.length} results</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
          Loading...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
            {items.map((item) => (
              <Card
                key={item.id}
                item={item}
                onSelect={() => handleSelectCard(item)}
              />
            ))}
          </div>

          {/* infinite scroll */}
          <div ref={sentinelRef} className="flex justify-center py-8">
            {isLoadingMore && (
              <span className="text-sm text-zinc-400">Loading more...</span>
            )}
          </div>
        </>
      )}
    </section>
  )
}