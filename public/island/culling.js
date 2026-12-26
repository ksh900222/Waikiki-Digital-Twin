// Only hide detail whose entire horizontal extent lies behind the same
// opaque section of wall. An open arcade never enters the blocker list.
export function occluders(barriers, x, z, y) {
  if (y > 9) return []
  const nearby = []
  for (const [a, b, u, v, top] of barriers) {
    if (
      top < 10 ||
      x < Math.min(a, u) - 76 ||
      x > Math.max(a, u) + 76 ||
      z < Math.min(b, v) - 76 ||
      z > Math.max(b, v) + 76
    )
      continue
    const dx = u - a,
      dz = v - b
    const len = Math.hypot(dx, dz)
    const side = Math.sign(dx * (b - z) - dz * (a - x))
    const dist = (side * (dx * (b - z) - dz * (a - x))) / len
    if (dist < 1.3) continue
    const l = Math.hypot(a - x, b - z),
      r = Math.hypot(u - x, v - z)
    nearby.push([
      (side * dx) / len,
      (side * dz) / len,
      dist,
      (side * (a - x)) / l,
      (side * (b - z)) / l,
      (side * (u - x)) / r,
      (side * (v - z)) / r,
      top,
    ])
  }
  return nearby
}
export function hidden(walls, x, z, r, top) {
  for (const w of walls)
    if (w[7] > top && w[0] * z - w[1] * x > w[2] + r && w[4] * x - w[3] * z > r && w[5] * z - w[6] * x > r)
      return true
  return false
}
