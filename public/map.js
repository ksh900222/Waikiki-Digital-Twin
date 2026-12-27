import { clearance } from './clearance.js'
import { inPassage } from './avenue.js'
// Local metres: X east, Z south. Rotated coordinates follow the beach.
export const toWorld = (u, v) => [0.8 * u - 0.6 * v, 0.6 * u + 0.8 * v]
export const along = (x, z) => 0.8 * x + 0.6 * z
export const across = (x, z) => -0.6 * x + 0.8 * z
export const clamp = (a, min, max) => Math.max(min, Math.min(a, max))
export const bounds = [-460, -595, 510, 470]
export function contains(ring, x, z) {
  let inRing = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [c, d] = ring[j]
    if (b > z != d > z && x < ((c - a) * (z - b)) / (d - b) + a) inRing = !inRing
  }
  return inRing
}
export function makeMap(data) {
  const line = [[-18000, -950]]
  for (const [x, z] of data.coast) {
    const u = along(x, z)
    if (u > line.at(-1)[0] + 1 && u < 700 && !(x < -680 && z > -85)) line.push([u, across(x, z)])
  }
  line.push([840, 375], [1050, 565], [1400, 800], [1950, 820], [2800, 1000], [18000, 1000])
  function beach(u) {
    const i = Math.max(
      1,
      line.findIndex((p) => p[0] >= u),
    )
    const [x, y] = line[i - 1],
      [a, b] = line[i]
    return y + ((b - y) * (u - x)) / (a - x) + 0.38 * Math.sin(u * 0.105) + 0.26 * Math.sin(u * 0.245)
  }
  const distance = (x, z) => across(x, z) - beach(along(x, z))
  const floor = (x, z) => clamp(-distance(x, z) * 0.122, -4, 2)
  const grid = new Map()
  const cell = (i, j) => i + 10000 * j
  for (const b of data.buildings) {
    const xs = b.p.map((p) => p[0]),
      zs = b.p.map((p) => p[1])
    for (let i = Math.floor(Math.min(...xs) / 32); i <= Math.floor(Math.max(...xs) / 32); i++)
      for (let j = Math.floor(Math.min(...zs) / 32); j <= Math.floor(Math.max(...zs) / 32); j++) {
        const key = cell(i, j)
        if (!grid.has(key)) grid.set(key, [])
        grid.get(key).push(b)
      }
  }
  function roof(x, z) {
    let h = 0
    for (const b of grid.get(cell(Math.floor(x / 32), Math.floor(z / 32))) || []) {
      if (contains(b.p, x, z) && !b.holes.some((p) => contains(p, x, z))) h = Math.max(h, b.h + 2)
    }
    return h
  }
  const obstacles = new Map()
  function obstruct(x, z, r) {
    for (let i = Math.floor((x - r) / 4); i <= Math.floor((x + r) / 4); i++)
      for (let j = Math.floor((z - r) / 4); j <= Math.floor((z + r) / 4); j++) {
        const k = cell(i, j)
        if (!obstacles.has(k)) obstacles.set(k, [])
        obstacles.get(k).push([x, z, r * r])
      }
  }
  function blocked(x, z) {
    if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return true
    if (z < x - 490 && contains(data.canal, x, z)) return true
    for (const [u, v, r] of obstacles.get(cell(Math.floor(x / 4), Math.floor(z / 4))) || [])
      if ((x - u) ** 2 + (z - v) ** 2 < r) return true
    return roof(x, z) > 0 && !inPassage(x, z, map.hotelU) && !map.openGround?.(x, z)
  }
  const map = { ...data, clearOfRoad: clearance(data.roads), beach, distance, floor, obstruct, blocked, roof }
  return map
}
