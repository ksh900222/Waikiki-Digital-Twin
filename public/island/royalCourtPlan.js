// West arrival court of the Historic Wing. World coordinates (east, south).
// OSM driveway bends, adjusted at the east end to clear the lobby footprint.
// The Royal Hawaiian resort map puts the carriage entrance opposite Sheraton.
export const court = [
  [-290, -68],
  [-274, -71],
  [-269, -65.4],
  [-241, -69.7],
  [-235, -53],
  [-232, -26],
  [-234, -15.55],
  [-267.3, -11.14],
  [-281.1, -18.22],
  [-286.5, -7.74],
  [-304, -19.4],
  [-288, -31],
]
export const drive = [
  [-275.9, -74.5],
  [-274.5, -69.3],
  [-272.8, -65.4],
  [-267.63, -62.91],
  [-262, -62.12],
  [-248.3, -62.31],
  [-245.12, -61.1],
  [-243.84, -59.34],
  [-242.99, -54.25],
  [-242.05, -48],
  [-241.01, -41],
  [-238.44, -36.47],
  [-239.26, -33.45],
  [-241.9, -30.2],
  [-246, -28.55],
  [-255.5, -27.1],
  [-259.4, -27.5],
  [-263, -29.2],
  [-265.9, -31.8],
  [-268, -35.2],
  [-268.8, -39],
  [-272.8, -65.4],
]
export const connection = [
  [-284, -68],
  [-283.9, -66.8],
  [-282.4, -53],
  [-281.7, -46],
  [-280.1, -26.9],
  [-283.91, -24.62],
  [-289, -21.5],
  [-297.3, -16.6],
]
export const approach = [
  [-287.6, -45],
  [-282, -46],
  [-277, -48],
  [-271, -48.9],
  [-264, -47.9],
  [-257, -46.56],
  [-251, -46.16],
  [-245, -45.35],
  [-236.3, -46.65],
]
export const sidePath = [
  [-270, -33],
  [-274, -26.1],
  [-279, -21.49],
  [-284.1, -17.61],
  [-288.84, -12.7],
]
export const trees = [
  [-277, -54.5, 18.7],
  [-276, -36, 16],
  [-264, -57, 16.8],
  [-252, -34.2, 17.22],
  [-258, -37, 17],
  [-250, -56.99, 15.82],
  [-263, -23.6, 13.98],
  [-249, -22.3, 12.22],
  [-277.6, -61, 14.4],
  [-284.6, -38, 13.6],
]
export const palms = [
  [-277.9, -42, 11.94],
  [-275, -43.63, 10.7],
  [-265, -42, 13],
  [-260, -41.32, 14.7],
  [-255, -40.69, 12.1],
  [-250.1, -40.99, 14.22],
  [-261.94, -52.49, 13.29],
  [-257.7, -52.18, 12.4],
  [-251, -51.76, 11.6],
  [-247.91, -55.53, 14.95],
  [-257.12, -58.5, 12.25],
  [-274.6, -30.9, 14.79],
  [-269.82, -21, 12.81],
  [-259.11, -21.19, 11.96],
  [-243.6, -23.8, 11.63],
  [-285.8, -60.41, 13.56],
  [-285.96, -32.7, 12.03],
]
export const parking = [
  [-252.72, -64.53, -1.58],
  [-246.22, -35.27, 1.46],
  [-266.77, -38.12, 0.225],
]
export function pathDistance([x, z], path) {
  let best = Infinity
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1],
      dx = path[i][0] - a,
      dz = path[i][1] - b
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
    best = Math.min(best, Math.hypot(x - a - dx * t, z - b - dz * t))
  }
  return best
}
export const inCourt = (x, z) => x > -302 && x < -232 && z > -70 && z < -11

// Average neighbouring normals at bends so paving and edge stones join.
export function ribbon(batch, path, width, y, color, offset = 0) {
  const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
  function normal(i) {
    const a = path[i - 1],
      b = path[i],
      w = length(a, b)
    return [(a[1] - b[1]) / w, (b[0] - a[0]) / w]
  }
  let prev
  for (let i = 0; i < path.length; i++) {
    const a = normal(Math.max(1, i)),
      b = normal(Math.min(path.length - 1, i + 1))
    const [x, z] = path[i],
      m = 1 + a[0] * b[0] + a[1] * b[1]
    const pair = [1, -1].map((s) => [
      x + ((a[0] + b[0]) * (offset + (s * width) / 2)) / m,
      y,
      z + ((a[1] + b[1]) * (offset + (s * width) / 2)) / m,
    ])
    if (prev)
      batch.quad(prev[1], prev[0], pair[0], pair[1], color, width / 4, length(path[i - 1], path[i]) / 4)
    prev = pair
  }
}
export function courtGround(map, grass, pavers, stone) {
  map.inRoyalCourt = inCourt
  grass.flat(court, 2.247, 0x79a548, [], 2.7)
  ribbon(pavers, drive, 5.53, 2.263, 0xc09379)
  for (const s of [-1, 1]) ribbon(stone, drive, 0.146, 2.274, 0xf0d4b1, s * 2.75)
  ribbon(pavers, connection, 2.41, 2.278, 0xe9e0ce)
  ribbon(pavers, approach, 2.56, 2.292, 0xf7eddd)
  ribbon(pavers, sidePath, 2.28, 2.281, 0xeadeca)
  pavers.flat(
    [
      [-247.86, -54.96],
      [-236.7, -56.45],
      [-233.1, -35.61],
      [-244, -34.11],
    ],
    2.301,
    0xf2dbbb,
  )
}
