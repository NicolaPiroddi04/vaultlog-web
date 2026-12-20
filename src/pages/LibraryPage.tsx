import { useEffect } from 'react'
import type { MediaStatus, MediaType } from '../types/media'
import Card from '../components/Card'
import { MEDIA_STATUS_LABELS } from '../types/media'
import type { MediaEntry } from '../types/media'
import StatusIcon from '../components/StatusIcon'
import { ArrowRight, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import TopPodium from '../components/TopPodium'
import { TYPE_BG, TYPE_GRADIENT } from '../constants/mediaStyles'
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

  const rankedItems = mediaList
    .filter((item) => item.type === category)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))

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
        <div className='flex justify-between text-2xl font-bold tracking-tight text-zinc-100'>
          <h1>
            {CATEGORY_TITLES[category]}
          </h1>
          <h1>
            {rankedItems.length}
          </h1>
        </div>

        <p className="text-sm text-zinc-400">
          Your personal library with every media you experienced ranked
        </p>
      </div>

      <div
        className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${TYPE_GRADIENT[category]}`}
      />

      {rankedItems.length === 0 ? (
        <div className="group relative z-10 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-8 transition-colors duration-200 hover:border-zinc-700 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_65%)]" />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Empty Library
              </p>
              <h2 className="text-xl font-bold tracking-tight text-zinc-100">
                No {CATEGORY_TITLES[category].toLowerCase()} in your vault
              </h2>
              <p className="max-w-md text-sm text-zinc-400">
                Search titles, add them to your list, track your status, and build your ranking.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/search')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-transform duration-200 hover:scale-105 ${TYPE_BG[category]}`}
            >
              <Plus className="size-4 stroke-[2.5]" />
              <span>Add {CATEGORY_TITLES[category]}</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <TopPodium
            items={rankedItems}
            type={`${category}`}
            onSelect={(entry) =>
              navigate(`/media/${entry.id}`, { state: { previewItem: entry } })
            }
          />

          {STATUS_ORDER.map((status) => {
            const statusItems = rankedItems.filter((item) => item.status === status)

            if (statusItems.length === 0) return null

            return (
              <div
                key={status}
                className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 pb-4 transition-colors duration-200 hover:border-zinc-600"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-50" />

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
                        className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-zinc-100"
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
          })}
        </>
      )}
    </section>
  )
}
