import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import {
  MEDIA_STATUS_LABELS,
  type MediaEntry,
  type MediaStatus,
  type MediaType,
} from "../types/media"
import Card from "../components/Card"
import { TYPE_GRADIENT } from "../constants/mediaStyles"

const TYPE_TITLES: Record<MediaType, string> = {
  game: "Games",
  movie: "Movies",
  manga: "Manga",
}

interface LibrarySectionPageProps {
  mediaList: MediaEntry[]
}

const SLUG_TO_TYPE: Record<string, MediaType> = {
  games: "game",
  movies: "movie",
  manga: "manga",
}

export function LibrarySectionPage({ mediaList }: LibrarySectionPageProps) {
  const { category, status } = useParams()
  const navigate = useNavigate()

  const scrollKey = `library_section_scroll_${category}_${status}`

  // Ripristina lo scroll quando torna indietro da una scheda dettaglio
  useEffect(() => {
    const savedScroll = sessionStorage.getItem(scrollKey)
    if (savedScroll) {
      window.scrollTo(0, Number(savedScroll))
      sessionStorage.removeItem(scrollKey)
    }
  }, [scrollKey])

  const validType = category ? SLUG_TO_TYPE[category] : undefined
  const validStatus =
    status && status in MEDIA_STATUS_LABELS ? (status as MediaStatus) : undefined

  if (!validType || !validStatus) {
    return (
      <div className="space-y-4">
        <p className="text-zinc-400">Section not found.</p>
        <button
          type="button"
          onClick={() => navigate("/games")}
          className="text-sm text-zinc-200 underline"
        >
          Go back
        </button>
      </div>
    )
  }

  const items = mediaList.filter(
    (entry) => entry.type === validType && entry.status === validStatus
  ).sort((a, b) => (b.score ?? -1) - (a.score ?? -1))

  function handleSelectCard(item: MediaEntry) {
    sessionStorage.setItem(scrollKey, String(window.scrollY))
    navigate(`/media/${item.id}`)
  }

  return (
    <section className="space-y-6">
      <div className={`pointer-events-none absolute inset-x-0 -top-10 h-90 transition-colors duration-500 ${TYPE_GRADIENT[validType]}`}/>
      <div className="flex flex-col gap-3 border-b border-zinc-800/80 pb-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex cursor-pointer w-fit items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
        >
          <ArrowLeft className="size-4" />
          <span>Back to {TYPE_TITLES[validType]}</span>
        </button>

        <div className="flex items-baseline justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            {TYPE_TITLES[validType]} — {MEDIA_STATUS_LABELS[validStatus]}
          </h1>
          <span className="text-sm text-zinc-400">{items.length} items</span>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
          {items.map((item) => (
            <Card
              key={item.id}
              item={item}
              onSelect={() => handleSelectCard(item)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center text-sm text-zinc-500">
          No items in this section yet.
        </div>
      )}
    </section>
  )
}