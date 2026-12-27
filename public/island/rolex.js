// Bucherer, International Market Place #101. The showroom panorama fixes
// the leaf wall, paired vitrines, lounge and pendant spacing relative to
// the window. The far consultation area and the dimensions are inferred.
const gold = 0xc8a163,
  oak = 0x765138,
  brass = 0x96713d,
  green = 0x13523c,
  ivory = 0xfff5dd,
  black = 0x242219,
  silver = 0xc3c6c8,
  R = Math.PI / 2,
  sides = [-1, 1]
function timepiece(g, x, y, z, i) {
  const rim = i % 3 ? gold : silver,
    face = [green, ivory, 0x22364c, black][i % 4]
  g.put('upholstery', x, y, z - 0.052, 0.134, 0.156, 0.101, ivory)
  g.put('metal', x, y, z, 0.042, 0.151, 0.011, rim)
  for (const s of sides)
    for (let j = 0; j < 3; j++)
      g.put('metal', x, y + s * (0.043 + j * 0.014), z + 0.009, 0.041, 0.011, 0.009, j % 2 ? rim : silver)
  g.put('tube', x, y, z + 0.015, 0.081, 0.021, 0.081, rim, 0, R)
  g.put('tube', x, y, z + 0.027, 0.069, 0.006, 0.069, face, 0, R)
  const hands = face === ivory ? black : ivory
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6
    g.box(x + 0.029 * Math.sin(a), y + 0.029 * Math.cos(a), z + 0.031, 0.002, 0.006, 0.002, hands, -a)
  }
  for (const s of sides) g.box(x + s * 0.01, y + 0.006, z + 0.032, 0.003, 0.025, 0.002, hands, -s * 1.03)
  g.box(x + 0.042, y, z + 0.015, 0.008, 0.012, 0.011, rim)
}

function vitrine(g, y, first) {
  g.put('board', 0, y + 0.028, 0, 1.074, 0.056, 0.618, oak)
  g.put('metal', 0, y + 0.061, 0, 1.08, 0.012, 0.621, brass)
  g.put('upholstery', 0, y + 0.097, 0, 0.982, 0.06, 0.522, ivory)
  for (let j = 0; j < 4; j++) timepiece(g, (j - 1.5) * 0.231, y + 0.213, 0.077, first + j)
  g.put('glass', 0, y + 0.248, 0, 1.063, 0.36, 0.604, ivory)
  for (const s of sides) {
    g.put('metal', 0, y + 0.426, s * 0.302, 1.068, 0.007, 0.008, 0x809b91)
    g.put('metal', s * 0.53, y + 0.426, 0, 0.007, 0.007, 0.604, 0x809b91)
    for (const t of sides) g.put('metal', s * 0.53, y + 0.249, t * 0.301, 0.005, 0.36, 0.005, 0x839589)
  }
  g.put('light', 0, y + 0.386, -0.291, 1.01, 0.012, 0.009, ivory)
}
function chair(g) {
  g.foot(0.615, 0.61)
  g.put('upholstery', 0, 0.436, 0, 0.605, 0.145, 0.558, green)
  g.put('upholstery', 0, 0.656, -0.249, 0.615, 0.474, 0.108, green)
  for (const s of sides) {
    for (const t of sides) g.put('metal', s * 0.28, 0.338, t * 0.253, 0.032, 0.676, 0.032, brass)
    g.put('metal', s * 0.28, 0.693, 0, 0.048, 0.054, 0.548, gold)
    g.put('upholstery', s * 0.278, 0.608, 0, 0.059, 0.112, 0.495, green)
  }
}

