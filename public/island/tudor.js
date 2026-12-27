// Kalākaua Avenue. The entrance display and rear bar are separated by
// a return wall. Local +Z faces the visitor at each cabinet.
export function furnishTudor({ frame, W, B, h, slab, bounce, wall, plant, white }) {
  const { put, box } = frame(),
    R = Math.PI / 2,
    red = 0xba1028,
    black = 0x25232c,
    pewter = 0x4a4951,
    steel = 0xc1c1bf,
    plaster = 0xe3e1df
  function watch(g, x, y, z, s, face) {
    const d = s * 0.058
    g.put('metal', x, y, z, d * 0.64, 2.37 * d, d * 0.19, steel)
    g.put('tube', x, y, z + d * 0.16, d, d * 0.32, d, steel, 0, R)
    g.put('tube', x, y, z + d * 0.33, d * 0.85, d * 0.04, d * 0.85, face, 0, R)
    if (s > 1.4) {
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6
        g.box(
          x + 0.349 * d * Math.sin(angle),
          y + 0.349 * d * Math.cos(angle),
          z + d * 0.363,
          0.024 * d,
          0.081 * d,
          0.017 * d,
          white,
          -angle,
        )
      }
      g.box(x, y - 0.15 * d, z + 0.42 * d, 0.014 * d, 0.44 * d, 0.02 * d, red, 0.22)
      g.put('metal', x + 0.522 * d, y, z, 0.1 * d, 0.18 * d, 0.163 * d, steel)
      for (let i = -4; i <= 4; i++)
        if (Math.abs(i) >= 2) g.box(x, y + i * 0.245 * d, z + 0.113 * d, 0.57 * d, 0.047 * d, 0.032 * d, pewter)
    }
    for (const sign of [-1, 1])
      g.box(
        x + d * 0.12 * sign,
        y + d * 0.09,
        z + d * 0.39,
        d * 0.045,
        d * 0.31,
        d * 0.026,
        white,
        -sign * 0.93,
      )
  }
  function vitrine(g, len, n) {
    g.foot(len, 0.6)
    g.box(0, 0.47, 0, len - 0.04, 0.94, 0.55, black)
    g.box(0, 0.93, 0, len, 0.06, 0.6, plaster)
    g.put('light', 0, 0.978, -0.23, len - 0.04, 0.018, 0.029, white)
    for (let i = 0; i < n; i++) {
      const x = ((i - (n - 1) / 2) * len) / n
      g.box(x, 1, 0, 0.235, 0.079, 0.18, red)
      g.put('upholstery', x, 1.105, 0, 0.139, 0.159, 0.092, white)
      watch(g, x, 1.121, 0.056, 1.28, [black, red, 0x23426b][i % 3])
    }
    g.put('glass', 0, 1.167, 0, len, 0.41, 0.59, white)
    for (const sign of [-1, 1]) g.put('metal', 0, 1.375, 0.29 * sign, len, 0.009, 0.009, steel)
  }
  function cluster(x, z, count) {
    for (let i = 0; i < count; i++) {
      const a = (2 * Math.PI * i) / count,
        px = x + 0.46 * Math.cos(a),
        pz = z + 0.22 * Math.sin(a),
        y = 2.24 + (i % 3) * 0.135
      put('metal', px, (y + h) / 2, pz, 0.009, h - y, 0.009, black)
      put('oval', px, y, pz, 0.236, 0.219, 0.236, i % 3 ? steel : red)
      put('spot', px, y - 0.084, pz, 0.168, 0.032, 0.168, white)
    }
  }
  // Window, side screen and freestanding table.
  const screen = frame(-3.07, -1.68, R)
  screen.foot(2.88, 1.47, -0.671)
  screen.box(0, h / 2, -0.73, 2.88, h, 1.415, black)
  screen.put('surf', 0, h / 2, 0, 2.87, h, 0.115, white)
  vitrine(frame(-3.34, -4.31, R), 2.12, 5)
  const table = frame(1.6, -1.66)
  table.foot(2.26, 0.88)
  for (const sign of [-1, 1]) table.box(sign * 0.661, 0.524, 0, 0.283, 1.048, 0.66, black)
  table.box(0, 0.525, 0, 1.17, 1.05, 0.512, red)
  table.box(0, 1.05, 0, 2.26, 0.086, 0.88, black)
  table.box(0, 1.098, 0, 2.235, 0.013, 0.85, plaster)
  for (const sign of [-1, 1]) {
    const x = 0.82 * sign
    table.box(x, 1.137, 0, 0.418, 0.06, 0.4, black)
    table.box(x, 1.187, 0, 0.328, 0.043, 0.299, red)
    table.put('upholstery', x, 1.295, 0, 0.128, 0.172, 0.091, white)
    watch(table, x, 1.31, 0.058, 1.44, sign === 1 ? red : black)
    table.put('glass', x, 1.334, 0, 0.4, 0.403, 0.387, white)
    for (const dx of [-0.19, 0.19]) table.put('metal', x + dx, 1.334, 0.19, 0.006, 0.403, 0.006, steel)
    table.put('metal', x, 1.535, 0.19, 0.388, 0.006, 0.006, steel)
  }
  table.box(0, 1.212, 0, 1.02, 0.086, 0.49, black, 0, 0.264)
  for (let j = -2; j <= 2; j++) watch(table, j * 0.187, 1.31, 0.046, 1.78, j % 2 ? black : 0x214b77)
  cluster(1.6, -1.66, 5)
  bounce(1.6, 2.16, -1.66, 1.18)
  // The surfboard marks the turn into the second room.
  const corner = -0.32
  const len = W - corner
  frame(corner + len / 2, -3.49).foot(len, 0.36)
  box(corner + len / 2, h / 2, -3.49, len, h, 0.36, plaster)
  box(corner, 0.5 * h, -3.97, 0.18, h, 1.24, plaster)
  frame(corner, -3.97).foot(0.18, 1.24)
  put('logo', 1.59, 2.086, -3.285, 1.84, 0.248, 0.035, white)
  box(1.59, 2.401, -3.28, 0.17, 0.16, 0.045, red)
  box(1.59, 2.327, -3.28, 0.12, 0.12, 0.042, red, 0.785)
  for (const sign of [-1, 1]) box(1.59 + 0.33 * sign, 1.425 - sign * 0.119, -3.25, 0.55, 0.55, 0.083, red)
  put('menu', 1.59, 1.425, -3.161, 0.98, 0.57, 0.077, white)
  const surf = frame(-0.583, -3.88, -R)
  surf.foot(0.58, 0.295)
  surf.put('oval', 0, 1.063, 0, 0.56, 2.16, 0.123, 0xc5bc24, -0.098)
  surf.box(0, 1.02, 0.062, 0.018, 1.98, 0.01, black, -0.098)
  for (let i = -1; i <= 1; i++) surf.box(0.014, 1.13 + i * 0.07, 0.065, 0.483, 0.045, 0.012, black, -0.098)
  const media = wall(1, -1.78, 0.15)
  media.foot(2.84, 0.295)
  media.box(0, h * 0.445, 0, 2.84, h * 0.89, 0.28, pewter)
  media.box(0, 1.405, 0.154, 2.31, 0.941, 0.07, black)
  media.box(0, 1.408, 0.198, 1.17, 0.802, 0.029, 0x0f3456)
  watch(media, 0, 1.404, 0.233, 5.42, black)
  for (const sign of [-1, 1]) {
    media.box(sign * 0.899, 1.405, 0.2, 0.48, 0.807, 0.042, red)
    watch(media, sign * 0.899, 1.4, 0.245, 2.36, black)
    media.put('glass', sign * 0.899, 1.405, 0.31, 0.48, 0.807, 0.116, white)
  }
  // Rear hospitality bar, staggered lit shelving, stools and sales counter.
  const back = wall(1, -5.43, 0.31)
  slab(back, 3.33, 0.59, 0.905, black)
  back.box(0, 1.769, -0.21, 3.34, 1.805, 0.13, black)
  for (let j = 0; j < 3; j++) {
    const y = 0.948 + j * 0.557
    back.box(0, y, -0.026, 3.32, 0.043, 0.444, pewter)
    back.put('light', 0, y + 0.495, 0.071, 3.25, 0.014, 0.022, white)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.657
      back.box(x - 0.308, y + 0.26, -0.04, 0.028, 0.548, 0.396, pewter)
      if ((i + j) % 2) {
        back.box(x, y + 0.202, -0.02, 0.31, 0.349, 0.073, [red, steel, 0x294261][j], 0, -0.12)
        watch(back, x, y + 0.203, 0.045, 1.53, black)
      } else
        for (let t = -1; t <= 1; t++) {
          const u = x + t * 0.144
          back.put('tube', u, y + 0.171, 0, 0.111, 0.298, 0.111, 0x24534a)
          back.put('tube', u, y + 0.35, 0, 0.051, 0.101, 0.051, steel)
          back.put('tube', u, y + 0.135, 0, 0.115, 0.097, 0.115, t === 1 ? red : white)
        }
    }
  }
  const bar = frame(2.43, -5.455, -R)
  slab(bar, 2.81, 0.737, 1.013, black)
  bar.box(0, 1.02, 0, 2.84, 0.05, 0.781, plaster)
  for (let i = -1; i <= 1; i++) {
    const g = frame(1.7, -5.45 + i * 0.741)
    g.foot(0.405, 0.406)
    g.put('tube', 0, 0.348, 0, 0.069, 0.681, 0.069, steel)
    g.put('tube', 0, 0.031, 0, 0.39, 0.048, 0.39, black)
    g.put('upholstery', 0, 0.69, 0, 0.418, 0.127, 0.42, pewter)
  }
  for (let i = 0; i < 11; i++)
    put(
      'oval',
      2.39 + 0.14 * Math.sin(i * 2.4),
      1.54 + i * 0.008,
      -4.43 + 0.14 * Math.cos(i * 2.4),
      0.112,
      0.116,
      0.118,
      red,
    )
  plant(2.39, 1.05, -4.43)
  vitrine(frame(1.89, B + 0.617), 3.18, 9)
  for (const x of [0.71, 2.12]) {
    box(x, h - 0.087, -6.11, 1.274, 0.179, 3.818, black)
    put('light', x, h - 0.184, -6.11, 1.198, 0.024, 3.71, white)
  }
  bounce(1.56, 2.29, -6, 1.25)
  // Red slatted divider and lounge.
  frame(-2.27, B + 0.282).foot(3.28, 0.184)
  for (let i = -10; i <= 10; i++) box(-2.27 + i * 0.157, 1.256, B + 0.282, 0.081, 2.51, 0.153, red)
  for (let i = -5; i <= 5; i++) {
    const y = 1.141 + 0.54 * Math.pow(i / 5, 2)
    box(-2.27 + i * 0.157, y, B + 0.374, 0.081, 0.132, 0.026, white)
    box(-2.27 + i * 0.157, 2.07, B + 0.374, 0.081, 0.122, 0.026, white)
    if (Math.abs(i) === 5 || i === 0)
      box(-2.27 + i * 0.157, (y + 2.07) / 2, B + 0.374, 0.081, 2.07 - y, 0.026, white)
  }
  for (const s of [-1, 1]) {
    const chair = frame(-2.86 + s * 0.932, -6.807, -s * 0.81)
    chair.foot(0.741, 0.719)
    chair.put('upholstery', 0, 0.341, 0, 0.732, 0.276, 0.732, steel)
    chair.put('upholstery', 0, 0.732, -0.303, 0.723, 0.692, 0.138, plaster, 0, -0.154)
    for (const k of [-1, 1]) chair.put('metal', k * 0.344, 0.356, 0, 0.032, 0.712, 0.604, pewter)
  }
  cluster(-2.75, -6.37, 3)
  bounce(-2.69, 2.01, -6.34, 0.91)
}
