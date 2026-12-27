// Unit 30. The pool passage faces the long side of the same room.
// Three glazed bays share a timber spine. Counter positions are estimated.
export function furnishGems({ frame, W, B, h, white, ink, gold, wall, returnView, bounce, plant, till }) {
  const R = Math.PI / 2,
    koa = 0x874c34,
    velvet = 0x771733,
    peach = 0xffdab2
  const { box, put } = frame()
  function bust(g, x, y, s, shade, stone) {
    g.box(x, y + 0.025, 0, 0.264 * s, 0.05, 0.181, shade)
    g.put('cone', x, y + 0.174 * s, 0, 0.255 * s, 0.316 * s, 0.143, shade)
    g.put('oval', x, y + 0.235 * s, 0, 0.33 * s, 0.162 * s, 0.153, shade)
    g.put('tube', x, y + 0.32 * s, 0, 0.153 * s, 0.107 * s, 0.123, shade)
    g.put('loop', x, y + 0.216 * s, 0.082, 0.213 * s, 0.204 * s, 0.147, gold)
    g.put('gem', x, y + 0.107 * s, 0.094, 0.044 * s, 0.063 * s, 0.028, stone)
  }
  function bracelets(g, x, y) {
    for (const sign of [-1, 1]) g.box(x + sign * 0.167, y + 0.116, 0, 0.023, 0.233, 0.045, koa)
    g.put('tube', x, y + 0.196, 0, 0.117, 0.406, 0.116, ink, R)
    for (let i = -3; i <= 3; i++)
      g.put('tube', x + i * 0.043, y + 0.196, 0, 0.13, 0.021, 0.13, i % 2 ? gold : white, R)
  }
  function tray(g, x, y) {
    g.box(x, y + 0.04, 0, 0.47, 0.079, 0.24, white)
    for (let i = -2; i <= 2; i++) {
      g.put('ring', x + i * 0.076, y + 0.103, 0, 0.049, 0.049, 0.081, gold, 0, -0.32)
      g.put('gem', x + i * 0.076, y + 0.128, 0, 0.019, 0.017, 0.019, i % 2 ? white : 0x239aa1)
    }
  }
  // Continuous backing also seals the narrow gaps between window frames.
  box(W - 0.426, h / 2, B / 2, 0.062, h, -B, 0x603824)
  for (const s of [-1, 1]) box(s * (W - 0.177), h / 2, -0.044, 0.362, h, 0.089, koa)
  for (let bay = -1; bay <= 1; bay++) {
    const z = -5.955 + bay * 3.616
    frame(W - 0.428, z).foot(0.85, 3.616)
    // The opaque backing hides the opposite set of goods in either projection.
    const side = returnView ? 1 : -1
    const g = frame(W - 0.426 + side * 0.236, z, side * R)
    g.put('board', 0, 0.313, 0, 3.61, 0.626, 0.362, koa)
    g.box(0, 2.694, 0, 3.61, 0.54, 0.36, koa)
    for (let i = -1; i <= 1; i++) g.box(i * 1.777, 1.53, 0, 0.051, 1.813, 0.366, koa)
    for (let row = 0; row < 3; row++) {
      const y = 0.64 + row * 0.593
      g.box(0, y, 0, 3.56, 0.034, 0.372, row ? koa : white)
      g.put('light', 0, y + 0.548, 0.108, 3.46, 0.015, 0.043, peach)
      for (let j = 0; j < 8; j++) {
        const x = (j - 3.5) * 0.436,
          seed = Math.abs(j + bay * 5 + row * 3 + side)
        if (row === 0) {
          if (returnView && bay === -1 && j === 6) continue
          if (j % 2) continue
          if (seed % 3) tray(g, x + 0.204, y)
          else bracelets(g, x + 0.204, y)
        } else if (seed % 5 === 0) bracelets(g, x, y)
        else
          bust(
            g,
            x,
            y + 0.018,
            0.88 + (seed % 4) * 0.125,
            [white, ink, white, velvet][seed % 4],
            seed % 2 ? white : 0x25c1bd,
          )
      }
    }
    if (side < 0) g.put('glass', 0, 1.523, 0.184, 3.532, 1.79, 0.014, white)
  }
  if (returnView) {
    plant(W - 0.19, 0.663, -10.962)
    return
  }
  function showcase(g, len) {
    g.foot(len, 0.59)
    g.put('board', 0, 0.346, 0, len, 0.692, 0.58, koa)
    g.box(0, 0.711, 0, len, 0.041, 0.59, velvet)
    for (let j = -3; j <= 3; j++) {
      const x = (j * len) / 7
      if (j % 3 === 0) bracelets(g, x, 0.736)
      else bust(g, x, 0.733, 0.91, j % 2 ? white : ink, white)
    }
    g.put('glass', 0, 0.945, 0, len, 0.431, 0.586, white)
    for (const t of [-1, 1]) g.put('metal', 0, 1.16, t * 0.289, len, 0.018, 0.022, gold)
    g.put('light', 0, 1.127, 0.254, len, 0.015, 0.021, peach)
  }
  // A low island leaves both long aisles clear.
  for (const z of [-3.5, -6.96]) showcase(wall(-1, z, 0.347), 3.19)
  const island = frame(-0.87, -5.97, R)
  island.foot(3.03, 0.907)
  island.put('board', 0, 0.397, 0, 2.94, 0.794, 0.83, koa)
  island.box(0, 0.804, 0, 3.02, 0.056, 0.902, velvet)
  for (let j = -2; j <= 2; j++) {
    const g = frame(-0.87, -5.97 + j * 0.568, R)
    tray(g, 0, 0.835)
    for (const t of [-1, 1]) g.put('upholstery', 0, 0.917, 0.264 * t, 0.461, 0.14, 0.204, white)
    for (let i = -2; i < 3; i++) g.put('loop', i * 0.079, 0.925, -0.264, 0.2, 0.167, 0.29, gold, 0, 0, R)
  }
  island.put('glass', 0, 0.99, 0, 3.014, 0.322, 0.901, white)
  for (const s of [-1, 1]) {
    island.put('metal', 0, 1.151, 0.448 * s, 3.03, 0.019, 0.019, gold)
    island.put('light', 0, 1.122, 0.428 * s, 2.94, 0.012, 0.019, peach)
    island.put('metal', s * 1.509, 1.151, 0, 0.021, 0.019, 0.91, gold)
  }
  showcase(frame(-0.71, B + 1.49), 3.858)
  till(0.93, B + 1.49, 1.16)
  put('board', -0.71, 1.41, B + 0.04, 4.92, 2.82, 0.076, koa)
  put('logo', -0.71, 1.945, B + 0.103, 3.419, 0.548, 0.049, white)
  plant(1.94, 0, B + 0.857)
  for (const z of [-2.29, -5.91, -9.52]) {
    put('light', 1.45, h - 0.043, z, 0.116, 0.061, 2.971, white)
    bounce(1.758, 2.189, z, 1.035)
  }
  bounce(-1.57, 2.14, -5.97, 0.906)
}
