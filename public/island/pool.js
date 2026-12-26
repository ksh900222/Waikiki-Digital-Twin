import { avenue } from '../avenue.js'

// Approximate waterline in metres. The centre follows the OSM pool ring,
// while the clear water is narrower than the polygon on the map.
export const major = 9.9,
  minor = 5.9
export const centre = avenue(87.78, -49.77)
export const bearing = -Math.PI / 4
const rootHalf = Math.SQRT1_2

// The long axis runs NW to SE. Transform distances along/across the
// waterline to the east/south coordinates used in the scene.
export function poolPoint(u, v) {
  return [centre[0] + (u - v) * rootHalf, centre[1] + (u + v) * rootHalf]
}
export function poolUV(x, z) {
  const dx = x - centre[0],
    dz = z - centre[1]
  return [(dx + dz) * rootHalf, (dz - dx) * rootHalf]
}
export function rim(a, offset = 0) {
  const x = Math.cos(a),
    z = Math.sin(a)
  // Offset along the ellipse normal so the coping keeps a constant width.
  const k = offset / Math.hypot(minor * x, major * z)
  return poolPoint((major + k * minor) * x, (minor + k * major) * z)
}
export const ropeX = -0.56 * major,
  ropeHalf = minor * Math.sqrt(1 - (ropeX / major) ** 2)
