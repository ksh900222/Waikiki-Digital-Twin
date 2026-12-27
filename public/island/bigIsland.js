// Waikiki Shopping Plaza 102. Seaside faces +Z and Lauula faces +X.
// The bay boundary and kitchen depth are estimates, not survey coordinates.
export const islandBurger = 'Big Island Burgers'
export const islandViews = {
  entry: ['시사이드 출입구', 0, -0.72, -0.085, -0.068],
  case: ['주문대와 오픈 키친', -0.56, -3.417, 0.026, 0.072],
  tables: ['창가 좌석', 0.28, -4.734, 0.61 + Math.PI / 2, -0.131],
  side: ['라우울라 거리 유리창', 1.183, -2.214, 1.576, -0.028],
  glass: ['네온사인과 보도', 1.059, -3.942, 2.931, -0.03],
}
const coffee = 0x442e29,
  coal = 0x212125,
  brass = 0xd69e56,
  cream = 0xf3ead8,
  oak = 0xa16d48,
  metal = 0xb7babc,
  leaf = 0x37552e
const W = 4.55,
  H = 3.664,
  run = 4.046
export function plaza102(rows) {
  return rows.map((row) => {
    if (row[4] !== 'Honolulu Souvenirs') return row
    // Reserve the first part of the former souvenir frontage for the corner window.
    const [x, z, a, w, ...rest] = row,
      shift = 2.022
    return [x + Math.cos(a) * shift, z - Math.sin(a) * shift, a, w - 2 * shift, ...rest]
  })
}
function blade(c, w, h) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#fff3dc'
  c.font = 'bold 22px Georgia'
  c.fillText('BIG ISLAND', w / 2, h * 0.258, w * 0.93)
  c.fillText('B U R G E R', w / 2, h * 0.748, w * 0.89)
}
function pattern(c, w, h) {
  c.fillStyle = '#162b29'
  c.fillRect(0, 0, w, h)
  for (let j = 0; j < 13; j++) {
    c.strokeStyle = j % 2 ? '#2e6554' : '#387a67'
    c.lineWidth = 2
    c.beginPath()
    c.moveTo((j * w) / 12, h)
    c.quadraticCurveTo(w * 0.46, h * 0.18, w * 0.44, 0)
    c.stroke()
  }
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'italic bold 43px Georgia'
  c.fillStyle = '#f8bf57'
  c.fillText('Big Island Burger', w * 0.5, h * 0.54, w * 0.91)
}
export function islandFront(f) {
  const g = f.sub(0, 0.421),
    side = g.sub(W + 0.48, -run / 2, Math.PI / 2)
  function glaze(face, edges, door, title) {
    const panes = [],
      y = 2.235 + H / 2
    for (const [i, x] of edges.entries()) {
      face.box(x, y, 0.107, 0.085, H, 0.131, coal)
      if (!i) continue
      const a = edges[i - 1],
        span = x - a - 0.088,
        u = (a + x) / 2
      if (i !== door) {
        panes.push([u, -0.611, 0.067, span, 2.333])
        face.box(u, 2.318, 0.12, span, 0.166, 0.146, coal)
      }
      panes.push([u, 1.213, 0.067, span, 1.153])
      face.box(u, 4.676, 0.103, span, 0.104, 0.135, coal)
    }
    const width = edges.at(-1) * 2
    face.room(0, y, 0, width, H, title, 3, panes, door ? [0, 0.903, 0.045, 0] : undefined)
    face.box(0, 6.31, 0.259, width, 0.839, 0.596, coffee)
    for (let i = 0; i < 3; i++) face.box(0, 5.955 + i * 0.365, 0.561, width, 0.024, 0.024, coal)
  }
  glaze(g, [-W, -3.29, -2.061, -0.903, 0.903, 2.081, 3.312, W], 4, islandBurger)
  glaze(side, [-run / 2, -0.664, 0.664, run / 2], 0, {
    main: islandBurger,
    returnOrigin: { x: W, z: -run / 2 },
  })
  g.box(4.54, 4.543, -0.113, 1.25, 4.616, 1.363, cream)
  g.sign(-0.23, 5.292, 0.198, 7.697, 1.075, pattern, '#183a2e', '#efc55d')
  for (const [u, label] of [
    [-2.674, 'FRESH FRIES'],
    [2.682, 'COLD BEER'],
  ]) {
    g.sign(u, 4.078, 0.167, 1.102, 0.376, label, '#332439', '#ff68dc', 'bold SIZE Arial')
    g.solid('glow', u, 3.869, 0.165, 0.728, 0.018, 0.019, 0xf948c3)
  }
  const b = g.sub(4.342, 1.068, Math.PI / 2)
  b.box(0, 6.134, 0, 1.676, 0.866, 0.204, coffee)
  for (const angle of [0, Math.PI])
    b.sub(0, 0, angle).sign(0, 6.134, 0.106, 1.609, 0.811, blade, '#462f27', '#fff4d7')
  for (const x of [-3.311, 2.925]) {
    g.solid('koa', x, 2.563, 1.483, 2.177, 0.651, 0.623, oak)
    for (let j = -3; j <= 3; j++) {
      g.plant(x + j * 0.275, 2.861, 1.461, 0.833 + 0.36 * Math.sin(j * 4.35 + x), j + 11, true)
      if (j % 3 === 0) g.block(x + j * 0.275, 1.483, 0.441)
    }
    g.lamp(x, 5.79, 0.87, 3.14)
  }
  for (const z of [0.324, 1.112, 1.816]) g.box(4.284, 2.774, z, 0.05, 1.064, 0.05, coal)
  g.box(4.284, 3.314, 1.067, 0.066, 0.059, 1.544, coal)
}
export function islandBoard(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#302b29'
  c.fillRect(0, 0, 512, 256)
  c.fillStyle = '#395535'
  c.fillRect(0, 0, 512, 64)
  c.fillStyle = '#fff1ce'
  c.font = 'bold 34px Georgia'
  c.fillText('100% HAWAI‘I BEEF', 256, 32, 486)
  const columns = [
    ['BURGERS', 'Big Island Burger', 'The Knockout', 'Big Island Beef'],
    ['FRESH CUT FRIES', 'Hand Cut Potatoes', 'Fries & Sides', 'Cold Drinks'],
  ]
  columns.forEach(([title, ...items], i) => {
    const x = 127 + i * 256
    c.fillStyle = '#f4ce86'
    c.font = 'bold 21px Georgia'
    c.fillText(title, x, 114, 225)
    c.fillRect(x - 108, 134, 216, 2)
    c.font = '17px Georgia'
    c.fillStyle = '#fff4dc'
    items.forEach((line, k) => c.fillText(line, x, 150 + 28 * k, 225))
  })
  c.fillRect(255, 107, 2, 122)
}
export function islandDining({ frame, box, put, h, chair, table, lamp, bounce }) {
  // The inside wall continues from the end of the Lauula glazing to the kitchen.
  box(W + 0.038, h / 2, -(9.48 + run) / 2, 0.076, h, 9.48 - run, 0x554738)
  box(W - 0.19, h / 2, -0.227, 0.394, h, 0.454, cream)
  frame(W - 0.19, -0.227).foot(0.394, 0.454)
  for (const x of [-3.777, -1.28, 1.28, 3.777]) {
    box(x, h - 0.139, -4.72, 0.149, 0.272, 9.44, coal)
    for (const z of [-1.774, -4.76, -7.724]) put('light', x, h - 0.286, z, 0.056, 0.027, 1.488, 0xffdda6)
  }
  // Two tops with bent backrests and a high communal rail.
  for (const x of [-3.28, 3.28])
    for (const z of [-1.411, -3.926]) {
      table(x, z, oak, coal, false, 2)
      lamp(x, z, 0.24, 2.493, brass)
      for (const s of [-1, 1])
        for (let i = -4; i <= 4; i++) {
          const a = i * 0.287
          box(
            x + 0.227 * Math.sin(a),
            0.963,
            z + s * (0.708 + 0.222 * Math.cos(a)),
            0.076,
            0.052,
            0.054,
            oak,
            0,
            0,
            -s * a,
          )
        }
    }
  const rail = frame(-1.786, -2.314)
  rail.foot(0.648, 3.136)
  rail.put('board', 0, 1.01, 0, 0.652, 0.084, 3.156, oak)
  for (const s of [-1, 1]) rail.box(0, 0.504, 1.298 * s, 0.478, 1.008, 0.071, coal)
  for (let j = -1; j <= 1; j++) chair(-1.118, -2.313 + j * 0.951, Math.PI / 2, metal, true, false)
  // Timber-faced counter, registers, pickup shelf and ticket slips.
  const bar = frame(-0.373, -6.622)
  bar.foot(7.614, 1.066)
  bar.box(0, 0.535, 0, 7.61, 1.07, 1.047, coffee)
  for (let j = 0; j < 7; j++)
    bar.put('board', 0, 0.104 + j * 0.142, 0.534, 7.582, 0.136, 0.042, j % 2 ? 0x916348 : 0x815439)
  bar.box(0, 1.093, 0, 7.706, 0.092, 1.114, coal)
  for (const x of [-1.467, 0.682]) {
    bar.box(x, 1.277, 0.076, 0.087, 0.302, 0.116, coal)
    bar.box(x, 1.464, 0.076, 0.448, 0.288, 0.045, coal, 0, -0.17)
    bar.box(x, 1.457, 0.103, 0.411, 0.246, 0.012, 0x85adbf, 0, -0.17)
  }
  for (let i = 0; i < 11; i++) {
    const x = 1.182 + i * 0.22
    bar.put('tube', x, 1.272, 0.175, 0.146, 0.264, 0.146, i % 2 ? cream : 0x995233)
    bar.put('tube', x, 1.432, 0.175, 0.084, 0.078, 0.084, metal)
  }
  for (let i = 0; i < 6; i++) bar.box(-3.244 + i * 0.234, 1.273, 0.419, 0.216, 0.272, 0.013, cream, 0, -0.16)
  // Suspended chalkboard under a green fascia with cage lights.
  box(-0.396, 3.361, -6.515, 7.955, 0.596, 0.26, leaf)
  put('stallSign', -0.396, 3.249, -6.368, 3.294, 0.267, 0.041, 0)
  box(-0.396, 2.564, -6.507, 5.97, 0.922, 0.139, coffee)
  put('menu', -0.396, 2.564, -6.427, 5.836, 0.854, 0.029, cream)
  for (let j = 0; j < 9; j++) {
    const x = -3.37 + j * 0.824
    put('metal', x, 1.29, -7.91, 0.463, 0.387, 0.512, j % 3 ? metal : coal)
    box(x, 1.547, -7.924, 0.459, 0.106, 0.521, coal)
    box(x, 1.819, -8.136, 0.019, 0.509, 0.023, metal)
    box(x, 1.966, -8.135, 0.264, 0.154, 0.053, cream)
  }
  box(-0.04, 1.066, -8.159, 7.921, 0.094, 1.013, metal)
  box(-0.04, 2.182, -8.125, 7.931, 0.077, 0.427, metal)
  put('light', -0.04, 2.128, -8.012, 7.814, 0.033, 0.16, cream)
  for (const x of [-2.594, -0.415, 1.764]) {
    lamp(x, -5.884, 0.098, 3.074, brass)
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4
      box(x + 0.132 * Math.sin(a), 3.075, -5.884 + 0.132 * Math.cos(a), 0.012, 0.317, 0.012, coal)
    }
  }
  for (const x of [-3.248, -1.226, 0.796, 2.818]) {
    frame(x, -8.79).foot(1.973, 1.254)
    put('metal', x, 0.507, -8.79, 1.97, 1.015, 1.254, metal)
    put('metal', x, 2.621, -8.78, 1.988, 0.565, 1.354, metal)
    put('light', x, 2.326, -8.56, 1.825, 0.02, 0.121, cream)
    for (const s of [-1, 1]) {
      box(x + s * 0.474, 0.499, -8.153, 0.917, 0.874, 0.021, 0x858789)
      box(x + s * 0.474, 0.823, -8.126, 0.402, 0.024, 0.047, coal)
      put('metal', x + s * 0.471, 1.134, -8.464, 0.803, 0.211, 0.486, coal)
    }
  }
  bounce(0, 2.184, -7.456, 3.514)
}
