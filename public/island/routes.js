import { centerRoutes } from './centerPlan.js'
import { lobbyWalk } from './sheratonLobbyPlan.js'
import { destinations } from './stops.js'
import { roomPlaces, onBalcony } from './balconies.js'
import { avenue, local } from '../avenue.js'
import { controller as original, places } from '../navigation.js'
import { contains, toWorld } from '../map.js'

import { centre, rim, poolPoint } from './pool.js'
const circuit = Array.from({ length: 97 }, (_, i) => {
  const a = 0.18 + (i * Math.PI) / 48
  return rim(a, 1.76)
})
places.splice(
  2,
  0,
  ['pool', '셰러턴 프린세스 카이울라니 수영장', ...circuit[0], 0, ...poolPoint(-7, 0), 3.82],
  ['pool-depth', '셰러턴 · 물속 계단과 깊은 쪽', ...poolPoint(-10.74, 1), 0, ...poolPoint(-7.42, 0.49), 2.216],
  ['pool-plan', '셰러턴 수영장 수직 항공뷰', centre[0], centre[1] + 0.34, 24, ...centre, 2.274],
  ...roomPlaces,
  ['coast-plan', '듀크스와 양옆 호텔 해안 항공뷰', ...avenue(-36, 135), 92, ...avenue(-36, 119), 2.2],
  ['princess', '카이울라니 상가와 수영장 입구', ...avenue(53, -11.21), 0, ...avenue(65, -16.2), 4.07],
  ...destinations,
)
// Sidewalk centre samples, in the same local metres as the base OSM map.
const sheratonTours = new Set(['sheraton-steps', 'sheraton-lobby', 'sheraton-exit', 'sheraton-drive'])
const walks = {
  pool: circuit,
  tiki: [avenue(84.6, -33.6), avenue(84.45, -37.3), ...circuit.slice(25, 96), ...circuit.slice(0, 26)],
  garden: [avenue(98.25, -40.42), ...circuit.slice(9, 96), ...circuit.slice(0, 10)],
  arrival: [
    [133.4, -44.2],
    [132.8, -50.2],
    [127.25, -50.7],
    [119.61, -50.65],
    [119.62, -53.88],
  ].map((p) => avenue(...p)),
  passage: [
    [84.38, -11.95],
    [84.5, -17],
    [84.56, -30],
    [84.4, -37],
    [84, -42.4],
  ].map((p) => avenue(...p)),
  'to-sea': [
    [84.45, -39.3],
    [84.5, -31],
    [84.5, -16],
    [84.7, -11],
    [86, -6],
    [86, 6],
    [86, 10.9],
    [106, 11.12],
    [132, 11.3],
    [158, 12.7],
    [182, 14.3],
    [188, 15.5],
    [188, 26],
    [188, 46],
    [187.32, 64],
    [186.8, 68.43],
    [183, 73],
    [181, 82.43],
  ].map((p) => avenue(...p)),
  princess: [
    [53, -11.21],
    [78, -11.8],
    [81.64, -12.36],
    [83.9, -13.9],
    [84.53, -16.5],
    [84.12, -31],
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
        if (penalty < cost && (!margin || !map.blocked((u + last.x) * 0.5, (v + last.z) * 0.5))) {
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
  // Follow the local shoreline from each beach stop without resetting the
  // visitor to the starting point of the main beach tour.
  const strand = (u, offset) =>
    Array.from({ length: 65 }, (_, i) => toWorld(u + i * 1.95, map.beach(u + i * 1.95) + offset))
  // Keep routes local because the shoreline and collisions belong to this map.
  const routes = Object.fromEntries(
    Object.entries({ ...walks, surf: strand(76, -5.6), wash: strand(73, -2.4) }).map(([id, via]) => [
      id,
      guide(via, map),
    ]),
  )
  const stop = nav.stop,
    tour = nav.tour,
    tick = nav.tick
  let active = null,
    dist = 0,
    index = 0
  const balcony = onBalcony(nav, update)
  nav.tour = () => {
    if (balcony.tour()) return
    if (!routes[s.place] && Object.hasOwn(centerRoutes, s.place)) routes[s.place] = guide(centerRoutes[s.place], map)
    if (!routes[s.place] && sheratonTours.has(s.place)) {
      routes[s.place] = guide(s.place === 'sheraton-drive' ? [...lobbyWalk].reverse() : lobbyWalk, map)
    }
    if (s.tour || s.air || !routes[s.place]) return tour()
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
  s.pace = 1
  nav.cyclePace = () => (s.pace = s.pace === 8 ? 1 : s.pace * 2)
  // Integrate translations in short steps so a slow frame at 8x cannot
  // tunnel through the railings. Turning and the sun use real time.
  nav.tick = (dt) => {
    if (balcony.move(dt)) return
    const boost = s.keys.has('ShiftLeft') || s.keys.has('ShiftRight') ? 3 : 1
    const speed = Math.min(8, s.pace * boost)
    const steps = s.air ? 1 : Math.max(1, Math.ceil((dt * speed * 3.45) / 0.085))
    for (let i = 0; i < steps; i++) advance(dt / steps, speed)
  }
  function advance(dt, speed) {
    if (!active || !s.tour) {
      active = null
      return tick(dt, s.tour ? speed : s.pace)
    }
    if (s.joy.some(Boolean) || [...s.keys].some((k) => /^Key[WASD]|^Arrow/.test(k))) {
      stop()
      active = null
      return tick(dt, s.pace)
    }
    const end = active.at(-1).d
    dist = Math.min(end, dist + dt * 1.85 * speed)
    while (index < active.length - 2 && dist > active[index + 1].d) index++
    const p = active[index],
      q = active[index + 1],
      f = (dist - p.d) / (q.d - p.d)
    const far = active[Math.min(index + 32, active.length - 1)],
      back = active[Math.max(0, index - 20)]
    s.x = p.x + (q.x - p.x) * f
    s.z = p.z + (q.z - p.z) * f
    s.y = s.place === 'to-sea' ? map.floor(s.x, s.z) + 1.76 : 3.85
    if (Object.hasOwn(centerRoutes, s.place)) {
      s.y = map.floor(s.x, s.z) + 1.8
      const near = active[Math.min(index + 13, active.length - 1)]
      const prev = active[Math.max(index - 6, 0)]
      s.yaw = Math.atan2(near.x - prev.x, prev.z - near.z)
      const [u, v] = local(s.x, s.z)
      // Briefly look into the palm court or over the stream while walking.
      const garden = s.place === 'center-grove'
      const glance = garden ? Math.exp(-(((v-64)/7)**2)) :
        Math.exp(-(((v-56)/6)**2 + ((u+274)/7)**2))
      s.yaw += glance * (s.place === 'center-return' ? -0.7 : 0.7)
      s.pitch = 0.046 + 0.05 * Math.sin(dist / 7) + glance * (garden ? -0.16 : 0.192)
    } else if (sheratonTours.has(s.place)) {
      const direction = s.place === 'sheraton-drive' ? -1 : 1
      const desk = Math.exp(-(((s.z + 57) / 6) ** 2))
      const turtle = Math.exp(-(((s.z + 96) / 5) ** 2))
      s.y = map.floor(s.x, s.z) + 1.76
      s.yaw = Math.atan2(far.x - back.x, back.z - far.z) + direction * (0.55 * turtle - 0.96 * desk)
      s.pitch = 0.035 - 0.08 * turtle
    } else if (s.place === 'surf' || s.place === 'wash') {
      s.y = map.floor(s.x, s.z) + 1.76
      const glance =
        s.place === 'wash' ? 1.09 + 0.31 * Math.cos(dist / 11) : 0.196 + 0.21 * Math.sin(dist / 9)
      s.yaw = Math.atan2(far.x - back.x, back.z - far.z) + glance
      s.pitch = s.place === 'wash' ? -0.183 - 0.087 * Math.cos(dist / 8) : -0.047
    } else if (s.place === 'arrival') {
      const [x, z] = avenue(119.5, -55.94)
      s.yaw = Math.atan2(x - s.x, s.z - z)
      s.pitch = 0.182 - (0.219 * dist) / end
    } else if (s.place === 'pool' || s.place === 'tiki' || s.place === 'garden') {
      s.yaw = Math.atan2(centre[0] - s.x, s.z - centre[1]) - 0.071 + 0.18 * Math.sin(dist / 7)
      s.pitch = 0.018 + 0.061 * Math.sin(dist / 4)
    } else if (s.place === 'to-sea' || s.place === 'passage') {
      const t = dist / end
      const glance =
        s.place === 'passage'
          ? 0.18 * Math.sin(dist / 4)
          : -0.35 * Math.sin(13 * t) * Math.sin(Math.PI * t) + 0.31 * Math.max(0, (t - 0.87) / 0.13)
      s.yaw = Math.atan2(far.x - back.x, back.z - far.z) + glance
      s.pitch = s.place === 'passage' ? 0.06 + 0.19 * t : 0.055 + 0.053 * Math.sin(23 * t) - 0.16 * t ** 5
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
