export function SearchPage() {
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

      <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center text-sm text-zinc-500">
        Barra di ricerca API (IGDB, OMDb, Jikan) in arrivo nella Fase 3.
      </div>
    </section>
    
  )
}