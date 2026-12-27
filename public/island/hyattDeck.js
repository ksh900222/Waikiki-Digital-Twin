import { pool, spa } from './hyattPlan.js'

const oak = 0xcfa16b,
  ivory = 0xfff3dd,
  cream = 0xfff1d7,
  bronze = 0x594432,
  linen = 0xe4ceab,
  teak = 0x995f3a,
  aqua = 0x72b5b3
const R = Math.PI / 2,
  sides = [-1, 1]

// Building lines and openings follow p.2 of the Hyatt plan. Local z
// decreases from the Ewa end (SWIM) toward the Diamond Head end (SHOR).
export function hyattDeck(f) {
  const { frame, box, put, h, W, w, d, bar, bottles, taps, table, chair, round, planter, lamp, fan } = f
  function solid(x, z, l, b, y, c) {
    frame(x, z).foot(l, b)
    box(x, y / 2, z, l, y, b, c)
  }
  function fins(x, z, len, a) {
    const g = frame(x, z, a)
    g.foot(len, 0.16)
    for (let i = 0; i < 16; i++) g.put('board', 0, 0.14 + i * 0.176, 0, len, 0.109, 0.091, teak, 0, 0.16)
  }
  function doors(x, z, a, len, count) {
    // Stacked panes leave the middle bay open.
    for (const s of sides) {
      const end = frame(x, z, a)
      end.box((s * len) / 2, h / 2, 0, 0.174, h, 0.21, cream)
      for (let i = 0; i < count; i++) {
        const q = s * (len / 2 - 0.41 - 0.254 * i)
        const g = frame(x + q * Math.cos(a), z - q * Math.sin(a), a + (i % 2 ? 1 : -1) * 1.194)
        g.foot(0.692, 0.047)
        g.put('glass', 0, 1.371, 0, 0.668, 2.664, 0.034, 0xd1e1dc)
        for (const t of sides) g.box(t * 0.342, 1.371, 0, 0.035, 2.727, 0.061, cream)
        for (const y of [0.035, 2.705]) g.box(0, y, 0, 0.709, 0.062, 0.064, cream)
      }
    }
    frame(x, z, a).box(0, 2.935, 0, len, 0.358, 0.172, cream)
  }
  put('floor', 0, -0.048, -d / 2, w, 0.096, d, 0xe4d0ae)
  box(-W - 0.08, 1.68, -d / 2, 0.16, 3.36, d, 0xcbb696)
  for (const z of [0, -d]) box(0, 3.69, z, w, 7.38, 0.105, 0xd8be98)
  for (const z of [-6.56, -92.76]) {
    const first = z > -20
    const depth = first ? 13.12 : 17.04
    box(-4.1, h + 0.134, z, 15.25, 0.273, depth, cream)
    // A faceted tower rises above each end of the terrace.
    for (const s of [-1, 0, 1]) {
      const g = frame(
        -3.49 + s * 9.61,
        first ? -3.67 + Math.abs(s) * 2.03 : -97.61 - Math.abs(s) * 2.03,
        (first ? Math.PI : 0) - s * (first ? -0.42 : 0.42),
      )
      g.box(0, 31, 0, 10.18, 55, 0.45, linen)
      for (let j = 0; j < 15; j++) {
        const y = 3.59 + j * 3.49
        g.box(0, y + 1.53, 0.29, 9.53, 2.87, 0.17, 0x43505a)
        g.box(0, y, 0.884, 9.98, 0.38, 1.56, linen)
        for (let i = -2; i <= 2; i++) g.box(i * 1.784, y + 1.53, 0.409, 0.082, 2.914, 0.056, bronze)
        g.box(0, y + 0.663, 1.49, 9.716, 0.944, 0.074, 0xb9ae96)
        g.box(0, y + 1.134, 1.49, 9.73, 0.055, 0.088, bronze)
      }
      g.box(-4.834, 31, 0.875, 0.49, 55, 1.65, linen)
    }
    const edge = first ? -13.12 : -84.24
    for (const x of [-10.89, -6.14, -1.39, 3.36]) {
      solid(x, edge, 0.46, 0.53, h, cream)
      for (const side of sides) put('light', x, 1.79, edge + side * 0.275, 0.132, 0.596, 0.041, cream)
    }
    for (const x of [-8.515, -3.765, 0.985]) doors(x, edge, 0, 4.31, 2)
    for (const direction of sides) doors(3.41, z + (direction * depth) / 4, R, depth / 2, 3)
    for (let j = 0; j < 4; j++) {
      const a = z + ((j - 1.5) * depth) / 4
      for (const x of [-9.4, -5.1, -1.04, 2.51]) put('spot', x, h - 0.021, a, 0.133, 0.028, 0.133, cream)
    }
    for (let j = 0; j <= 10; j++) box(5.29, h + 0.083, z + ((j - 5) * depth) / 10, 3.91, 0.23, 0.188, cream)
    box(7.08, h - 0.067, z, 0.244, 0.29, depth, cream)
  }
  // SWIM. A long pale counter faces the glazed wall and pool entrance.
  box(-4.1, 1.54, -0.083, 15.23, 3.08, 0.119, teak)
  put('logo', -5.64, 2.27, -0.157, 2.81, 0.57, 0.037, cream, 0, 0, Math.PI)
  bar(-8.23, -6.57, R, 8.14, bronze, cream, teak)
  bottles(-11.34, -6.59, R, 8.68, 4)
  taps(-8.58, -5.31, R)
  for (const z of [-4.31, -8.69]) {
    const g = frame(-11.28, z, R)
    g.box(0, 2.472, 0.268, 1.439, 0.869, 0.069, bronze)
    g.put('frost', 0, 2.472, 0.314, 1.35, 0.788, 0.02, aqua)
    g.put('board', 0, 0.42, 0.258, 4.33, 0.841, 0.662, teak)
  }
  for (const z of [-2.41, -5.48, -8.48, -11.22]) {
    table(1.518, z, 0x93a8a1, bronze, false, 4)
    table(-3.25, z, 0x93a8a1, bronze, false, 2, R)
  }
  for (const x of [-3.18, -1.992, -0.804]) lamp(x, -8.42, 0.309, 2.3, 0x70d6bd)
  fan(-2.11, -4.08, cream)
  planter(-10.27, -1.25)
  planter(-0.33, -12.594)
  // Pool and spa water are rendered separately. Leave the rounded
  // corners free by shortening the two overlapping collision rectangles.
  for (const b of [pool, spa]) {
    const g = frame(b.x, b.z)
    g.foot(b.w - 0.25, b.d - b.r * 1.1)
    g.foot(b.w - b.r * 1.1, b.d - 0.25)
    for (const s of sides) {
      const x = b.x + s * 1.12
      const edge = b.z + b.d / 2
      let y = 0,
        z = edge + 0.23
      function rail(nextY, nextZ) {
        put(
          'metal',
          x,
          (y + nextY) / 2,
          (z + nextZ) / 2,
          0.048,
          Math.hypot(nextY - y, nextZ - z) + 0.012,
          0.048,
          0xc4d4d3,
          0,
          Math.atan2(nextZ - z, nextY - y),
        )
        y = nextY
        z = nextZ
      }
      for (let j = 0; j <= 10; j++)
        rail(0.49 + 0.36 * Math.sin((j * Math.PI) / 10), edge - 0.13 + 0.36 * Math.cos((j * Math.PI) / 10))
      rail(0, edge - 0.49)
    }
  }
  for (const s of sides) {
    const x = s === 1 ? 10.576 : -0.476
    for (let j = 0; j < 13; j++) {
      const g = frame(x, -18.584 - j * 1.197, -s * R)
      g.foot(0.724, 1.918)
      for (const t of sides) {
        g.put('metal', t * 0.319, 0.279, 0, 0.043, 0.071, 1.939, bronze)
        for (const u of sides) g.put('metal', t * 0.319, 0.151, u * 0.773, 0.042, 0.302, 0.043, bronze)
      }
      g.put('upholstery', 0, 0.376, 0.349, 0.713, 0.118, 1.312, 0xb99873)
      g.put('upholstery', 0, 0.598, -0.602, 0.713, 0.122, 0.798, 0xc7a77d, 0, 0.67)
      if (j % 3 === 0) g.put('fabric', 0, 0.452, 0.57, 0.764, 0.056, 0.397, aqua)
    }
  }
  function shade(x, z, tone) {
    frame(x, z).foot(0.321, 0.321)
    put('metal', x, 1.31, z, 0.068, 2.62, 0.068, bronze)
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5
      const g = frame(x, z, a)
      g.box(0, 2.44, 0.648, 0.485, 0.047, 1.489, tone, 0, 0.28)
      g.box(0, 2.306, 1.151, 0.749, 0.049, 0.576, tone, 0, 0.28)
      g.put('metal', 0, 2.361, 0.663, 0.019, 0.021, 1.412, bronze, 0, 0.28)
    }
  }
  for (const z of [-19.15, -24.82, -30.41, -36.27]) {
    shade(-3.837, z, z === -19.15 ? aqua : cream)
    table(-4.66, z, teak, bronze, true, 2)
  }
  // Shaded daybed between the main pool and the pergola.
  const bed = frame(8.64, -38.32)
  bed.foot(2.94, 2.55)
  bed.box(0, 0.23, 0, 2.82, 0.46, 2.44, teak)
  bed.put('upholstery', 0, 0.555, 0, 2.81, 0.194, 2.45, linen)
  for (const side of sides) {
    bed.put('upholstery', side * 0.653, 0.818, -0.91, 1.193, 0.422, 0.38, cream, 0, 0.31)
    for (const end of sides) {
      bed.box(side * 1.411, 1.218, end * 1.203, 0.093, 2.436, 0.093, teak)
      bed.put('fabric', side * 1.302, 1.538, end * 1.134, 0.18, 1.82, 0.172, ivory)
    }
    bed.put('fabric', side * 0.79, 2.603, 0, 1.665, 0.077, 2.813, linen, 0, 0, -side * 0.247)
  }
  // The wall turns into the atrium on either side of the hot tub.
  for (const s of sides) {
    for (let j = 0; j < 4; j++) {
      const g = frame(-10.34 + j * 0.887, -49.84 + s * (13.053 - j * 0.951), s * 0.803)
      g.foot(1.418, 0.23)
      g.box(0, 0.577, 0, 1.419, 1.154, 0.226, linen)
    }
    for (const x of [-4.91, 5.75]) {
      solid(x, -49.84 + s * 6.929, 0.593, 0.593, 5.958, cream)
      for (const face of sides) {
        put('light', x + face * 0.301, 1.851, -49.84 + s * 6.929, 0.031, 1.73, 0.229, cream)
        put('light', x, 1.851, -49.84 + s * 6.929 + face * 0.301, 0.229, 1.73, 0.031, cream)
      }
    }
    planter(-2.01, -49.84 + s * 4.41)
    planter(3.526, -49.84 + s * 4.41)
  }
  for (let j = -6; j <= 6; j++) box(0.42, 5.98, -49.84 + j * 1.147, 11.19, 0.263, 0.169, cream)
  for (const x of [-4.91, 5.75]) box(x, 5.784, -49.84, 0.341, 0.327, 14.468, cream)
  for (let j = -8; j <= 8; j++) {
    const g = frame(0, -49.84 + j * 0.793)
    g.box(-6.38, 0.579, 0, 0.158, 1.158, 0.806, linen)
  }
  frame(-9.02, -49.84).foot(5.44, 13.496)
  // Nāleʻa terrace and SHOR: woven chairs, timber screens and sliding glass.
  for (const z of [-61.34, -65.86, -70.38, -74.9, -79.42]) {
    for (const x of [-7.65, -2.58, 3.2]) round(x, z, 0.72, oak, linen, 4)
    shade(7.24, z - 0.77, cream)
    table(7.24, z, teak, linen, false, 2, R)
  }
  for (const z of [-86.45, -89.94, -93.43, -96.92]) {
    for (const x of [-8.41, -3.26, 1.93]) round(x, z, 0.612, oak, 0xc99b65, 4)
    round(6.47, z, 0.627, oak, linen, 4)
    lamp(-3.26, z, 0.417, 2.31, ivory)
  }
  for (const z of [-87.33, -92.63, -97.93]) fins(-11.33, z, 4.954, R)
  box(-4.13, 1.554, -101.148, 15.1, 3.11, 0.093, teak)
  put('menu', -4.1, 1.793, -101.065, 2.73, 0.809, 0.049, cream)
  for (let j = 0; j < 34; j++) {
    const z = -1.507 - j * 2.977
    box(W - 0.086, 0.473, z, 0.164, 0.946, 2.977, linen)
    box(W - 0.086, 1.047, z, 0.096, 0.082, 2.977, bronze)
    if (j % 3 === 0) {
      put('metal', W - 0.127, 1.268, z, 0.082, 2.535, 0.082, bronze)
      put('light', W - 0.127, 1.781, z, 0.211, 1.046, 0.211, cream)
    }
    if (j < 5 || j > 11 || j % 3 === 1) planter(W - 0.443, z)
  }
}
