import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import styles from './TwinPerimeter.module.css'

// A loading indicator made of ten dots in a triangle: two bright heads, each with a
// soft tail, chase each other half a lap apart along the triangle's outline; the dot
// in the middle stays dim. The dots are placed on a grid of 7 columns by 4 rows
// (row, column; 4 rows), and their brightness is set every frame without re-rendering.
//
// The shape depends on the sizes: the grid is `size` pixels wide, so its 7 columns are
// narrower than a dot (dotSize), while every row is as tall as a dot. The dots of
// neighboring rows therefore sit closer sideways than they sit apart vertically,
// which makes the triangle upright instead of flat.
const COLUMNS = 7
const BASE_OPACITY = 0.08
const HIGH_OPACITY = 0.94
const CENTER_DIM = 0.2
const TRAIL_SPAN = 3.35

// The dots of the triangle, as [row, column].
const CELLS = [
  [0, 3],
  [1, 2],
  [1, 4],
  [2, 1],
  [2, 3],
  [2, 5],
  [3, 0],
  [3, 2],
  [3, 4],
  [3, 6],
]
// The outline the heads run along (the middle dot is not on it).
const PERIMETER = [
  [0, 3],
  [1, 2],
  [2, 1],
  [3, 0],
  [3, 2],
  [3, 4],
  [3, 6],
  [2, 5],
  [1, 4],
]
const LENGTH = PERIMETER.length
const HALF = LENGTH / 2
const CENTER = '2,3'

const modulo = (n, m) => ((n % m) + m) % m
const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// How far behind a head (at position `s` on the outline) a point on the outline is,
// and the glow that gives: brightest at the head, fading out over the tail.
const glow = (s, index) => {
  const behind = modulo(s - index, LENGTH)
  return BASE_OPACITY + (1 - smoothstep(0, TRAIL_SPAN, behind)) * (HIGH_OPACITY - BASE_OPACITY)
}

// The brightness of one dot at a point of the loop (phase 0..1).
function opacityAt(row, column, phase) {
  if (`${row},${column}` === CENTER) return CENTER_DIM
  const index = PERIMETER.findIndex(([r, c]) => r === row && c === column)
  const first = phase * LENGTH
  const second = modulo(first + HALF, LENGTH)
  return Math.min(HIGH_OPACITY, Math.max(glow(first, index), glow(second, index)))
}

// `size` (the grid's width) and `dotSize` are in pixels; `speed` scales the loop
// (1 = one lap in 1.8 s).
export function TwinPerimeter({ size = 90, dotSize = 17.5, speed = 1.7, ariaLabel = 'Loading', className = '' }) {
  const gap = Math.max(1, Math.floor((size - dotSize * COLUMNS) / (COLUMNS - 1)))
  // The last column's dot reaches past the grid on the right; shift the whole thing back
  // by half of that so that the triangle is centered on its own place.
  const columnWidth = (size - gap * (COLUMNS - 1)) / COLUMNS
  const overhang = (columnWidth + gap) * (COLUMNS - 1) + dotSize - size
  const reducedMotion = usePrefersReducedMotion()
  const dots = useRef([])

  useEffect(() => {
    const paint = (phase) => {
      CELLS.forEach(([row, column], index) => {
        const dot = dots.current[index]
        if (dot) dot.style.opacity = opacityAt(row, column, phase).toFixed(3)
      })
    }
    if (reducedMotion) {
      paint(0.1)
      return undefined
    }
    const cycle = 1800 / speed
    const start = performance.now()
    let frame = 0
    const tick = (now) => {
      paint((((now - start) % cycle) + cycle) % cycle / cycle)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion, speed])

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      className={`${styles.root} ${className}`}
      style={{
        '--dot': `${dotSize}px`,
        width: `${size}px`,
        gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
        gridAutoRows: `${dotSize}px`,
        gap: `${gap}px`,
        transform: `translateX(${-overhang / 2}px)`,
      }}
    >
      {CELLS.map(([row, column], index) => (
        <span
          key={`${row},${column}`}
          ref={(element) => {
            dots.current[index] = element
          }}
          aria-hidden="true"
          className={styles.dot}
          style={{ gridRow: row + 1, gridColumn: column + 1 }}
        />
      ))}
    </div>
  )
}
