// src/components/HorizontalCarousel.tsx
interface HorizontalCarouselProps {
  children: React.ReactNode
}

export function HorizontalCarousel({ children }: HorizontalCarouselProps) {
  return (
    <div
      className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory
        [scrollbar-width:thin] [scrollbar-color:#3d3d3d_transparent]
        [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:h-1.5
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-zinc-850
        hover:[&::-webkit-scrollbar-thumb]:bg-zinc-800
        lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0"
    >
      {children}
    </div>
  )
}
