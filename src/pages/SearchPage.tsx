import { useState, useRef, useEffect } from "react"
import type { MediaType } from "../types/media"
import { Search } from 'lucide-react';
import Card from "../components/Card";
import { MOCK_DISCOVERY, type DiscoverySection } from '../data/mockDiscovery'
import { useNavigate } from "react-router-dom";
import { ArrowRight} from 'lucide-react'


export function SearchPage() {

  const [selectedType, setSelectedType] = useState<MediaType>(() => {
    const lastSection = localStorage.getItem('vaultlog_last_section')
    if (lastSection === '/movies') return 'movie'
    if (lastSection === '/manga') return 'manga'
    return 'game'
  })

  const MEDIA_TYPE_OPTIONS: { value: MediaType; label: string }[] = [
    { value: 'game', label: 'Videogiochi' },
    { value: 'movie', label: 'Film' },
    { value: 'manga', label: 'Manga' },
  ]

  type DiscoverySection = 'popular' | 'top' | 'anticipated'

  const DISCOVERY_SECTIONS: { id: DiscoverySection; label: string }[] = [
    { id: 'popular', label: 'Popolari del momento' },
    { id: 'top', label: 'Più votati di sempre' },
    { id: 'anticipated', label: 'Più attesi' },
  ]

  const activeOption = MEDIA_TYPE_OPTIONS.find((opt) => opt.value === selectedType)
  const [query, setQuery] = useState('')

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const navigate = useNavigate();

  //chiusura del dropdown quando premo fuori
  useEffect(() => {
    if (!isDropdownOpen) return

    function handleClickOutside(event: MouseEvent) {
      //se il click non è dentro dropdownRef, chiudi il menu
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isDropdownOpen])

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Esplora e Aggiungi
        </h1>
        <p className="text-sm text-zinc-400">
          Cerca videogiochi, film o manga e assegnagli un punteggio da 0 a 100.
        </p>
      </div>

      <div className="mx-auto max-w-xl h-12 flex items-center rounded-full border border-zinc-800 bg-zinc-900/80">

        <div ref={dropdownRef} className="relative px-4">
          <button type="button" onClick={() => setIsDropdownOpen(true)}> {activeOption?.label} ▾</button>

          {//dropdown menu 
            isDropdownOpen && (
              <div className="absolute left-0 top-full z-30 mt-3 w-44 rounded-xl border border-zinc-800 bg-zinc-900 p-1.5 shadow-xl">
                {MEDIA_TYPE_OPTIONS.map((option) => (
                  <button key={option.value} type="button" className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors 
                    ${selectedType === option.value ? 'bg-zinc-800 font-medium text-white' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                    }`}
                    onClick={() => { setSelectedType(option.value); setIsDropdownOpen(false) }}>{option.label}</button>
                ))}
              </div>
            )
          }
        </div>


        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Cerca ${activeOption?.label.toLowerCase()}...`}
          className="flex-1 bg-transparent px-4 py-3" />

        <button type="button" className="px-4 flex items-center rounded-r-full"> <Search className="size-5 text-zinc-400" /> </button>
      </div>

      {
        <div className="space-y-6">
          {DISCOVERY_SECTIONS.map((section) => {
            const sectionItems = MOCK_DISCOVERY
              .filter((item) => item.entry.type === selectedType && item.section === section.id)
              .map((item) => item.entry)

              //TODO: aggiungi dopo <StatusIcon className="size-5 text-zinc-400" /> intercambiabile a seconda della sezione
            return (
            <div
              key={status}
              className="group relative overflow-hidden rounded-xl px-4 pb-4 bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-600 transition-colors duration-200">
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_70%)]"/>

              <div className="relative z-10">
                <div className="flex justify-between p-4">
                  <div className="flex items-center gap-2">
                    
                    <span className="font-bold">{section.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <h2 className="font-bold">Vedi Tutto</h2>
                    <ArrowRight className="size-5 text-zinc-400" />
                  </div>
                </div>

                <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4">
                  {sectionItems.map((item) => (
                    <Card key={item.id} item={item} onSelect={() => navigate(`/media/${item.id}`, {state: {previewItem: item}})} />
                  ))}
                </div>
              </div>
            </div>

          )
          })}
        </div>
      }

    </section>

  )
}