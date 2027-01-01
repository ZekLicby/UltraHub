import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Play, Square } from 'lucide-react'
import { Box, IconButton } from '../../../components'
import diagrams from '../../../modules/japanese/data/writing/kanjivg.json'
import type { InkStroke } from '../../../modules/japanese/game/writingGame'
import styles from './WritingCell.module.css'

interface CellProps {
  index: number
  character: string
  guide: boolean
  ink: InkStroke[]
  onStroke: (stroke: InkStroke) => void
}

interface Point {
  x: number
  y: number
}

interface ActiveStroke {
  pointer: number
  bounds: DOMRect
  last: Point
  path: string
}

const pathsByCharacter: Record<string, string[]> = diagrams.strokes
const size = 128

function point(event: PointerEvent<SVGSVGElement>, bounds: DOMRect): Point {
  return {
    x: Math.round((event.clientX - bounds.left) / bounds.width * size * 10) / 10,
    y: Math.round((event.clientY - bounds.top) / bounds.height * size * 10) / 10,
  }
}

export function WritingCell({ index, character, guide, ink, onStroke }: CellProps) {
  const paths = pathsByCharacter[character]
  const active = useRef<ActiveStroke | null>(null)
  const [preview, setPreview] = useState('')
  const [step, setStep] = useState<number | null>(null)
  const playing = step !== null && guide

  useEffect(() => {
    if (step === null) return
    const last = step === paths.length - 1
    const timer = window.setTimeout(() => setStep(last ? null : step + 1), last ? 1250 : 800)
    return () => window.clearTimeout(timer)
  }, [step, paths.length])

  const start = (event: PointerEvent<SVGSVGElement>) => {
    if (event.button !== 0 || active.current !== null || !event.isPrimary) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const last = point(event, bounds)
    event.currentTarget.setPointerCapture(event.pointerId)
    setStep(null)
    active.current = { pointer: event.pointerId, bounds, last, path: `M${last.x} ${last.y}` }
  }

  const move = (event: PointerEvent<SVGSVGElement>) => {
    const stroke = active.current
    if (!stroke || stroke.pointer !== event.pointerId) return
    const p = point(event, stroke.bounds)
    if (Math.hypot(p.x - stroke.last.x, p.y - stroke.last.y) < 0.5) return
    stroke.path += ` L${p.x} ${p.y}`
    stroke.last = p
    setPreview(stroke.path)
  }

  const stop = (event: PointerEvent<SVGSVGElement>) => {
    const stroke = active.current
    if (!stroke || stroke.pointer !== event.pointerId) return
    if (event.type === 'pointerup') {
      move(event)
      if (stroke.path.includes('L')) onStroke({ cell: index, path: stroke.path })
    }
    active.current = null
    setPreview('')
  }

  return (
    <Box as="div" className={styles.cell} data-filled={ink.length > 0 || undefined}>
      <svg
        viewBox="0 0 128 128"
        className={styles.pad}
        role="img"
        aria-label={`Quadro ${index + 1}${guide ? ' · ' + character : ''}, ${ink.length === 1 ? '1 traço escrito' : ink.length + ' traços escritos'}`}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
      >
        <path d="M64 0V128M0 64H128" className={styles.axis} />
        {guide && (
          <g transform="translate(9.5 9.5)" className={styles.model} strokeWidth={paths.length > 7 ? 3.5 : 5}>
            {paths.map((d, i) => <path key={i} d={d} />)}
            {playing && paths.slice(0, step + 1).map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength="1"
                className={i === step ? styles.tracing : styles.traced}
              />
            ))}
          </g>
        )}
        <g className={styles.ink} strokeWidth={guide && paths.length > 7 ? 3 : 4} opacity={playing ? 0.15 : 1}>
          {ink.map(({ path }, i) => <path key={i} d={path} />)}
          {preview && <path d={preview} />}
        </g>
      </svg>
      {guide && (
        <IconButton
          size="sm"
          label={`${playing ? 'Parar' : 'Ver'} traços de ${character} no quadro ${index + 1}`}
          title="Ordem dos traços"
          className={styles.play}
          onClick={() => setStep(playing ? null : 0)}
        >
          {playing ? <Square size={12} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </IconButton>
      )}
      {playing && <span className={styles.counter} role="status">{step + 1}/{paths.length}</span>}
    </Box>
  )
}
