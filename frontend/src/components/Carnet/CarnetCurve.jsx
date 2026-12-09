import { useEffect, useRef, useState } from 'react'
import { SCORE_THRESHOLDS } from '@/lib/quizInsights'

// Le score minimum possible est 20 (8 réponses à 1 point sur 5) : l'axe part de là.
const MIN = 20
const MAX = 100
const HEIGHT = 260
const WIDE = 520

// Courbe de suivi : un point par rendez-vous, sur les zones de qualification du produit.
// Dessinée à la taille réelle de son conteneur, pour garder un texte lisible sur mobile.
export default function CarnetCurve({ points, activeIndex = points.length - 1, bandLabels, title, className = '' }) {
  const containerRef = useRef(null)
  const [width, setWidth] = useState(600)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return undefined
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const wide = width >= WIDE
  const pad = { top: 26, right: wide ? 196 : 18, bottom: 34, left: 36 }
  const plotW = width - pad.left - pad.right
  const plotH = HEIGHT - pad.top - pad.bottom
  const inset = 24
  const y = (score) => pad.top + plotH - ((score - MIN) / (MAX - MIN)) * plotH
  const x = (index) =>
    points.length > 1 ? pad.left + inset + (index * (plotW - inset * 2)) / (points.length - 1) : pad.left + plotW / 2
  const labelY = (score) => {
    const above = y(score) - 15
    const crowded = [SCORE_THRESHOLDS.ready, SCORE_THRESHOLDS.potential].some((t) => Math.abs(above - 5 - y(t)) < 10)
    return crowded ? y(score) + 28 : above
  }
  const line = points.map((point, index) => `${x(index)},${y(point.score)}`).join(' ')

  const bands = [
    { key: 'ready', from: SCORE_THRESHOLDS.ready, to: MAX, fill: '#a8d5c2', label: bandLabels?.ready },
    { key: 'potential', from: SCORE_THRESHOLDS.potential, to: SCORE_THRESHOLDS.ready, fill: '#dcece4', label: bandLabels?.potential },
    { key: 'foundations', from: MIN, to: SCORE_THRESHOLDS.potential, fill: '#f4f8f6', label: bandLabels?.foundations }
  ]

  return (
    <figure ref={containerRef} className={`m-0 ${className}`}>
      <svg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} className="block max-w-full" role="img" aria-label={title}>
        <title>{title}</title>
        <g fontFamily="'Alegreya Sans', sans-serif" fill="#2a4763">
          {bands.map((band) => (
            <rect key={band.key} x={pad.left} y={y(band.to)} width={plotW} height={y(band.from) - y(band.to)} fill={band.fill} />
          ))}
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#b5cfc3" />
          <g stroke="#2f7a63" strokeWidth="1.25" strokeDasharray="5 5">
            <line x1={pad.left} x2={pad.left + plotW} y1={y(SCORE_THRESHOLDS.ready)} y2={y(SCORE_THRESHOLDS.ready)} />
            <line x1={pad.left} x2={pad.left + plotW} y1={y(SCORE_THRESHOLDS.potential)} y2={y(SCORE_THRESHOLDS.potential)} />
          </g>
          {points.map((point, index) => (
            <line key={point.label} x1={x(index)} x2={x(index)} y1={pad.top} y2={pad.top + plotH} stroke="#cfe3da" />
          ))}
          {[MIN, SCORE_THRESHOLDS.potential, SCORE_THRESHOLDS.ready, MAX].map((value) => (
            <text key={value} x={pad.left - 8} y={y(value) + 5} textAnchor="end" fontSize="14">
              {value}
            </text>
          ))}
          {wide
            ? bands.map((band) => (
                <text key={band.key} x={pad.left + plotW + 12} y={(y(band.from) + y(band.to)) / 2 + 5} fontSize="15">
                  {band.label}
                </text>
              ))
            : null}
          <polyline points={line} fill="none" stroke="#16324f" strokeWidth="3" strokeLinejoin="round" />
          {points.map((point, index) => {
            const active = index === activeIndex
            return (
              <g key={point.label}>
                <circle cx={x(index)} cy={y(point.score)} r={active ? 9 : 6.5} fill="#16324f" stroke={active ? '#f2c46d' : '#f4f8f6'} strokeWidth={active ? 4 : 3} />
                <text x={x(index)} y={labelY(point.score)} textAnchor="middle" fontSize="16" fontWeight="700" fill="#16324f">
                  {point.score}
                </text>
                <text x={x(index)} y={HEIGHT - 10} textAnchor="middle" fontSize="15" fontWeight={active ? 700 : 400} fill="#16324f">
                  {point.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
      {!wide ? (
        <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base text-carnet-ink-soft">
          {bands.map((band) => (
            <span key={band.key} className="inline-flex items-center gap-2">
              <span className="h-3 w-5 rounded-sm border border-carnet-cover-line" style={{ background: band.fill }} aria-hidden />
              {band.label}
            </span>
          ))}
        </figcaption>
      ) : null}
    </figure>
  )
}
