// East side of Sheraton Waikiki. World metres (east, south). Estimated
// from the resort pool map and aerial view, tied to the tower bends.
export const gallery = [
  [-310.8, -37.5],
  [-302.15, -49.3],
  [-295.1, -57.3],
  [-287.1, -64.5],
]
export const podium = [
  [-314.8, -37.8],
  [-305.9, -20.4],
  [-304.6, -19.8],
  [-303.2, -19.6],
  [-300.7, -20.6],
  [-297.5, -24.35],
  [-298, -29.1],
  [-304, -32.65],
  ...gallery,
  [-289.7, -68],
  [-298.2, -60.1],
  [-305.6, -51.4],
]
export const lilyPond = [
  [-306.5, -37.9],
  [-305.7, -39.9],
  [-303, -43.4],
  [-300.1, -47.1],
  [-296.6, -51.4],
  [-293.7, -54.1],
  [-292.6, -54.4],
  [-292, -53.6],
  [-292.1, -51.7],
  [-292.9, -48.4],
  [-294.4, -45.3],
  [-296, -43.1],
  [-298.3, -40.9],
  [-301.7, -38.7],
  [-304.5, -37.6],
  [-306, -37.4],
]
export const plaza = [
  [-326, -4],
  [-319, -23],
  [-314.8, -37.8],
  [-289.7, -68],
  [-284, -66],
  [-286, -47],
  [-284, -36],
  [-288, -30],
  [-286, -20],
  [-295, -14],
  [-305, -15],
  [-319, -11],
]
export function sheratonFootprint(map) {
  const base = map.buildings.find((b) => b.id === 1115388332 && b.h === 3.1 && b.p[0][0] === -314.8)
  if (!base) return
  base.p = podium
  // Retain the enterable shop and orient its door normal to the last bay.
  const [[x, z], [u, v]] = gallery.slice(-2)
  map.streets.fronts = map.streets.fronts.flatMap((row) => {
    const [a, b, turn, width, name] = row
    // The curved roof at the driveway is an open drop-off, not storefronts.
    if (a > -300 && a < -283 && b > -160 && b < -112 && !name) return []
    if (a < -290 || a > -288 || b < -65 || b > -39 || turn !== 1.6204 || width !== 8.06) return [row]
    return name === 'Kahala' ? [[(x + u) / 2, (z + v) / 2, Math.atan2(z - v, u - x), ...row.slice(3)]] : []
  })
}
export const poolEntry = [-312, -21.1, -0.145]
export function landingRise(x, z) {
  const [u, v, a] = poolEntry
  const across = (x - u) * Math.cos(a) - (z - v) * Math.sin(a)
  const depth = (x - u) * Math.sin(a) + (z - v) * Math.cos(a)
  if (depth < 0 || depth > 6.86 || Math.abs(across) > (depth > 5.51 ? 2.66 : 5.45)) return 0
  return Math.min(0.42, (6.86 - depth) * 0.37)
}
