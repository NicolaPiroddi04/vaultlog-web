import { Crown, Star } from 'lucide-react'
import type { MediaEntry, MediaType } from '../types/media'
import { TYPE_BORDER } from '../constants/mediaStyles'

interface TopPodiumProps {
  items: MediaEntry[]
  type: MediaType
  onSelect: (item: MediaEntry) => void
}

const RANK_CONFIG: Record<
  number,
  {
    order: string
    colWidth: string
    cardMaxWidth: string
    numberSize: string
    numberGradient: string
  }
> = {
  1: {
    order: 'order-2',
    colWidth: 'flex-[1.22]',
    cardMaxWidth: 'max-w-[224px]',
    numberSize: 'text-5xl sm:text-7xl lg:text-8xl',
    numberGradient: 'bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600/80',
  },
  2: {
    order: 'order-1',
    colWidth: 'flex-1',
    cardMaxWidth: 'max-w-[176px]',
    numberSize: 'text-4xl sm:text-6xl lg:text-7xl',
    numberGradient: 'bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500/80',
  },
  3: {
    order: 'order-3',
    colWidth: 'flex-1',
    cardMaxWidth: 'max-w-[176px]',
    numberSize: 'text-4xl sm:text-6xl lg:text-7xl',
    numberGradient: 'bg-gradient-to-b from-amber-500 via-amber-700 to-amber-900/80',
  },
}

export default function TopPodium({ items, type, onSelect }: TopPodiumProps) {
  const topThree = items
    .filter((item) => item.type === type && item.score !== null && item.score !== undefined)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, 3)

  if (topThree.length === 0) return null

  return (
  <section className="relative overflow-hidden px-2 py-8 sm:px-6 sm:py-10">
    <div className="relative z-10 mx-auto flex max-w-4xl flex-row items-end justify-center gap-2 sm:gap-6 lg:gap-10">
      {topThree.map((item, idx) => {
        const rank = idx + 1
        const config = RANK_CONFIG[rank]

        return (
          <article
            key={item.id}
            onClick={() => onSelect(item)}
            className={`group/card flex min-w-0 cursor-pointer flex-col items-center ${config.order} ${config.colWidth}`}
          >
            {/* Riga numero gigante + colonna (copertina + titolo/voto) */}
            <div className="flex w-full items-start justify-center gap-1 sm:gap-2.5">
              {/* Numero gigante allineato al fondo della copertina */}
              <div className={`flex shrink-0 items-end ${rank === 1 ? 'self-stretch pb-11 sm:pb-14' : 'self-stretch pb-10 sm:pb-13'}`}>
                <span
                  aria-hidden="true"
                  className={`select-none bg-clip-text font-black leading-none tracking-tighter text-transparent transition-transform duration-200 group-hover/card:-translate-y-1 ${config.numberSize} ${config.numberGradient}`}
                >
                  {rank}
                </span>
              </div>

              {/* Colonna copertina + testo: titolo e voto ora sono centrati ESATTAMENTE sulla cover */}
              <div className={`flex w-full min-w-0 flex-col items-center ${config.cardMaxWidth}`}>
                <div className="relative w-full">
                  {/* Corona dorata solo sopra il #1 */}
                  {rank === 1 && (
                    <Crown className="absolute -top-4 left-1/2 z-20 size-5 -translate-x-1/2 fill-amber-400 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)] sm:-top-6 sm:size-8" />
                  )}

                  {/* Card copertina verticale */}
                  <div
                    className={`relative aspect-[2/3] w-full overflow-hidden rounded-lg border bg-zinc-900 shadow-2xl shadow-black/60 transition-transform duration-200 group-hover/card:scale-103 sm:rounded-xl ${
                      rank === 1
                        ? `${TYPE_BORDER[type]} shadow-amber-500/10`
                        : 'border-zinc-800/80 group-hover/card:border-zinc-600'
                    }`}
                  >
                    <img
                      src={item.coverUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />

                    {/* Shine solo all'andata */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/card:translate-x-full group-hover/card:transition-transform group-hover/card:duration-700 group-hover/card:ease-out" />
                  </div>
                </div>

                {/* Titolo + Voto centrati esattamente sotto la card */}
                <div className="mt-2 flex w-full flex-col items-center gap-1 text-center sm:mt-3 sm:gap-1.5">
                  <h3
                    className={`line-clamp-1 w-full font-bold text-zinc-100 ${
                      rank === 1 ? 'text-xs sm:text-base' : 'text-[11px] sm:text-sm'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-zinc-200 sm:px-3 sm:text-xs">
                    <Star className="size-2.5 fill-amber-400 text-amber-400 sm:size-3" />
                    {item.score} / 100
                  </span>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  </section>
)
}
