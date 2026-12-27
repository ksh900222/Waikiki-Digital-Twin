import { local } from '../avenue.js'

// Ground floor C on OUTRIGGER's 25-0860 directory. The angled seaward
// boundary follows the pool and the palm line in the aerial view. Dimensions
// and the centre of the stairs are estimates from the sea-facing panoramas.
export const patio = [
  [-31.65, 106.65],
  [-3.96, 106.19],
  [11.7, 106.18],
  [12.1, 110.3],
  [5.2, 113.7],
  [-3.3, 117.5],
  [-13.4, 122.9],
  [-20.8, 126.3],
  [-29.4, 129.5],
  [-31.12, 126.4],
  [-29.35, 124.66],
  [-30.99, 112.48],
]
export const entry = -12.35
export const veranda = 111.9
export const tread = 0.318
export const rise = 0.14
export const upper = 2.2 + 6 * rise
export function diningRoom(x, z) {
  const [u, v] = local(x, z)
  return u > -31.13 && u < -4.66 && v > 95.17 && v < 107.2
}
export function diningFloor(u, v) {
  if (u < -31.6 || u > -4.23 || v < 94.85 || v > veranda + 6 * tread) return 0
  if (v <= veranda) return upper
  if (Math.abs(u - entry) > 1.22) return 0
  return upper - (rise * (v - veranda)) / tread
}
