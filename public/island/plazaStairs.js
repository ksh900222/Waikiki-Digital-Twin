// Waikiki Business Plaza, 2270 Kalākaua. Visitor photos on 4travel
// (10521419) show a split stair and a glass-lined well. Dimensions inferred.
export const well = { front: 5, fork: 8.46, rear: 10.4, half: 0.96, end: 3.56, landing: 0.55 }

export function plazaLevel(x, z, level) {
  const { front, fork, rear, half, end, landing } = well
  const a = Math.abs(x),
    d = -z
  if (d < front || d > rear) return level > 0.5 ? 1 : 0
  if (d < fork) return a < half ? (landing * (d - front)) / (fork - front) : level
  if (a >= end) return level > 0.9 ? 1 : 0
  return landing + ((1 - landing) * Math.max(0, a - half)) / (end - half)
}

export function plazaClear(x, z, level) {
  const { front, fork, rear, half, end } = well
  const a = Math.abs(x),
    d = -z
  // Do not allow entering the well from below a side landing, or
  // stepping across a railing where the two floors overlap in plan.
  if (d < front - 0.21 || d > rear + 0.21 || a > end + 0.21) return true
  if (d >= fork + 0.21 && d <= rear - 0.21 && level > 0.42) return true
  if (level === 1) return false
  if (a < half - 0.21 && d < rear - 0.21) return true
  return d < fork - 0.21 && a > half + 0.21 && level === 0
}
