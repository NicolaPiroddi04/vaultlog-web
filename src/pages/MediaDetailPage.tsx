import { useLocation, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { MEDIA_STATUS_LABELS, type MediaEntry, type MediaStatus } from "../types/media";
import { useState } from "react";
import { BookmarkPlus, BookmarkCheck } from 'lucide-react';
import LogMenu from "../components/LogMenu";

interface MediaDetailPageProps {
    mediaList: MediaEntry[]
    onUpdateMedia: (updated: MediaEntry) => void
    onAddMedia: (newEntry: MediaEntry) => void
    onRemoveMedia: (removed: string) => void
}

export function MediaDetailPage({ mediaList, onUpdateMedia, onAddMedia, onRemoveMedia }: MediaDetailPageProps) {
    const { id } = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)

    const itemPreview = (location.state as { previewItem?: MediaEntry } | null)?.previewItem
    const itemSaved = mediaList.find((media) => media.id === id)
    const [fallbackItem] = useState<MediaEntry | undefined>(() => itemSaved ?? itemPreview)

    const item = itemSaved ?? fallbackItem
    const isInLibrary = Boolean(itemSaved)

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
                        

                        {
                            isInLibrary ? (
                                <>
                                    <BookmarkCheck  className="size-5 text-zinc-400" />
                                    <span>{MEDIA_STATUS_LABELS[item.status]}</span>
                                </>
                            ) : (
                                <>
                                    <BookmarkPlus  className="size-5 text-zinc-400" />
                                    <span>Add to collection</span>
                                </>
                            )
                        }
                        
                    </button>

                </div>
            </div>

            {isStatusModalOpen && (
                isInLibrary ? (
                <LogMenu item={item} onConfirm={onUpdateMedia} onClose={() => setIsStatusModalOpen(false)} onRemove={onRemoveMedia}/>) :
                ( <LogMenu item={item} onConfirm={onAddMedia} onClose={() => setIsStatusModalOpen(false)}/>)
            )}

        </section>
    )
}