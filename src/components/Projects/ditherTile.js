// A small tile of an ordered-dither (Bayer 4x4) gradient, as a PNG data URL, for the tabs of
// the cards behind the front one (ProjectStack.module.css uses it as a mask, so the dots take
// the CSS color). The same kind of dither as the rest of the
// page, in pixels of `DITHER_CELL` css pixels. The gradient runs along one axis of the tile;
// across it the tile is only one period of the pattern wide, so it repeats.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]
export const DITHER_CELL = 2

// `length` is the tile's size in css pixels along the gradient; `vertical` says whether that
// is its height (tabs along the top: the gradient runs from `from` at the top to `to` at the
// bottom) or its width (tabs at the side: from `from` at the right edge to `to` at the left
// edge, which is the side of the rectangle). The levels are between 0 (no dots) and 1 (all
// dots); a level above 1 makes the last rows solid, so that the end of the gradient is a plain
// color. The other side of the tile is one period (4 cells).
export function ditherTile(length, vertical, from = 0, to = 1.2) {
  const scale = Math.max(1, Math.round(window.devicePixelRatio || 1))
  const cell = DITHER_CELL * scale
  const steps = Math.max(1, Math.round(length / DITHER_CELL))
  const cols = vertical ? 4 : steps
  const rows = vertical ? steps : 4
  const canvas = document.createElement('canvas')
  canvas.width = cols * cell
  canvas.height = rows * cell
  const context = canvas.getContext('2d')
  if (!context) return ''
  context.fillStyle = '#000'
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const level = vertical ? from + ((to - from) * (y + 0.5)) / steps : to - ((to - from) * (x + 0.5)) / steps
      if (level > (BAYER[y % 4][x % 4] + 0.5) / 16) context.fillRect(x * cell, y * cell, cell, cell)
    }
  }
  return canvas.toDataURL('image/png')
}
