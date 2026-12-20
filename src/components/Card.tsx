import type { MediaEntry } from "../types/media";
import ScoreCircle from "./ScoreCircle";

interface CardProps {
    item: MediaEntry;
    onSelect: () => void
}

export default function Card({ item, onSelect }: CardProps) {
    return (
        <article
            key={item.id}
            onClick={onSelect}
            className="group/card relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/70 transition-transform duration-200 hover:scale-103"
        >
            <div className="aspect-[2/3] w-full overflow-hidden rounded-lg bg-zinc-900">
                <img
                    src={item.coverUrl}
                    alt={item.title}
                    className="h-full w-full object-cover object-center"
                />
            </div>

            {/* shine sulla card */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/card:translate-x-full group-hover/card:transition-transform group-hover/card:duration-700 group-hover/card:ease-out" />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/100 via-black/60 to-transparent p-3 pt-8">
                <p className="text-sm font-bold text-zinc-200">{item.title}</p>
            </div>

            <ScoreCircle score={item.score} />
        </article>

    )

}