import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { MediaType } from '../types/media'
import { MOCK_DISCOVERY, type DiscoverySection } from '../data/mockDiscovery'
import Card from '../components/Card'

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

export function ExploreSectionPage() {
  const { category, section } = useParams()
  const navigate = useNavigate()

  const validType = category ? SLUG_TO_TYPE[category] : undefined
  const validSection =
    section && section in SECTION_TITLES ? (section as DiscoverySection) : undefined

  if (!validType || !validSection) {
    return (
      <div className="space-y-4">
        <p className="text-zinc-400">Section not found.</p>
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="text-sm text-zinc-200 underline"
        >
          Back to Explore
        </button>
      </div>
    )
  }

  const items = MOCK_DISCOVERY.filter(
    (item) => item.entry.type === validType && item.section === validSection
  ).map((item) => item.entry)

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-zinc-800/80 pb-4">
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="inline-flex w-fit items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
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

      <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
        {items.map((item) => (
          <Card
            key={item.id}
            item={item}
            onSelect={() =>
              navigate(`/media/${item.id}`, { state: { previewItem: item } })
            }
          />
        ))}
      </div>
    </section>
  )
}