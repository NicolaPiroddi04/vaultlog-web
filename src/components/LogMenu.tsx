import { useState } from "react"
import { MEDIA_STATUS_LABELS, type MediaEntry, type MediaStatus, type MediaType } from "../types/media"
import CircularScoreSlider from "./CircularScoreSlider"
import { Trash, Pencil, BookmarkPlus } from 'lucide-react';
import StatusIcon from '../components/StatusIcon'
import { TYPE_BG, TYPE_BORDER } from '../constants/mediaStyles'
import { showToast } from './Toast'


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
                <h2 className="text-lg font-bold text-zinc-100">Add to Library</h2>

                <div className="flex flex-col gap-2">
                    {STATUS_ORDER.map((statusOption) => {
                        const isActive = status === statusOption
                        return (
                            <button
                                key={statusOption}
                                onClick={() => setStatus(statusOption)}
                                className={`flex items-center cursor-pointer justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${isActive
                                    ? `${TYPE_BORDER[item.type]} bg-zinc-900 text-white`
                                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                                    }`}
                            >
                                <div className="flex gap-2">
                                    <StatusIcon status={statusOption} />
                                    <span> {MEDIA_STATUS_LABELS[statusOption]}</span>
                                </div>
                                {isActive && <span className="text-xs text-zinc-300">Current</span>}
                            </button>
                        )
                    })}
                </div>

                <CircularScoreSlider value={score}
                    onChange={(newScore) => setScore(newScore)}
                />
                <div className="flex justify-between gap-6 -mt-8">
                    {onRemove && (
                        <button
                            type="button"
                            onClick={() => {
                                onRemove(item.id)
                                showToast({
                                    kind: 'removed',
                                    type: item.type,
                                    message: `Removed "${item.title}"`,
                                })
                                onClose()
                            }}
                            className="flex justify-center cursor-pointer gap-2 w-full rounded-2xl border border-white mt-10 px-4 py-3 transition-transform duration-300 ease-in-out hover:scale-105"
                        >
                            <Trash />
                            Remove
                        </button>
                    )}
                    <button className={`flex justify-center cursor-pointer font-medium gap-2 w-full rounded-2xl border ${TYPE_BG[item.type]} mt-10 px-4 py-3 transition-transform duration-300 ease-in-out hover:scale-105`}
                        type="button" onClick={() => {
                            const isEditing = Boolean(onRemove)
                            onConfirm({
                                ...item,
                                status,
                                score,
                                updatedAt: new Date().toISOString(),
                            })
                            showToast({
                                kind: isEditing ? 'updated' : 'added',
                                type: item.type,
                                message: isEditing
                                    ? `Updated "${item.title}"`
                                    : `Added to ${MEDIA_STATUS_LABELS[status]}`,
                            })
                            onClose()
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