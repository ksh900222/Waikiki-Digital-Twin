// World metres, east and south. Trace the sea wall from the Sheraton tower
// to the breakwater, then follow the historic ballroom to the Mai Tai lawn.
export const seaWall = [
  [-334, 24.4],
  [-326, 26.6],
  [-314, 30.9],
  [-305, 34.1],
  [-296, 37.17],
  [-287.4, 39.95],
  [-282.8, 40.9],
]
export const ballroomWall = [
  [-280.16, 40.84],
  [-273.2, 40.64],
  [-262.18, 40.04],
  [-249.4, 38.83],
  [-237.08, 37.46],
  [-229, 36.6],
]
export const poolDeck = [
  [-334, 14],
  [-329, 14],
  [-325.6, -5],
  [-319, -12],
  [-305, -16],
  [-295, -15],
  [-287, -7.3],
  [-271.24, 0.02],
  [-267.55, 24.58],
  [-260.83, 23.49],
  [-259.04, 35.54],
  [-229.8, 31],
  ...ballroomWall.slice().reverse(),
  ...seaWall.slice().reverse(),
]
export const westBeach = (x, z) => x >= -335 && x <= -229 && z >= -16 && z < 55
export const deckPalms = [
  [-324, 20, 12.8],
  [-318, 24, 10.2],
  [-312.74, 25, 13.1],
  [-306, 28.43, 11.6],
  [-299, 31.6, 13.6],
  [-292.8, 33, 12],
  [-287.3, 35.6, 10.4],
  [-283.2, 34.65, 12],
  [-278.3, 38.46, 11],
  [-272, 38.12, 12.4],
  [-266.12, 38.13, 10.7],
  [-262.5, 27.8, 10.9],
  [-273.7, 24.87, 11.5],
  [-275.8, 10.51, 12.4],
  [-319.3, 4.6, 11.6],
  [-315.1, -5.42, 10.15],
  [-290, -6.74, 13.4],
]
// [centre x,z, yaw, half-length]. The footpath crosses the narrow neck.
// A second timber span cuts across the inland lobe.
export const bridges = [
  [-298.6, 8.05, 0.035, 6.65],
  [-307.1, -4.29, -1.406, 5.95],
]
export function spanHeight(x, z) {
  for (const [a, b, t, l] of bridges) {
    const u = (x - a) * Math.cos(t) - (z - b) * Math.sin(t),
      v = (x - a) * Math.sin(t) + (z - b) * Math.cos(t)
    if (Math.abs(u) <= l && Math.abs(v) < 1.03) return 0.46 * Math.cos((u / l) * Math.PI * 0.5)
  }
  return null
}
export const spaRings = [
  [-311.4, 19.33, 2.42, 1.25],
  [-295.85, 24, 1.32, 2.66],
].map(([x, z, w, d]) =>
  Array.from({ length: 32 }, (_, i) => [
    x + w * Math.cos((i * Math.PI) / 16),
    z + d * Math.sin((i * Math.PI) / 16),
  ]),
)
export const slidePath = [
  [-282.4, 6.83, 0.46],
  [-285.1, 6.44, 0.12],
  [-288.35, 5.7, -0.73],
  [-290.29, 4.89, -0.39],
  [-292.91, 4.29, -0.44],
  [-294.35, 3.87, -1.83],
  [-294.94, 3.41, -4.79],
  [-296.11, 3.04, -5.79],
  [-298.86, 2.42, -6.28],
]
// Dry sand apron against the raised promenade, tapering down to the surf.
export function sandHeight(x, z) {
  const shore = 2 - 0.246 * Math.max(0, z - 45 + (x + 275) * 0.091)
  return Math.min(shore, 2 + 0.56 * (x + 282), 2 - 0.34 * (x + 255), 2 + 0.59 * (z - 39))
}
