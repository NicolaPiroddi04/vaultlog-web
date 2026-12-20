import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { MEDIA_STATUS_LABELS, type MediaEntry, type MovieEntry } from "../types/media";
import { fetchMovieDetails } from "../services/tmdbService";
import { BookmarkPlus, BookmarkCheck, ArrowLeft, BuildingComplex, Users, Clock, ListOrdered, Info } from 'lucide-react';
import { CiMobile2 } from "react-icons/ci";
import { BsNintendoSwitch, BsPcDisplay } from "react-icons/bs";
import { FaPlaystation, FaXbox } from "react-icons/fa";
import LogMenu from "../components/LogMenu";
import { TYPE_BG } from '../constants/mediaStyles'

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
    const [movieDetails, setMovieDetails] = useState<{
        director?: string
        screenwriter?: string
        videos?: string
        duration?: number
    }>({})

    const itemPreview = (location.state as { previewItem?: MediaEntry } | null)?.previewItem
    const itemSaved = mediaList.find((media) => media.id === id)
    const [fallbackItem] = useState<MediaEntry | undefined>(() => itemSaved ?? itemPreview)

    const baseItem = itemSaved ?? fallbackItem
    const isInLibrary = Boolean(itemSaved)

    useEffect(() => {
        if (!baseItem || baseItem.type !== "movie") return
        if (baseItem.director && baseItem.screenwriter && baseItem.videos) return

        let ignore = false
        fetchMovieDetails(baseItem.id).then((details) => {
            if (!ignore) setMovieDetails(details)
        })

        return () => {
            ignore = true
        }
    }, [baseItem])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    function formatReleaseDate(timestamp?: number) {
        if (!timestamp) return "N/D"
        return new Date(timestamp).toLocaleDateString("en-EN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
    }

    function formatDuration(duration?: number) {
        if (!duration) return "N/D"
        const h = Math.floor(duration / 60)
        const m = duration % 60
        if (h === 0) return `${m}m`
        if (m === 0) return `${h}h`
        return `${h}h ${m}m`
    }

    if (!baseItem) {
        return (
            <div className="space-y-4">
                <p className="text-zinc-400">Media Not Found</p>
                <button onClick={() => navigate(-1)} className="text-sm text-zinc-200 underline cursor-pointer">
                    Go Back
                </button>
            </div>
        )
    }

    const item: MediaEntry =
        baseItem.type === "movie"
            ? ({
                ...baseItem,
                director: baseItem.director ?? movieDetails.director,
                screenwriter: baseItem.screenwriter ?? movieDetails.screenwriter,
                videos: baseItem.videos ?? movieDetails.videos,
                duration: baseItem.duration ?? movieDetails.duration,
            } satisfies MovieEntry)
            : baseItem

    const backdropSrc = item.bannerUrl || item.coverUrl
    const isFallbackBlur = !item.bannerUrl
    const trailerUrl = item.type === "game" || item.type === "movie" ? item.videos : undefined

    return (
        <section>
            <div className="relative -mx-4 -mt-6 overflow-hidden sm:-mx-6 lg:-mx-8">
                <div className="relative h-72 w-full sm:h-80 md:h-96">
                    <img
                        src={backdropSrc}
                        alt=""
                        className={`h-full w-full object-cover object-center ${isFallbackBlur ? "scale-110 opacity-35 blur-2xl" : "opacity-55"
                            }`}
                    />

                    {/* Sfumatura verticale (dissolve nel background della pagina) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />

                    {/* Sfumatura laterale (ammorbidisce i bordi destra/sinistra) */}
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-transparent to-zinc-950/90" />

                    {/* Pulsante Indietro in sovrimpressione */}
                    <div className="absolute left-4 top-4 z-20 sm:left-6 lg:left-8">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center cursor-pointer gap-2 rounded-full border border-white/10 bg-zinc-950/60 px-3.5 py-1.5 text-zinc-200 backdrop-blur-md transition hover:bg-zinc-900"
                        >
                            <ArrowLeft />
                            <span>Back</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Layout: 1 colonna su mobile, 2 colonne su desktop */}
            <div className="relative z-10 mx-auto -mt-56 md:-mt-60 max-w-6xl px-4 pb-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-[300px_1fr]">
                {/* Copertina: più piccola e centrata su mobile, piena colonna su desktop */}
                <img
                    src={item.coverUrl}
                    alt={item.title}
                    className="mx-auto w-44 sm:w-52 md:mx-0 md:w-full rounded-xl border border-zinc-800 object-cover shadow-lg"
                />

                {/* Colonna info: ordine originale, sempre allineata a sinistra */}
                <div className="flex flex-col items-start text-left gap-4">
                    <div>
                        <span className="font-[100] text-zinc-300">
                            {formatReleaseDate(item.releaseDate)}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 md:mb-2">
                        {item.title}
                    </h1>

                    {item.genres && (
                        <div className="flex flex-wrap justify-start gap-2 md:mb-2">
                            {item.genres.split(",").map((genre) => (
                                <div key={genre} className="rounded-full bg-zinc-800 border border-zinc-600 px-4 py-1 text-sm md:text-base">
                                    {genre.trim()}
                                </div>
                            ))}
                        </div>
                    )}

                    {item.type === "game" && item.platform && (() => {
                        const p = item.platform.toLowerCase()
                        return (
                            <div className="flex flex-wrap items-center justify-start gap-2 text-zinc-400 md:mb-2">
                                {(p.includes("playstation") || p.includes("ps")) && (
                                    <div className="p-1.5 rounded-md bg-[#133F80] text-zinc-100">
                                        <FaPlaystation className="size-6" title="PlayStation" />
                                    </div>
                                )}
                                {p.includes("xbox") && (
                                    <div className="p-1.5 rounded-md bg-[#107C10] text-zinc-100">
                                        <FaXbox className="size-6" title="Xbox" />
                                    </div>
                                )}
                                {(p.includes("switch") || p.includes("nintendo")) && (
                                    <div className="p-1.5 rounded-md bg-[#E60012] text-zinc-100">
                                        <BsNintendoSwitch className="size-6" title="Nintendo Switch" />
                                    </div>
                                )}
                                {(p.includes("pc") || p.includes("windows") || p.includes("steam") || p.includes("mac")) && (
                                    <div className="p-1.5 rounded-md bg-[#797979] text-zinc-100">
                                        <BsPcDisplay className="size-6" title="PC" />
                                    </div>
                                )}
                                {(p.includes("ios") || p.includes("android") || p.includes("apple")) && (
                                    <div className="p-1.5 rounded-md bg-[#595959] text-zinc-100">
                                        <CiMobile2 className="size-6" title="Mobile" />
                                    </div>
                                )}
                            </div>
                        )
                    })()}

                    {/* Metadati Giochi */}
                    {item.type === "game" && item.publisher && (
                        <div className="flex gap-2">
                            <BuildingComplex />
                            <span className="font-bold">Publisher:</span>
                            <span className="font-[350]">{item.publisher}</span>
                        </div>
                    )}

                    {item.type === "game" && item.developer && (
                        <div className="flex gap-2">
                            <Users />
                            <span className="font-bold">Developer:</span>
                            <span className="font-[350]">{item.developer}</span>
                        </div>
                    )}

                    {/* Metadati Film */}
                    {item.type === "movie" && item.duration && (
                        <div className="flex items-center gap-2">
                            <Clock />
                            <span className="font-bold">Duration:</span>
                            <span className="font-[350]">{formatDuration(item.duration)}</span>
                        </div>
                    )}

                    {item.type === "movie" && item.director && (
                        <div className="flex gap-2">
                            <Users />
                            <span className="font-bold">Director:</span>
                            <span className="font-[350]">{item.director}</span>
                        </div>
                    )}

                    {item.type === "movie" && item.screenwriter && (
                        <div className="flex gap-2">
                            <BuildingComplex />
                            <span className="font-bold">Screenwriter:</span>
                            <span className="font-[350]">{item.screenwriter}</span>
                        </div>
                    )}

                    {/* Metadati Manga */}
                    {item.type === "manga" && item.chapters && (
                        <div className="flex items-center gap-2">
                            <ListOrdered />
                            <span className="font-bold">Chapters:</span>
                            <span className="font-[350]">{item.chapters}</span>
                        </div>
                    )}

                    {item.type === "manga" && item.writeStatus && (
                        <div className="flex gap-2">
                            <Info />
                            <span className="font-bold">Status:</span>
                            <span className="font-[350]">{item.writeStatus}</span>
                        </div>
                    )}

                    {item.type === "manga" && item.author && (
                        <div className="flex gap-2">
                            <Users />
                            <span className="font-bold">Author:</span>
                            <span className="font-[350]">{item.author}</span>
                        </div>
                    )}

                    <button
                        onClick={() => setIsStatusModalOpen(true)}
                        className={`flex w-fit mx-auto md:mx-0 md:inline-flex items-center gap-2 rounded-lg border ${TYPE_BG[item.type]} cursor-pointer px-5 py-2.5 my-2 md:my-4 font-medium transition-transform duration-300 ease-in-out hover:scale-105`}
                    >
                        {isInLibrary ? (
                            <>
                                <BookmarkCheck />
                                <span>{MEDIA_STATUS_LABELS[item.status]}</span>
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

            {item.about && (
                <div className="mx-auto max-w-6xl my-8 md:my-10 border rounded-xl bg-zinc-900 border-zinc-800 p-4 text-left">
                    <div className="font-bold text-xl mb-2">About</div>
                    <span className="font-[350] whitespace-pre-line">{item.about}</span>
                </div>
            )}

            {trailerUrl && (
                <div className="mx-auto max-w-6xl border rounded-xl bg-zinc-900 border-zinc-800 p-4 text-left">
                    <div className="font-bold text-xl mb-3">Trailer</div>
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                        <iframe
                            src={trailerUrl}
                            title={`${item.title} trailer`}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}

            {isStatusModalOpen && (
                isInLibrary ? (
                    <LogMenu item={item} onConfirm={onUpdateMedia} onClose={() => setIsStatusModalOpen(false)} onRemove={onRemoveMedia} />
                ) : (
                    <LogMenu item={item} onConfirm={onAddMedia} onClose={() => setIsStatusModalOpen(false)} />
                )
            )}
        </section>
    )
}
