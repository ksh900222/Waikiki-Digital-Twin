import { avenue, local } from '../avenue.js'

// Anchor each run of bays to the actual edge of its wing. Distances along
// the wall and out from the sliding door are in metres. The same arc sets
// the edge of the slab, the handrail and the limits for a visitor.
function wing(u, v, endU, endV, bays, base, top, levels, first, bow) {
  const length = Math.hypot(endU - u, endV - v)
  const c = (endU - u) / length,
    s = (endV - v) / length,
    width = length / bays
  return {
    bays,
    width,
    first,
    levels,
    turn: Math.atan2(-s, c),
    floor: (j) => base + (j * (top - base)) / levels,
    edge: (x) => 1.61 + bow * (1 - 4 * (x / width) ** 2),
    point: (i, x, d) => [u + ((i + 0.5) * width + x) * c - s * d, v + ((i + 0.5) * width + x) * s + c * d],
    offset: (i, a, b) => [(a - u) * c + (b - v) * s - (i + 0.5) * width, (b - v) * c - (a - u) * s],
  }
}
export const tower = wing(56.2, -31.2, 55.5, -101.4, 17, 6.1, 88, 23, 3, 0.68)
export const princess = wing(59.56, -65.78, 126.05, -65.69, 16, 6.1, 39.4, 11, 1, 0.51)
export const rooms = [
  {
    id: 'pool-view',
    title: '프린세스 윙 · 수영장과 모아나',
    wing: princess,
    i: 6,
    j: 9,
    depth: 1.97,
    target: [86, 28],
    pitch: -0.64,
  },
  {
    id: 'pool-corner',
    title: '프린세스 윙 · 수영장 내려다보기',
    wing: princess,
    i: 9,
    j: 6,
    depth: 1.97,
    target: [86.13, -49.93],
    pitch: -0.89,
  },
  {
    id: 'lanai',
    title: '아이나하우 9층 · 바다 전망',
    wing: tower,
    i: 1,
    j: 7,
    depth: 2.09,
    target: [105.4, 16],
    pitch: 0.002,
  },
  {
    id: 'lanai-seat',
    title: '아이나하우 9층 · 발코니 좌석',
    wing: tower,
    i: 1,
    j: 7,
    depth: 1.43,
    eye: 0.796,
    target: [125, 18],
    pitch: 0.013,
  },
]
export const roomPlaces = rooms.map(({ id, title, wing, i, j, eye = 1.58, depth, target, pitch }) => {
  const [x, z] = avenue(...wing.point(i, 0, depth)),
    y = wing.floor(j) + eye
  const [tx, tz] = avenue(...target)
  return [id, title, x, z, y, tx, tz, y + Math.hypot(tx - x, tz - z) * Math.tan(pitch)]
})

export function onBalcony(nav, update) {
  const { s, tick, elevate, mode } = nav
  const current = () => s.air && rooms.find((r) => r.id === s.place)
  let elapsed = 0,
    startYaw,
    startPitch
  nav.mode = (air) => (current() ? nav.go(air ? 'overlook' : 'garden') : mode(air))
  nav.elevate = (d) => {
    if (!current()) elevate(d)
  }
  return {
    tour() {
      if (!current()) return false
      elapsed = 0
      startYaw = s.yaw
      startPitch = s.pitch
      s.tour = !s.tour
      update(s)
      return true
    },
    move(dt) {
      const room = current()
      if (!room) return false
      if (s.tour && !s.joy.some(Boolean) && !s.keys.size) {
        elapsed += dt
        s.yaw = startYaw + 0.59 * Math.sin(elapsed * 0.27)
        s.pitch = Math.max(-1.54, startPitch - 0.186 * (1 - Math.cos(elapsed * 0.27)))
        return true
      }
      if (s.tour) nav.stop()
      // Reuse keyboard / touch turning, without resolving an elevated
      // visitor against the roof height or ground-level collision map.
      tick(dt, 1.15 / 18)
      const { wing, i, j, eye = 1.58 } = room
      const [along, depth] = wing.offset(i, ...local(s.x, s.z))
      const x = Math.max(-1.62, Math.min(1.62, along))
      const d = Math.max(0.33, Math.min(wing.edge(x) - 0.13, depth))
      ;[s.x, s.z] = avenue(...wing.point(i, x, d))
      s.y = wing.floor(j) + eye
      return true
    },
  }
}
