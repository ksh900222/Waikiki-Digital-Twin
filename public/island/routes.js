import { destinations } from './stops.js'
import { avenue } from '../avenue.js'
import { controller as original, places } from '../navigation.js'
import { contains } from '../map.js'

import { centre, rim, poolPoint } from './pool.js'
const circuit = Array.from({ length: 97 }, (_, i) => {
  const a = 0.18 + (i * Math.PI) / 48
  return rim(a, 1.76)
})
places.splice(
  2,
  0,
  ['pool', '셰러턴 프린세스 카이울라니 수영장', ...circuit[0], 0, ...poolPoint(-7, 0), 3.82],
  ['pool-plan', '셰러턴 수영장 수직 항공뷰', centre[0], centre[1] + 0.34, 24, ...centre, 2.274],
  ['pool-view', '셰러턴 객실 쪽 수영장 전망', ...avenue(88, -63.45), 28, ...avenue(88, -45.9), 3.1],
  ['princess', '카이울라니 상가와 수영장 입구', ...avenue(53, -11.21), 0, ...avenue(65, -16.2), 4.07],
  ...destinations,
)
// Sidewalk centre samples, in the same local metres as the base OSM map.
const walks = {
  pool: circuit,
  princess: [
    [53, -11.21],
    [78, -11.8],
    [81.64, -12.36],
    [83.9, -13.9],
    [84.53, -16.5],
    [84.65, -31],
    [84.3, -37],
    [84, -42.43],
  ].map((p) => avenue(...p)),
  canal: [
    [100, -550],
    [182, -473.89],
    [295, -369.02],
    [414, -258.56],
    [487, -190.8],
  ],
  'kuhio-ave': [
    [76, -273],
    [105, -245.5],
    [131.6, -221],
    [176.9, -177.2],
    [200, -154.8],
    [218, -135],
    [236, -112.7],
    [251, -86.6],
    [267, -60.2],
    [283.3, -37.5],
  ],
}
function guide(stops, map) {
  const points = []
  for (let i = 1; i < stops.length; i++) {
    const [x, z] = stops[i - 1],
      [u, v] = stops[i]
    const n = Math.ceil(Math.hypot(u - x, v - z) * 2)
    for (let k = 0; k < n; k++) points.push([x + ((u - x) * k) / n, z + ((v - z) * k) / n])
  }
  // Minimise lateral movement. Go around obstructions without entering a
  // building, the water or a parked car. Stop if the sidewalk is closed.
  let prev = [{ x: points[0][0], z: points[0][1], cost: 0, shift: 0 }]
  for (const [x, z] of points.slice(1)) {
    const next = []
    for (let j = -9; j <= 9; j++) {
      const u = x - 0.142 * j,
        v = z + 0.142 * j
      if (map.blocked(u, v) || contains(map.canal, u, v)) continue
      const margin = [
        [-0.33, 0],
        [0.33, 0],
        [0, 0.33],
        [0, -0.33],
      ].some(([a, b]) => map.blocked(u + a, v + b))
      let best,
        cost = Infinity
      for (const last of prev) {
        const change = Math.abs(last.shift - j)
        if (change > 2) continue
        const penalty = last.cost + change ** 2 * 2 + j * j * 0.03 + (margin ? 9 : 0)
        if (penalty < cost) {
          best = last
          cost = penalty
        }
      }
      if (best) next.push({ x: u, z: v, shift: j, cost, prev: best })
    }
    if (!next.length) break
    prev = next
  }
  const path = []
  for (let p = prev.sort((a, b) => a.cost - b.cost)[0]; p; p = p.prev) path.push(p)
  path.reverse()
  for (let i = 0; i < path.length; i++) {
    const p = path[i]
    p.d = i ? path[i - 1].d + Math.hypot(p.x - path[i - 1].x, p.z - path[i - 1].z) : 0
  }
  return path
}
export function controller(map, update) {
  const nav = original(map, update),
    s = nav.s
  // Resolve both obstacle-aware paths during loading. Nothing expensive
  // runs in the first animated frame or when a walk is resumed.
  const routes = Object.fromEntries(Object.entries(walks).map(([id, via]) => [id, guide(via, map)]))
  const stop = nav.stop,
    tour = nav.tour,
    tick = nav.tick
  let active = null,
    dist = 0,
    index = 0
  nav.tour = () => {
    if (s.tour || s.air || !walks[s.place]) return tour()
    const path = routes[s.place]
    if (path.length < 2) return
    let nearest = 0,
      d = Infinity
    path.forEach(({ x, z }, i) => {
      const q = Math.hypot(x - s.x, z - s.z)
      if (q < d) {
        d = q
        nearest = i
      }
    })
    active = path
    index = d < 5 && nearest < path.length - 3 ? nearest : 0
    dist = path[index].d
    s.swim = false
    s.tour = true
    update(s)
  }
  nav.tick = (dt) => {
    if (!active || !s.tour) {
      active = null
      return tick(dt)
    }
    if (s.joy.some(Boolean) || [...s.keys].some((k) => /^Key[WASD]|^Arrow/.test(k))) {
      stop()
      active = null
      return tick(dt)
    }
    const end = active.at(-1).d
    dist = Math.min(end, dist + dt * 1.85)
    while (index < active.length - 2 && dist > active[index + 1].d) index++
    const p = active[index],
      q = active[index + 1],
      f = (dist - p.d) / (q.d - p.d)
    const far = active[Math.min(index + 32, active.length - 1)],
      back = active[Math.max(0, index - 20)]
    s.x = p.x + (q.x - p.x) * f
    s.z = p.z + (q.z - p.z) * f
    s.y = 3.85
    if (s.place === 'pool') {
      s.yaw = Math.atan2(centre[0] - s.x, s.z - centre[1]) - 0.071 + 0.18 * Math.sin(dist / 7)
      s.pitch = 0.018 + 0.061 * Math.sin(dist / 4)
    } else if (s.place === 'princess') {
      s.yaw = Math.atan2(far.x - back.x, back.z - far.z) - 0.38 * Math.max(0, 1 - dist / 22)
      s.pitch = 0.037
    } else {
      const turn =
        s.place === 'canal' ? -0.26 - 0.31 * Math.sin(dist / 17) : 0.12 + 0.48 * Math.sin(dist / 21 - 0.96)
      s.yaw = Math.atan2(far.x - back.x, back.z - far.z) + turn
      s.pitch = 0.051 + 0.045 * Math.sin(dist / 12)
    }
    if (dist >= end) {
      stop()
      active = null
    }
  }
  const go = nav.go
  nav.go = (k) => {
    active = null
    go(k)
  }
  return nav
}
