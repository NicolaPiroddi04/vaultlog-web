import type { MediaType } from '../types/media'

export const TYPE_BG: Record<MediaType, string> = {
    game: "bg-vault-games text-black",
    movie: "bg-vault-movies text-black",
    manga: "bg-vault-manga text-black",
}

export const TYPE_BORDER: Record<MediaType, string> = {
    game: "border-vault-games",
    movie: "border-vault-movies",
    manga: "border-vault-manga",
}

export const TYPE_GRADIENT: Record<MediaType, string> = {
  game: 'bg-radial-[at_50%_0%] from-vault-games/25 via-vault-games/5 to-transparent to-70%',
  movie: 'bg-radial-[at_50%_0%] from-vault-movies/25 via-vault-movies/5 to-transparent to-70%',
  manga: 'bg-radial-[at_50%_0%] from-vault-manga/25 via-vault-manga/5 to-transparent to-70%',
}
