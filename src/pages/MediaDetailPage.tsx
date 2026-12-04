import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { MEDIA_STATUS_LABELS, type MediaEntry, type MediaStatus } from "../types/media";
import { useState } from "react";
import { BookmarkPlus, BookmarkCheck } from 'lucide-react';
import CircularScoreSlider from "../components/CircularScoreSlider";

interface MediaDetailPageProps {
    mediaList: MediaEntry[]
    onUpdateMedia: (updated: MediaEntry) => void
}

const STATUS_ORDER: MediaStatus[] = ['completed', 'in_progress', 'backlog', 'paused', 'dropped']

export function MediaDetailPage({ mediaList, onUpdateMedia }: MediaDetailPageProps) {
    const { id } = useParams()

    const navigate = useNavigate()

    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)

    const item = mediaList.find((media) => media.id === id)

    if (!item) {
        return (
            <div className="space-y-4">
                <p className="text-zinc-400">Opera non trovata.</p>
                <button onClick={() => navigate(-1)} className="text-sm text-zinc-200 underline">
                    Torna indietro
                </button>
            </div>
        )
    }

    return (
        <section className="space-y-6">
            {/* Bottone per tornare alla libreria */}
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
            >
                ← Torna alla libreria
            </button>

            {/* Layout a 2 colonne su desktop, 1 colonna su mobile */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[260px_1fr]">
                <img
                    src={item.coverUrl}
                    alt={item.title}
                    className="w-full rounded-xl border border-zinc-800 object-cover shadow-lg"
                />

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold text-zinc-100">{item.title}</h1>
                    <p className="text-zinc-400">Anno: {item.releaseYear ?? 'N/D'}</p>

                    <button
                        onClick={() => setIsStatusModalOpen(true)}
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-sm font-medium text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800"
                    >
                        <BookmarkCheck  className="size-5 text-zinc-400" />
                        <span>Stato: {MEDIA_STATUS_LABELS[item.status]}</span>
                    </button>

                </div>
            </div>

            {isStatusModalOpen && (
                <div
                    onClick={() => setIsStatusModalOpen(false)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl space-y-4"
                    >
                        <h2 className="text-lg font-bold text-zinc-100">Seleziona stato</h2>

                        <div className="flex flex-col gap-2">
                            {STATUS_ORDER.map((status) => {
                                const isActive = item.status === status
                                return (
                                    <button
                                        key={status}
                                        onClick={() => {
                                            onUpdateMedia({
                                                ...item,
                                                status,
                                                updatedAt: new Date().toISOString(),
                                            })
                                        }}
                                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${isActive
                                            ? 'border-zinc-400 bg-zinc-800 text-white'
                                            : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                                            }`}
                                    >   
                                        <span> {MEDIA_STATUS_LABELS[status]}</span>
                                        {isActive && <span className="text-xs text-zinc-300">Attuale</span>}
                                    </button>
                                )
                            })}
                        </div>

                        <CircularScoreSlider value={item.score}
                            onChange={(newScore) => onUpdateMedia({
                                    ...item,
                                    score: newScore,
                                    updatedAt: new Date().toISOString(),
                                })
                            }
                        />

                    </div>
                </div>
            )}

        </section>
    )
}