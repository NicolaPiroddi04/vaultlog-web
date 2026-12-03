import type { MediaEntry } from "../types/media";
import ScoreCircle from "./ScoreCircle";

interface CardProps {
    item: MediaEntry;
    onSelect: () => void
}

export default function Card({ item, onSelect }: CardProps) {
    return (
        <article key={item.id} onClick={onSelect} className="relative rounded-xl border border-zinc-800 bg-zinc-900/70 overflow-hidden flex flex-col hover:scale-103 duration-200 cursor-pointer">
            <img src={item.coverUrl} alt={item.title} />
            <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/100 via-black/60 to-transparent p-3  pt-8'>
                <p className="text-sm font-bold text-zinc-200"> {item.title} {item.releaseYear}</p>
            </div>
            <ScoreCircle score={item.score} />


        </article>
    )

}