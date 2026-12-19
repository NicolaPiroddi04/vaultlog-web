import { useEffect } from 'react'
import type { MediaStatus, MediaType } from '../types/media'
import Card from '../components/Card'
import { MEDIA_STATUS_LABELS } from '../types/media'
import type { MediaEntry } from '../types/media'
import StatusIcon from '../components/StatusIcon'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import TopPodium from '../components/TopPodium'
import { TYPE_GRADIENT } from '../constants/mediaStyles'
import { HorizontalCarousel } from '../components/HorizontalCarousel'

interface LibraryPageProps {
  category: MediaType
  mediaList: MediaEntry[]
}

const CATEGORY_TITLES: Record<MediaType, string> = {
  game: 'Videogames',
  movie: 'Movies',
  manga: 'Manga',
}

const CATEGORY_SLUG: Record<MediaType, string> = {
  game: 'games',
  movie: 'movies',
  manga: 'manga',
}

export function LibraryPage({ category, mediaList }: LibraryPageProps) {
  // Salva l'ultima sezione visitata così al prossimo avvio torni qui
  useEffect(() => {
    const pathMap: Record<MediaType, string> = {
      game: '/games',
      movie: '/movies',
      manga: '/manga',
    }
    localStorage.setItem('vaultlog_last_section', pathMap[category])
  }, [category])

  const navigate = useNavigate()

  const rankedItems = mediaList.filter((item) => item.type === category).sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
  const STATUS_ORDER: MediaStatus[] = [
    'completed',
    'in_progress',
    'backlog',
    'paused',
    'dropped',
  ]

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          {CATEGORY_TITLES[category]} ● {rankedItems.length}
        </h1>
        <p className="text-sm text-zinc-400">
          Your personal library with every media you experienced ranked
        </p>
      </div>

      <div className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${TYPE_GRADIENT[category]}`} />

      <TopPodium
        items={rankedItems}
        type={`${category}`}
        onSelect={(entry) => navigate(`/media/${entry.id}`, { state: { previewItem: entry } })}
      />


      {

        STATUS_ORDER.map((status) => {
          const statusItems = rankedItems.filter((item) => item.status === status);

          if (statusItems.length === 0) return null

          return (
            <div
              key={status}
              className="group relative overflow-hidden rounded-xl px-4 pb-4 bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-600 transition-colors duration-200">
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_70%)]" />

              <div className="relative z-10">
                <div className="flex justify-between p-4">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={status} />
                    <span className="font-bold">{MEDIA_STATUS_LABELS[status]}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/${CATEGORY_SLUG[category]}/${status}`)}
                      className="flex items-center cursor-pointer gap-1.5 text-sm font-medium text-zinc-400 hover:text-zinc-100"
                    >
                      <span>View All</span>
                      <span className="font-bold">{statusItems.length}</span>
                      <ArrowRight className="size-5 text-zinc-400" />
                    </button>

                  </div>
                </div>

                <HorizontalCarousel>
                  {statusItems.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="w-[170px] shrink-0 snap-start lg:w-auto lg:shrink"
                    >
                      <Card
                        item={item}
                        onSelect={() => navigate(`/media/${item.id}`)}
                      />
                    </div>
                  ))}
                </HorizontalCarousel>


              </div>
            </div>

          )

        })
      }

    </section>
  )
}