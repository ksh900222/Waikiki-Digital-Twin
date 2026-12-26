// Local axes for the Duke's Lane stalls and the low shopfront on Kūhiō.
export const laneAngle = 0.796
export const kitchenAngle = -0.7367
const basis = (x, z, a) => (u, v) => [
  x + u * Math.cos(a) + v * Math.sin(a),
  z - u * Math.sin(a) + v * Math.cos(a),
]
export const lane = basis(-96.6, -131.7, laneAngle)
export const kitchen = basis(99.65, -275.2, kitchenAngle)

// Follow the right side of the lane to the Nohonani crossing, then
// turn east on the inland sidewalk. Sample by metres to keep walking speed.
const points = [
  lane(10.42, 3.93),
  lane(17, 3.19),
  lane(125, 3.19),
  lane(149, 3.22),
  lane(203, 4.13),
  lane(219.8, 4.19),
  kitchen(-35.3, 17.45),
  kitchen(-32, 17.39),
  kitchen(-30.66, 16.95),
  kitchen(-30.29, 15.82),
  kitchen(-30.13, 4.78),
  kitchen(-29.72, 3.87),
  kitchen(-28.35, 3.55),
  kitchen(-14, 3.62),
  kitchen(7.4, 3.45),
]
const distances = [0]
for (let i = 1; i < points.length; i++) {
  const [x, z] = points[i],
    [a, b] = points[i - 1]
  distances.push(distances[i - 1] + Math.hypot(x - a, z - b))
}
export const laneLength = distances.at(-1)
// Find the nearest point on the route, including after a manual detour.
export function nearestLanePoint(x, z) {
  let distance = 1.75,
    result = null
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1],
      dx = points[i][0] - a,
      dz = points[i][1] - b
    const len = distances[i] - distances[i - 1]
    const f = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (len * len)))
    const r = Math.hypot(x - a - dx * f, z - b - dz * f)
    if (r < distance) {
      distance = r
      result = distances[i - 1] + f * len
    }
  }
  return result
}
function sample(t) {
  const i = Math.min(points.length - 1, distances.findLastIndex((d) => d <= t) + 1)
  const f = (t - distances[i - 1]) / (distances[i] - distances[i - 1])
  return points[i].map((v, j) => points[i - 1][j] * (1 - f) + v * f)
}
export function laneView(t) {
  t = Math.max(0, Math.min(laneLength, t))
  const [x, z] = sample(t)
  const [a, b] = sample(t + 4)
  const bell = (d, w) => Math.exp(-(((t - d) / w) ** 2))
  const gaze =
    -0.38 * bell(17, 7) -
    0.49 * bell(40, 10) -
    0.39 * bell(74, 8) -
    0.54 * bell(166, 14) +
    0.64 * bell(laneLength - 7, 6)
  return {
    x,
    z,
    yaw: Math.atan2(a - x, z - b) - gaze,
    pitch: 0.036 + 0.051 * bell(4, 7) - 0.062 * bell(40, 11) + 0.056 * bell(laneLength - 8, 7),
  }
}
