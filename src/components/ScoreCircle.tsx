interface ScoreCircleProps {
    score: number | null;
}

const maxScore : number = 100;

export default function ScoreCircle({ score }: ScoreCircleProps) {
    if (score === null) return null;
  const percentage = Math.min(Math.max((score / maxScore) * 100, 0), 100);

  //Geometria SVG
  const radius = 18; //o 16 forse
  const circumference = 2 * Math.PI * radius; 
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // 3. Scegli il colore in base alla percentuale del voto
  const getColorClass = (pct: number | null) => {
        if (pct === null) return 'text-white'
        if (pct >= 85) return 'text-emerald-400'
        if (pct >= 70) return 'text-lime-400'
        if (pct >= 55) return 'text-yellow-400'
        if (pct >= 40) return 'text-orange-400'
        return 'text-red-500'
    };

    return (
        <div className="absolute top-2 right-2 size-9 rounded-full bg-zinc-950/90 shadow-md">
            <svg className="size-full -rotate-90" viewBox="0 0 40 40">
                {/* Traccia di sfondo del cerchio */}
                <circle
                cx="20"
                cy="20"
                r={radius}
                fill="transparent"
                stroke="currentColor"
                strokeWidth="3.5"
                className="text-zinc-800"
                />
                {/* Arco colorato che rappresenta il voto */}
                <circle
                cx="20"
                cy="20"
                r={radius}
                fill="transparent"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className={`${getColorClass(percentage)} transition-all duration-500`}
                />
            </svg>

            {/* Numero centrato al pixel */}
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold leading-none tabular-nums text-zinc-100">
                {score ?? '—'}
            </span>
        </div>
    );
}