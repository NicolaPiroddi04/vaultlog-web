import { useRef, useState } from 'react'

interface CircularScoreSliderProps {
  value: number | null
  onChange: (newScore: number | null) => void
}

function getScoreColor(score: number | null): string {
  if (score === null) return '#52525b' // zinc-600 (N/D)
  if (score >= 85) return '#34d399'    // emerald-400 
  if (score >= 70) return '#a3e635'    // lime-400 
  if (score >= 55) return '#facc15'     //yellow-400
  if (score >= 40) return '#fb923c'     // orange-400 
  return '#ef4444'                     // red-500 
}

export default function CircularScoreSlider({ value, onChange }: CircularScoreSliderProps) {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const width = 220
  const strokeWidth = 14
  const padding = 14
  const radius = (width - padding * 2) / 2
  const centerX = width / 2
  const centerY = radius + padding
  const height = centerY + 18 // Spazio extra in basso per la maniglia a 0 e 100

  const halfCircumference = Math.PI * radius
  const displayScore = value ?? 0
  const strokeDashoffset = halfCircumference - (displayScore / 100) * halfCircumference
  const color = getScoreColor(value)

  // Arco SVG da sinistra (ore 9) a destra (ore 3) passando per l'alto
  const startX = centerX - radius
  const endX = centerX + radius
  const arcPath = `M ${startX} ${centerY} A ${radius} ${radius} 0 0 1 ${endX} ${centerY}`

  function updateScoreFromPointer(clientX: number, clientY: number) {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const svgCenterX = rect.left + rect.width / 2
    // Proporziona centerY nel caso l'SVG venga ridimensionato dal CSS
    const svgCenterY = rect.top + (centerY / height) * rect.height

    const dx = clientX - svgCenterX
    const dy = clientY - svgCenterY

    // atan2 restituisce da -PI (sinistra) a 0 (destra) nella metà superiore
    let angleDeg = Math.atan2(dy, dx) * (180 / Math.PI)

    // Se il cursore scende sotto la linea orizzontale (dy > 0), blocca a 0 (sinistra) o 100 (destra)
    if (angleDeg > 0) {
      angleDeg = dx < 0 ? -180 : 0
    }

    const progress = (angleDeg + 180) / 180
    const nextScore = Math.min(100, Math.max(0, Math.round(progress * 100)))
    onChange(nextScore)
  }

  // Posizione (x, y) del pallino-maniglia lungo il semicerchio (-180° = sinistra, 0° = destra)
  const handleAngleRad = ((displayScore / 100) * 180 - 180) * (Math.PI / 180)
  const handleX = centerX + radius * Math.cos(handleAngleRad)
  const handleY = centerY + radius * Math.sin(handleAngleRad)

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-56 cursor-pointer touch-none overflow-visible"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setIsDragging(true)
          updateScoreFromPointer(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => {
          if (!isDragging) return
          updateScoreFromPointer(e.clientX, e.clientY)
        }}
        onPointerUp={() => setIsDragging(false)}
      >
        {/* Traccia grigia di sfondo */}
        <path
          d={arcPath}
          fill="transparent"
          stroke="#27272a"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Arco colorato del voto */}
        <path
          d={arcPath}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={halfCircumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-colors duration-150"
        />

        {/* Pallino maniglia trascinabile */}
        <circle
          cx={handleX}
          cy={handleY}
          r={strokeWidth * 0.65}
          fill="#fafafa"
          stroke={color}
          strokeWidth={3}
        />

        {/* Numero centrale sotto l'arco */}
        <text
          x={centerX}
          y={centerY - 10}
          textAnchor="middle"
          className="fill-zinc-100 text-4xl font-bold"
        >
          {value === null ? '—' : value}
        </text>
      </svg>

       <button
        type="button"
        onClick={() => onChange(null)}
        disabled={value === null}
        className={`text-xs text-zinc-400 underline hover:text-zinc-200 ${
          value === null ? 'invisible pointer-events-none' : ''
        }`}
      >
        Remove score (N/D)
      </button>
    </div>
  )
}