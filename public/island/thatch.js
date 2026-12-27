import { Batch } from '../geometry.js'
const { PI, cos, sin } = Math
// Folded thatch with irregular overhangs. Share the same skirt and ribs
// across the rail instead of spawning hundreds of separate straw meshes.
function thatch() {
  const b = new Batch()
  for (let i = 0; i < 96; i++) {
    const point = (j, r, y) => [cos((j * PI) / 48) * r, y, sin((j * PI) / 48) * r]
    const lip = (j) => point(j, 1.37 + 0.037 * sin(j * 4.7), -0.239 + 0.068 * sin(j * 7.95))
    const shade = i % 3 ? 0xaa7846 : 0x85623f
    const a = point(i, 1.32, 0),
      c = point(i + 1, 1.32, 0)
    b.quad(a, point(i, 0.036, 0.59), point(i + 1, 0.036, 0.59), c, shade)
    b.quad(c, point(i + 1, 0.036, 0.59), point(i, 0.036, 0.59), a, 0x764522)
    b.quad(c, lip(i + 1), lip(i), a, shade)
    b.quad(a, lip(i), lip(i + 1), c, 0x84532e)
    for (let k = 0; k < 3; k++) {
      const j = i + k / 3,
        y = -0.34 + 0.106 * cos(j * 7.576)
      const x = point(j, 1.3, 0.106),
        t = point(j + 0.41, 1.3, 0.106)
      const v = point(j + 0.28, 1.415, y),
        w = point(j + 0.053, 1.415, y - 0.022)
      b.quad(t, v, w, x, k % 2 ? 0x925832 : 0xc49660)
      b.quad(x, w, v, t, 0xa57349)
    }
  }
  const g = b.geometry()
  g.name = 'Duke’s · thatch'
  return g
}
export const umbrella = thatch()