export function furnishRolex({ frame, W, B, h, wall, bounce, plant }) {
  const { put, box } = frame()
  const leaves = wall(-1, -2.99, 0.149)
  leaves.foot(5.96, 0.295)
  leaves.box(0, h / 2, 0, 5.96, h, 0.257, black)
  for (let i = -26; i <= 26; i++) leaves.put('board', i * 0.111, h / 2, 0.133, 0.059, h, 0.08, 0x30261b)
  // Three planted panels separated by vertical walnut fins.
  for (const j of [-1, 0, 1]) {
    leaves.box(j * 1.82, h / 2, 0.18, 1.393, h - 0.16, 0.075, 0x112310)
    for (let i = 0; i < 750; i++) {
      const a = i * 2.39996 + j,
        x = j * 1.82 + 0.055 * ((i % 25) - 12) + 0.07 * Math.sin(a)
      const y = 0.199 + ((h - 0.458) * Math.floor(i / 25)) / 29 + 0.076 * Math.cos(i * 71)
      leaves.put(
        'frond',
        x,
        y,
        0.246 + 0.056 * Math.sin(a),
        0.052 + 0.043 * Math.abs(Math.sin(a)),
        0.135 + 0.152 * Math.abs(Math.cos(i)),
        0.053,
        [0x39612a, 0x1e4526, 0x6c9027, 0x476620, 0x34501e][i % 5],
        a,
        0.45 * Math.cos(i),
        0.24,
      )
    }
  }
  leaves.put('logo', 0, 2.15, 0.412, 1.25, 0.285, 0.029, ivory)
  for (let j = -2; j <= 2; j++) {
    leaves.put('metal', j * 0.042, 2.436, 0.413, 0.022, 0.186, 0.02, gold, -j * 0.225)
    leaves.put('oval', j * 0.064, 2.523, 0.415, 0.041, 0.041, 0.041, gold)
  }
  leaves.put('metal', 0, 2.344, 0.412, 0.183, 0.027, 0.023, gold)
  const desk = frame(-2.44, -4.17, R)
  desk.foot(4.431, 0.83)
  desk.box(0, 0.075, 0, 4.395, 0.15, 0.782, black)
  desk.put('lining', 0, 0.553, 0, 4.358, 0.877, 0.788, 0xe8d9bc)
  desk.put('board', 0, 1.014, 0, 4.45, 0.053, 0.863, oak)
  desk.box(0, 1.046, 0, 4.456, 0.013, 0.866, ivory)
  desk.put('light', 0, 0.977, 0.402, 4.33, 0.014, 0.014, ivory)
  for (const z of [-3.024, -4.89]) {
    vitrine(frame(-2.44, z, R), 1.055, z < -4 ? 3 : 0)
    bounce(-2.42, 2.277, z, 0.692)
    for (const s of sides) {
      put('tube', -2.44, h - 0.444, z + s * 0.385, 0.107, 0.888, 0.107, brass)
      put('spot', -2.44, h - 0.894, z + s * 0.385, 0.093, 0.012, 0.093, ivory)
    }
  }
  const tablet = frame(-2.44, -2.211, R)
  tablet.box(0, 1.204, 0, 0.367, 0.242, 0.025, black, 0, -0.34)
  tablet.box(0, 1.213, 0.014, 0.322, 0.204, 0.01, 0x516474, 0, -0.34)
  tablet.put('metal', 0, 1.073, -0.086, 0.242, 0.039, 0.204, brass)
  plant(-2.45, 1.056, -5.811)
  for (const s of sides) chair(frame(-2.408 + 0.979 * s, -0.662, -s * 1.012))
  frame(-2.408, -0.635).foot(0.591, 0.591)
  put('tube', -2.408, 0.436, -0.635, 0.636, 0.044, 0.636, ivory)
  put('tube', -2.408, 0.215, -0.635, 0.055, 0.43, 0.055, brass)
  put('tube', -2.408, 0.025, -0.635, 0.323, 0.05, 0.323, brass)
  // The surfboard is documented by the boutique. Its mounting is inferred.
  const surf = wall(1, -2.24, 0.19)
  surf.foot(2.89, 0.37)
  surf.put('board', 0, 1.673, 0, 2.89, 2.672, 0.31, oak)
  surf.put('oval', 0, 1.693, 0.249, 2.627, 0.674, 0.174, ivory, 0.228)
  surf.put('oval', 0, 1.693, 0.267, 2.611, 0.538, 0.167, green, 0.228)
  surf.put('metal', 0, 1.693, 0.354, 2.49, 0.021, 0.009, gold, 0.228)
  for (const s of sides) surf.put('light', 0, 1.674 + s * 1.299, 0.158, 2.81, 0.018, 0.02, ivory)
  // Rear sales area with recessed cases and a consultation table.
  for (const s of sides) {
    const bay = wall(1, -5.906 + s * 0.938, 0.36)
    bay.foot(1.858, 0.717)
    bay.put('board', 0, 0.483, 0, 1.858, 0.966, 0.717, oak)
    // The case and overhead wash sit on the same axis.
    for (let i = -6; i <= 6; i++) bay.put('board', i * 0.14, h / 2, -0.314, 0.067, h, 0.081, 0x60402c)
    bay.box(0, 2.177, -0.244, 1.48, 0.994, 0.092, brass)
    bay.put('lining', 0, 2.177, -0.183, 1.425, 0.944, 0.048, ivory)
    bay.put('light', 0, 2.619, -0.144, 1.406, 0.028, 0.02, ivory)
    for (const i of [-1, 0, 1]) {
      bay.box(i * 0.407, 2.044, -0.065, 0.265, 0.032, 0.18, oak)
      timepiece(bay, i * 0.407, 2.14, -0.018, i + 2)
    }
    vitrine(bay, 0.966, s + 2)
    bounce(3.91, 2.295, -5.906 + s * 0.938, 0.556)
  }
  for (let j = -33; j <= 33; j++) put('board', j * 0.13, h / 2, B + 0.079, 0.097, h, 0.15, oak)
  const counter = frame(0.593, -7.895)
  counter.foot(3.02, 0.87)
  counter.put('board', 0, 0.405, 0, 3.01, 0.81, 0.846, oak)
  counter.box(0, 0.826, 0, 3.05, 0.041, 0.872, ivory)
  for (const s of sides) chair(frame(0.59 + 0.765 * s, -6.96, Math.PI))
  for (const s of sides) {
    const niche = frame(0.59 + s * 1.129, B + 0.22)
    put('metal', 0.59 + s * 1.129, h - 0.384, -7.947, 0.025, 0.77, 0.025, brass)
    put('tube', 0.59 + s * 1.129, h - 0.853, -7.947, 0.413, 0.184, 0.413, brass)
    put('spot', 0.59 + s * 1.129, h - 0.95, -7.947, 0.388, 0.014, 0.388, ivory)
    niche.box(0, 1.576, 0, 1.569, 1.74, 0.187, ivory)
    niche.put('light', 0, 2.399, 0.11, 1.535, 0.043, 0.028, ivory)
    niche.put('metal', 0, 1.589, 0.101, 1.421, 1.536, 0.044, green)
    for (const j of [-1, 0, 1]) timepiece(niche, j * 0.371, 1.573, 0.227, 2 + j)
  }
}
