import { useEffect } from 'react'
import type { MediaType } from '../types/media'
import { INITIAL_MOCK_MEDIA } from '../data/mockMedia'
import { getScoreStyle } from '../types/media'
import { MEDIA_STATUS_LABELS } from '../types/media'

interface LibraryPageProps {
  category: MediaType
}

const CATEGORY_TITLES: Record<MediaType, string> = {
  game: 'Videogiochi',
  movie: 'Film',
  manga: 'Manga',
}

export function LibraryPage({ category }: LibraryPageProps) {
  // Salva l'ultima sezione visitata così al prossimo avvio torni qui
  useEffect(() => {
    const pathMap: Record<MediaType, string> = {
      game: '/games',
      movie: '/movies',
      manga: '/manga',
    }
    localStorage.setItem('vaultlog_last_section', pathMap[category])
  }, [category])

  const rankedItems = INITIAL_MOCK_MEDIA.filter((item) => item.type === category).sort((a,b) => (a.score ?? -1) - (b.score ?? -1))

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          {CATEGORY_TITLES[category]}
        </h1>
        <p className="text-sm text-zinc-400">
          Classifica personale ordinata dal punteggio più alto al più basso.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
        { rankedItems.map((item, index) => { 
            const scoreStyle = getScoreStyle(item.score)

            return(
                <article key={item.id} className="relative rounded-xl border border-zinc-800 bg-zinc-900/70 overflow-hidden flex flex-col"> 
                    <img src={item.coverUrl} alt={item.title} />
                    <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/100 via-black/60 to-transparent p-3  pt-8'>
                        <p className="text-sm font-bold text-zinc-200"> {item.title} {item.releaseYear}</p>
                    </div>
                    
                </article>
            )
         })
            
        }
      </div>
    </section>
  )
}