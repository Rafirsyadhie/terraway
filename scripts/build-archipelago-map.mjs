// Builds public/maps/archipelago.svg: the outline of Indonesia (and, fainter, its neighbours) drawn in the site's own
// projection, used by the overview map, the article location maps and the map closing panel.
// Source: Natural Earth 1:10m Admin 0 countries (public domain), downloaded separately:
//   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
//   node scripts/build-archipelago-map.mjs path/to/ne_10m_admin_0_countries.geojson
// The projection constants must match src/lib/archipelago.ts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const [source] = process.argv.slice(2)
if (!source) throw new Error('Pass the path to ne_10m_admin_0_countries.geojson')

// Equirectangular is fine this close to the equator (cos 7° = 0.99).
const LON0 = 94.2
const LAT0 = 7.2
const LON1 = 141.6
const LAT1 = -11.6
const K = 20 // map units per degree
const W = Math.round((LON1 - LON0) * K)
const H = Math.round((LAT0 - LAT1) * K)

const INDONESIA = 'IDN'
const NEIGHBOURS = ['MYS', 'BRN', 'TLS', 'PNG', 'PHL', 'SGP', 'AUS']

// Destination anchors (lat, lng): small islands near these are kept even when tiny, so Banda and Padar exist.
const anchors = [
  [-0.5625, 130.2736], [-8.6537, 119.5847], [-8.7686, 120.2846], [-8.4115, 116.4573], [-9.776, 120.267],
  [-7.9425, 112.953], [-2.969, 119.898], [-5.466, 123.763], [-2.756, 111.946], [3.5528, 98.1197],
  [2.6667, 98.8542], [-4.5253, 129.8963],
]

const project = ([lng, lat]) => [(lng - LON0) * K, (LAT0 - lat) * K]

// Clip a ring to a rectangle (Sutherland-Hodgman). The box is a little larger than the view so cut edges stay hidden.
const M = 1.5 * K
const box = { x0: -M, y0: -M, x1: W + M, y1: H + M }
function clip(ring) {
  const edges = [
    (p) => p[0] >= box.x0, (p) => p[0] <= box.x1, (p) => p[1] >= box.y0, (p) => p[1] <= box.y1,
  ]
  const cross = [
    (a, b) => [box.x0, a[1] + ((b[1] - a[1]) * (box.x0 - a[0])) / (b[0] - a[0])],
    (a, b) => [box.x1, a[1] + ((b[1] - a[1]) * (box.x1 - a[0])) / (b[0] - a[0])],
    (a, b) => [a[0] + ((b[0] - a[0]) * (box.y0 - a[1])) / (b[1] - a[1]), box.y0],
    (a, b) => [a[0] + ((b[0] - a[0]) * (box.y1 - a[1])) / (b[1] - a[1]), box.y1],
  ]
  let out = ring
  for (let e = 0; e < 4 && out.length; e++) {
    const input = out
    out = []
    for (let i = 0; i < input.length; i++) {
      const cur = input[i]
      const prev = input[(i + input.length - 1) % input.length]
      const inCur = edges[e](cur)
      const inPrev = edges[e](prev)
      if (inCur) {
        if (!inPrev) out.push(cross[e](prev, cur))
        out.push(cur)
      } else if (inPrev) out.push(cross[e](prev, cur))
    }
  }
  return out
}

// Douglas-Peucker on a closed ring: split at the point farthest from the start, simplify each half.
function simplify(ring, tol) {
  if (ring.length < 5) return ring
  let k = 1
  let far = 0
  for (let i = 1; i < ring.length; i++) {
    const d = Math.hypot(ring[i][0] - ring[0][0], ring[i][1] - ring[0][1])
    if (d > far) (far = d), (k = i)
  }
  const a = simplifyOpen(ring.slice(0, k + 1), tol)
  const b = simplifyOpen([...ring.slice(k), ring[0]], tol)
  return [...a.slice(0, -1), ...b.slice(0, -1)]
}

function simplifyOpen(points, tol) {
  if (points.length < 3) return points
  const keep = new Uint8Array(points.length)
  keep[0] = keep[points.length - 1] = 1
  const stack = [[0, points.length - 1]]
  while (stack.length) {
    const [a, b] = stack.pop()
    const [ax, ay] = points[a]
    const [bx, by] = points[b]
    const dx = bx - ax
    const dy = by - ay
    const len = Math.hypot(dx, dy) || 1
    let max = 0
    let idx = -1
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / len
      if (d > max) (max = d), (idx = i)
    }
    if (max > tol && idx > 0) {
      keep[idx] = 1
      stack.push([a, idx], [idx, b])
    }
  }
  return points.filter((_, i) => keep[i])
}

const area = (r) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2)
const centroid = (r) => r.reduce((c, p) => [c[0] + p[0] / r.length, c[1] + p[1] / r.length], [0, 0])
const anchorXY = anchors.map(([lat, lng]) => project([lng, lat]))
const nearAnchor = (c) => anchorXY.some((a) => Math.hypot(a[0] - c[0], a[1] - c[1]) < 0.7 * K)

const fmt = (n) => (Math.round(n * 10) / 10).toString()
function ringsToPath(rings) {
  return rings
    .map((r) => {
      let d = `M${fmt(r[0][0])} ${fmt(r[0][1])}`
      let [px, py] = r[0]
      for (let i = 1; i < r.length; i++) {
        // relative commands keep the numbers short
        d += `l${fmt(r[i][0] - px)} ${fmt(r[i][1] - py)}`
        px += Math.round((r[i][0] - px) * 10) / 10
        py += Math.round((r[i][1] - py) * 10) / 10
      }
      return d + 'z'
    })
    .join('')
}

const geo = JSON.parse(readFileSync(source, 'utf8'))
function build(codes, { tol, minArea, minAreaNear }) {
  const rings = []
  for (const f of geo.features) {
    if (!codes.includes(f.properties.ADM0_A3)) continue
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
    for (const poly of polys) {
      const outer = poly[0] // holes (lakes) are dropped: at this scale they read as noise
      const projected = clip(outer.map(project))
      if (projected.length < 3) continue
      const a = area(projected)
      if (a < (nearAnchor(centroid(projected)) ? minAreaNear : minArea)) continue
      const s = simplify(projected, tol)
      if (s.length >= 3) rings.push(s)
    }
  }
  return rings
}

const indonesia = build([INDONESIA], { tol: 0.28, minArea: 0.35, minAreaNear: 0.012 })
const neighbours = build(NEIGHBOURS, { tol: 0.45, minArea: 1.2, minAreaNear: 1.2 })

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<!-- Natural Earth 1:10m (public domain), simplified for TERRAWAY. Equirectangular, ${K} units per degree from ${LON0}E ${LAT0}N. -->
<g id="neighbours"><path d="${ringsToPath(neighbours)}"/></g>
<g id="indonesia"><path d="${ringsToPath(indonesia)}"/></g>
</svg>
`
const out = path.resolve(import.meta.dirname, '..', 'public', 'maps', 'archipelago.svg')
mkdirSync(path.dirname(out), { recursive: true })
writeFileSync(out, svg)
console.log(`${indonesia.length} Indonesian rings, ${neighbours.length} neighbouring rings, ${(svg.length / 1024).toFixed(1)} KB -> public/maps/archipelago.svg (${W}x${H})`)
