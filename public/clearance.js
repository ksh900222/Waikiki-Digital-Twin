// Index the paved strips once so roadside trees and parked vehicles do
// not end up inside the next intersecting street or a marked crossing.
export function clearance(roads) {
  const cells = new Map(),
    key = (i, j) => i + 10000 * j
  for (const [width, line] of roads) {
    if (width >= 0 && width < 3) continue
    const r = Math.abs(width) / 2,
      margin = r + 4
    for (let n = 1; n < line.length; n++) {
      const [x, z] = line[n - 1],
        [a, b] = line[n]
      const dx = a - x,
        dz = b - z,
        l = dx * dx + dz * dz
      if (!l) continue
      const segment = { x, z, dx, dz, l, r, walk: width < 0 }
      for (
        let i = Math.floor((Math.min(x, a) - margin) / 24);
        i <= Math.floor((Math.max(x, a) + margin) / 24);
        i++
      )
        for (
          let j = Math.floor((Math.min(z, b) - margin) / 24);
          j <= Math.floor((Math.max(z, b) + margin) / 24);
          j++
        ) {
          const id = key(i, j)
          if (!cells.has(id)) cells.set(id, [])
          cells.get(id).push(segment)
        }
    }
  }
  return (a, b, crossingsOnly = false) => {
    const candidates = cells.get(key(Math.floor(a / 24), Math.floor(b / 24)))
    if (!candidates) return true
    for (const { x, z, dx, dz, l, r, walk } of candidates) {
      if (crossingsOnly && !walk) continue
      const t = Math.max(0, Math.min(1, ((a - x) * dx + (b - z) * dz) / l))
      if ((a - x - t * dx) ** 2 + (b - z - t * dz) ** 2 < (r + (crossingsOnly ? 2.88 : 0.34)) ** 2)
        return false
    }
    return true
  }
}
