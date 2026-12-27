import { design, retailEnvelope, replaced, retailIds } from '../public/island/design.js'
// Pre-index OSM geometry, not photos. Shared with both the simulator and CI tests.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { makeMap, contains, toWorld } from '../public/map.js'
import { local } from '../public/avenue.js'

const read = (name) => JSON.parse(readFileSync('public/assets/' + name + '.json'))
const map = makeMap(read('waikiki')),
  street = read('streets')
const light = readFileSync('previews/island/sky.raw')
if (light.length !== 2048 ** 2) throw Error('Bake the 2048px sky field first')
const tile = new Map(),
  counts = {}
function add(type, x, z, ...args) {
  const i = Math.floor(x / 80),
    j = Math.floor(z / 80)
  if (i < -7 || i > 7 || j < -8 || j > 6) return
  const key = i + '_' + j
  if (!tile.has(key)) tile.set(key, [])
  tile
    .get(key)
    .push([type, x, z, ...args].map((v) => (typeof v === 'number' ? Math.round(v * 10000) / 10000 : v)))
  counts[type] = (counts[type] || 0) + 1
}
const barriers = []
for (const { id, p, holes, h, n } of map.buildings.map(retailEnvelope)) {
  if (!p.length || replaced({ id, h }) || (id === 1112613120 && h === 40)) continue
  const classic = id === 61759072 || (id === 49427658 && n === 7)
  for (let i = 0; i < p.length; i++) {
    const [x, z] = p[i],
      [a, b] = p[(i + 1) % p.length],
      w = Math.hypot(a - x, b - z)
    if (w < 2.8 || Math.abs(x) > 770 || Math.abs(z) > 810) continue
    if (
      (id === 14905727 && holes.length && (i === 2 || i === 3)) ||
      (id === 49427773 && (h > 40 ? [1, 2, 3].includes(i) : [1, 7].includes(i)))
    )
      continue
    if (w > 5 && h > 6) barriers.push([x, z, a, b, 2 + h])
    if (n < 3 || h < 8 || w < 5 || id === 14905727 || retailIds.has(id)) continue
    const dx = (a - x) / w,
      dz = (b - z) / w
    const sign = contains(p, (x + a) / 2 - dz * 0.08, (z + b) / 2 + dx * 0.08) ? -1 : 1
    const angle = Math.atan2(-sign * dz, sign * dx)
    const bays = Math.max(1, Math.round(w / (classic ? 3.25 : 4.1)))
    for (let col = 0; col < bays; col += 4) {
      const span = Math.min(bays - col, 4),
        mid = ((col + span / 2) * w) / bays
      const u = x + mid * dx,
        v = z + mid * dz
      if (map.roof(u - dz * sign * 0.82, v + dx * sign * 0.82) >= h + 1.95) continue
      add(
        'wall',
        u,
        v,
        angle,
        w / bays,
        span,
        h,
        n,
        classic ? (id === 61759072 ? 2 : 1) : 0,
        id % 7,
        design({ id, n, h }),
      )
    }
  }
}
const koaMarket = map.buildings.find((b) => b.id === 49428682).p
for (const [x, z, angle, w, name, t, h] of street.fronts) {
  if (Math.abs(angle + 0.7367) < 0.001 && Math.hypot(x - 99.65, z + 275.2) < 10) continue
  // The four faces of the Koa ABC store are built together in abcMarkets.js.
  if (!name && contains(koaMarket, x - 0.3 * Math.sin(angle), z - 0.3 * Math.cos(angle))) continue
  if (w > 3.1 && h >= 3) add('shop', x, z, angle, w, t, h, !!name)
}
for (const [w, line, name] of map.roads) {
  if (w < 5) continue
  for (let j = 1; j < line.length; j++) {
    const [x, z] = line[j - 1],
      [a, b] = line[j],
      l = Math.hypot(a - x, b - z)
    if (l < 6) continue
    const angle = -Math.atan2(b - z, a - x),
      dx = (a - x) / l,
      dz = (b - z) / l
    for (let t = 5; t < l - 1; t += 18.5) {
      const u = x + t * dx,
        v = z + t * dz
      if (map.distance(u, v) > -15 || Math.abs(u) > 630 || Math.abs(v) > 680) continue
      const [s] = local(u, v)
      if (name === 'Kalākaua Avenue' && s > -60 && s < 42) continue
      if (street.junctions.some(([a, b]) => Math.hypot(a - u, b - v) < 4)) continue
      add('road', u, v, angle, w)
    }
  }
}
for (const [x, z, a, w] of street.junctions) {
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.52) * Math.sin(a),
      v = z + s * (w / 2 + 0.52) * Math.cos(a)
    if (!map.blocked(u, v) && map.clearOfRoad(u, v)) add('button', u, v, a)
  }
}
for (const [x, z, isPalm] of map.trees) {
  if (map.blocked(x, z) || !map.clearOfRoad(x, z) || map.distance(x, z) > -17) continue
  const [s, t] = local(x, z)
  if (Math.abs(t) < 17 && Math.abs(s) < 300) continue
  add('garden', x, z, isPalm ? 1 : 0.74)
}
for (let i = 1; i < map.canal.length; i++) {
  const [x, z] = map.canal[i - 1],
    [a, b] = map.canal[i],
    d = Math.hypot(a - x, b - z)
  if (d < 26) continue
  const count = Math.ceil(d / 4.9)
  for (let k = 0; k < count; k++) {
    const f = (k + 0.5) / count
    add('bank', x + (a - x) * f, z + (b - z) * f, -Math.atan2(b - z, a - x), d / count, b < z)
  }
}
for (let u = -366; u < 570; u += 7.46) {
  const shore = map.beach(u),
    a = -0.6435 - Math.atan2(map.beach(u + 2) - map.beach(u - 2), 4)
  for (const d of [1.5, 5.1, 13, 19.3]) {
    const [x, z] = toWorld(u, shore - d)
    if (!map.blocked(x, z) && map.clearOfRoad(x, z)) add('sand', x, z, a, d)
  }
}
mkdirSync('public/island/tiles', { recursive: true })
const keys = []
for (let j = -8; j <= 6; j++)
  for (let i = -7; i <= 7; i++) {
    const key = i + '_' + j,
      features = tile.get(key) || []
    const sky = Buffer.alloc(128 * 128)
    for (let k = 0; k < 128; k++) {
      const start = ((j + 8) * 128 + k) * 2048 + (i + 8) * 128
      light.copy(sky, k * 128, start, start + 128)
    }
    if (!features.length && sky.every((n) => n > 238)) continue
    const body = Buffer.concat([sky, Buffer.from(JSON.stringify(features))])
    writeFileSync('public/island/tiles/' + key + '.bin', gzipSync(body, { level: 9 }))
    keys.push(key)
  }
const coarse = Buffer.alloc(512 ** 2)
for (let i = 0; i < coarse.length; i++) {
  const offset = Math.floor(i / 512) * 8192 + (i % 512) * 4
  let sum = 0
  for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) sum += light[offset + j * 2048 + k]
  coarse[i] = Math.round(sum / 16)
}
writeFileSync(
  'public/island/base.bin',
  gzipSync(Buffer.concat([coarse, Buffer.from(JSON.stringify({ keys, barriers }))])),
)
console.log(keys.length, 'tiles', barriers.length, 'blockers', counts)
