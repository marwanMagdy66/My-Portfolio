// Generates the seamless contour-map background used across the site.
// Run with: npm run generate:topo (needs ffmpeg for the relief image)
import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'

const W = 1600, H = 1000, STEP = 10
const COLS = W / STEP, ROWS = H / STEP
let seed = 11
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

// Periodic value noise, so the tile repeats without a seam.
function layer(nx, ny) {
  const grid = Array.from({ length: ny }, () => Array.from({ length: nx }, rand))
  const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10)
  return (u, v) => {
    const x = u * nx, y = v * ny
    const x0 = Math.floor(x), y0 = Math.floor(y)
    const fx = smooth(x - x0), fy = smooth(y - y0)
    const g = (i, j) => grid[((j % ny) + ny) % ny][((i % nx) + nx) % nx]
    const a = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * fx
    const b = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * fx
    return a + (b - a) * fy
  }
}
const l1 = layer(8, 5), l2 = layer(17, 11), l3 = layer(32, 20)
const height = (c, r) => l1(c / COLS, r / ROWS) * 0.52 + l2(c / COLS, r / ROWS) * 0.36 + l3(c / COLS, r / ROWS) * 0.12
const field = Array.from({ length: ROWS + 1 }, (_, r) => Array.from({ length: COLS + 1 }, (_, c) => height(c, r)))

function contour(level) {
  const links = new Map(), pts = new Map()
  const link = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) links.set(p, [...(links.get(p) ?? []), q]) }
  const edge = (c1, r1, c2, r2) => {
    const key = `${c1},${r1},${c2},${r2}`
    const a = field[r1][c1], b = field[r2][c2], t = (level - a) / (b - a)
    pts.set(key, [(c1 + (c2 - c1) * t) * STEP, (r1 + (r2 - r1) * t) * STEP])
    return key
  }
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const up = (cc, rr) => field[rr][cc] > level
    const tl = up(c, r), tr = up(c + 1, r), br = up(c + 1, r + 1), bl = up(c, r + 1)
    const e = []
    if (tl !== tr) e.push(edge(c, r, c + 1, r))
    if (tr !== br) e.push(edge(c + 1, r, c + 1, r + 1))
    if (bl !== br) e.push(edge(c, r + 1, c + 1, r + 1))
    if (tl !== bl) e.push(edge(c, r, c, r + 1))
    for (let i = 0; i + 1 < e.length; i += 2) link(e[i], e[i + 1])
  }
  const seen = new Set(), out = []
  const walk = (start) => {
    const line = []
    let cur = start
    while (cur && !seen.has(cur)) { seen.add(cur); line.push(pts.get(cur)); cur = links.get(cur).find((n) => !seen.has(n)) }
    const closed = line.length > 3 && links.get(start).length === 2
    if (line.length > 5) out.push([line, closed])
  }
  for (const [k, n] of links) if (n.length === 1) walk(k)
  for (const k of links.keys()) if (!seen.has(k)) walk(k)
  return out
}
const n = (v) => Math.round(v)
function toPath([line, closed]) {
  const p = closed ? [...line, line[0]] : line
  let d = `M${n(p[0][0])} ${n(p[0][1])}`
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2
    d += `Q${n(p[i][0])} ${n(p[i][1])} ${n(mx)} ${n(my)}`
  }
  const last = p[p.length - 1]
  return d + `L${n(last[0])} ${n(last[1])}`
}
const d = [0.39, 0.5, 0.61].flatMap(contour).map(toPath).join('')
const svg = (color, opacity) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.3" d="${d}"/></svg>`
writeFileSync('src/assets/images/topo-ink.svg', svg('#171226', 0.24))
writeFileSync('src/assets/images/topo-violet.svg', svg('#8a6cff', 0.34))

// Soft relief shading, as a tiny grayscale map that the browser scales up.
const rw = 320, rh = 200, px = Buffer.alloc(rw * rh)
const h2 = (x, y) => height((x / rw) * COLS, (y / rh) * ROWS)
for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) {
  const s = (h2(x + 1.5, y + 1.5) - h2(x - 1.5, y - 1.5)) * 900
  px[y * rw + x] = Math.max(0, Math.min(255, 128 - s))
}
writeFileSync('src/assets/images/relief.pgm', Buffer.concat([Buffer.from(`P5 ${rw} ${rh} 255\n`), px]))
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'src/assets/images/relief.pgm', '-quality', '80', 'src/assets/images/relief.webp'])
rmSync('src/assets/images/relief.pgm')
