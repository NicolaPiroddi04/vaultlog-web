import { useState } from "react"
import { MEDIA_STATUS_LABELS, type MediaEntry, type MediaStatus } from "../types/media"
import CircularScoreSlider from "./CircularScoreSlider"
import { Trash, Pencil, BookmarkPlus } from 'lucide-react';


interface LogMenuProps {
    item: MediaEntry
    onClose: () => void
    onConfirm: (entry: MediaEntry) => void
    onRemove?: (id: string) => void
}

const STATUS_ORDER: MediaStatus[] = ['completed', 'in_progress', 'backlog', 'paused', 'dropped']


export default function LogMenu({ item, onClose, onConfirm, onRemove }: LogMenuProps) {
    const [status, setStatus] = useState<MediaStatus>(item.status)
    const [score, setScore] = useState<number | null>(item.score)

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl space-y-4"
            >
                <h2 className="text-lg font-bold text-zinc-100">Seleziona stato</h2>

                <div className="flex flex-col gap-2">
                    {STATUS_ORDER.map((statusOption) => {
                        const isActive = status === statusOption
                        return (
                            <button
                                key={statusOption}
                                onClick={() => setStatus(statusOption)}
                                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${isActive
                                    ? 'border-zinc-400 bg-zinc-800 text-white'
                                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                                    }`}
                            >
                                <span> {MEDIA_STATUS_LABELS[statusOption]}</span>
                                {isActive && <span className="text-xs text-zinc-300">Attuale</span>}
                            </button>
                        )
                    })}
                </div>

                <CircularScoreSlider value={score}
                    onChange={(newScore) => setScore(newScore)}
                />
                <div className="flex justify-between gap-6">
                    {onRemove && (
                        <button
                            type="button"
                            onClick={() => {
                                onRemove(item.id)
                                onClose()
                            }}
                            className="flex justify-center gap-2 w-full rounded-2xl border border-rose-500/30 bg-rose-500/10 mt-10 px-4 py-3"
                        >
                            <Trash />
                            Remove
                        </button>
                    )}
                    <button className="flex justify-center gap-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 mt-10 px-4 py-3"
                        type="button" onClick={() => {
                            onConfirm({
                                ...item,
                                status,
                                score,
                                updatedAt: new Date().toISOString(),
                            }); onClose()
                        }}>
                        {onRemove ? (
                            <>
                                <Pencil />
                                <span>Edit</span>
                            </>
                        ) : (
                            <>
                                <BookmarkPlus />
                                <span>Add to collection</span>
                            </>
                        )}
                    </button>
                </div>


            </div>
        </div>


    )


}