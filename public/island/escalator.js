import { floorAt } from './laylow.js'
const metal = 0x929799,
  ink = 0x252225,
  sand = 0xd1c6af,
  white = 0xfff8eb
export function escalator(frame, route, oak = 0xa86539) {
  const g = frame()
  for (const [start, count] of route.flights) {
    const first = start < 10,
      width = first ? 4.46 : 3.5
    const end = start + count * 0.296
    const top = floorAt(route, -end)
    for (let i = 0; i < count; i++) {
      const z = -start - (i + 0.5) * 0.296,
        y = floorAt(route, z - 0.148)
      g.put(first ? 'metal' : 'board', 0, y / 2, z, width, y, 0.296, first ? 0x60646b : oak)
      g.box(0, y - 0.017, z + 0.149, width, 0.028, 0.016, first ? 0xe5c068 : sand)
      if (!first && i === 1) g.put('stallSign', 0, y - 0.074, z + 0.162, 0.736, 0.128, 0.009, 0x00ff00)
    }
    if (!first) continue
    for (const x of [-2.16, 0, 2.16]) {
      const rail = frame(x, -(start + end) / 2),
        len = Math.hypot(top, end - start),
        pitch = Math.atan2(top, end - start)
      rail.foot(0.108, end - start)
      rail.put('glass', 0, top / 2 + 0.57, 0, 0.073, 0.98, len, metal, 0, pitch)
      rail.box(0, top / 2 + 1.124, 0, 0.126, 0.074, len, ink, 0, pitch)
      rail.put('light', 0, top / 2 + 0.174, 0, 0.135, 0.028, len, 0xaff6ff, 0, pitch)
      for (const z of [-start, -end])
        g.put('metal', x, floorAt(route, z) + 0.584, z, 0.096, 1.094, 0.098, metal)
    }
    for (const s of [-1, 1]) {
      const wall = frame(4.27 * s, -end / 2)
      wall.foot(4.06, end)
      wall.put('lining', 0, 4.266, 0, 4.06, 8.532, end, white)
      for (let i = 0; i < 15; i++) {
        const z = -0.53 - i * 0.64
        wall.box(-s * 2.043, 3.94, z + end / 2, 0.069, 7.88, 0.107, oak)
      }
    }
  }
}
