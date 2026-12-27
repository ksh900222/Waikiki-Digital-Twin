import { cookieFronts, cookieTrim } from './cookies.js'
// Distances in metres inferred from case modules and door leaves.
// The aperture is centred on the room, the customer entrance may be offset.
export const fronts = {
  ...cookieFronts,
  'Nā Hōkū': [6.46, 0, 1.069, 'NĀ HŌKŪ', '#123550', '#ffebbf'],
  'Kai Aloha Supply': [5.46, 0, 1.654, 'Kai Aloha Supply', '#22365e', '#fff6de'],
  'Florence Marine X': [5.48, 0, 1.393, 'F L O R E N C E', '#dcd9d4', '#18191c'],
  'SoHa Living': [6.26, 0, 1.142, 'SoHa LIVING', '#faf5ed', '#a1312c'],
  'Hawaii Swim Collective': [4.46, 0, 0.915, 'HAWAI‘I SWIM COLLECTIVE', '#d4e6ec', '#244452'],
  'Tori Richard': [6.54, 0, 1.052, 'T O R I   R I C H A R D', '#183245', '#96dcff'],
  'Holoholo Café & Market': [7.92, 0, 1.367, 'HOLOHOLO', '#303231', '#f6dd42'],
  Mikawon: [2.17, 0, 0.86, 'Korean Restaurant', '#fff2d5', '#a23828'],
  'Musubi & Bento IYASUME': [3.48, 0, 0.788, 'Musubi & Bento  IYASUME', '#fff7e9', '#272329'],
  'Musubi Cafe Iyasume': [4.83, 1.578, 0.724, 'MUSUBI CAFÉ  IYASUME', '#fff1d6', '#b13323'],
  'Musubi Cafe Iyasume Monarch': [5.894, 0, 0.959, 'MUSUBI CAFE  IYASUME', '#fff6dc', '#de551e'],
  Jamba: [5.46, 0, 0.967, 'Jamba Juice', '#453d32', '#b8de42'],
}
const dark = 0x302826,
  oak = 0xb47540,
  white = 0xfef5da,
  metal = 0xa9aaa4,
  R = Math.PI / 2
// The linear red channel indexes the six label columns.
const packet = Array.from({ length: 6 }, (_, i) => Math.round(255 * (i / 5) ** (1 / 2.2)) << 16)
const fruit = [0xf5c644, 0xdb5141, 0x87a450, 0xe28733, 0x458690, 0x905033]
export function shopFront(f, name, w, y, h, top) {
  const [span, door, half, text, bg, fg] = fronts[name]
  const market = name === 'Holoholo Café & Market',
    korean = name === 'Mikawon',
    juice = name === 'Jamba',
    tori = name === 'Tori Richard'
  const b = y - h / 2,
    frame = korean ? 0x713b26 : market || juice || tori ? metal : dark
  const glass = []
  // Leave the open leaf clear in both passes. Include the transom above it.
  const height = Math.min(2.4, h - 0.14)
  for (const s of [-1, 1]) {
    const edge = door + s * half
    const end = (s * span) / 2,
      len = Math.abs(end - edge)
    if (len > 0.041) glass.push([(edge + end) / 2, 0, 0.085, len, h])
    const pier = (w - span) / 2
    f.solid('plaster', (s * (w - pier)) / 2, y, 0.325, pier, h, 0.449, korean ? 0xf3e6cd : juice ? 0x797f77 : 0xd8b896)
    for (const x of [edge, end]) f.box(x, y, 0.433, 0.082, h, 0.102, frame)
  }
  glass.push([door, height / 2, 0.085, 2 * half, h - height])
  f.room(0, y, 0.31, span, h, name, 3, glass, [door, half, 0.041, 0])
  f.box(0, b + height, 0.447, span, 0.075, 0.094, frame)
  f.box(0, top - 0.389, 0.423, w, 0.811, 0.467, korean ? white : frame)
  if (Object.hasOwn(cookieFronts, name)) return cookieTrim(f, name, span, half, b, top)
  if (name === 'Florence Marine X' || name === 'Kai Aloha Supply' || name === 'SoHa Living' || name === 'Nā Hōkū') {
    const flag = name === 'Florence Marine X'
    const color = parseInt(bg.slice(1), 16)
    f.box(0, top - 0.409, 0.619, w, 0.836, 0.152, color)
    f.sign(
      0,
      top - 0.402,
      0.708,
      flag ? 2.31 : 3.87,
      0.597,
      text,
      bg,
      fg,
      flag ? 'bold SIZE Arial' : name === 'Kai Aloha Supply' ? 'italic SIZE Georgia' : 'SIZE Georgia',
    )
    for (const s of [-1, 1]) {
      f.box(s * half, b + 1.228, 0.499, 0.081, 2.453, 0.139, flag ? dark : color)
      if (flag) {
        f.box(s * 1.942, top - 0.421, 0.847, 0.031, 0.053, 0.49, dark)
        for (let i = 0; i < 9; i++)
          f.box(s * 1.942, top - 0.444 - i * 0.031, 0.99, 0.035, 0.034, 0.222 - i * 0.023, 0xd41523)
      }
      if (name === 'Nā Hōkū') {
        f.solid('brass', s * 1.329, b + 2.156, 0.637, 0.079, 0.399, 0.067, 0xa28a5b)
        f.solid('glow', s * 1.329, b + 2.389, 0.636, 0.153, 0.235, 0.146, 0xff8026)
      }
    }
    return
  }
  if (name === 'Hawaii Swim Collective') {
    f.sign(0, top - 0.391, 0.671, 3.17, 0.416, text, bg, fg, 'SIZE Arial')
    return
  }
  if (tori) {
    f.box(0, top - 0.426, 0.68, span, 0.828, 0.17, 0x183245)
    f.sign(0, top - 0.43, 0.772, 5.684, 0.756, text, bg, fg, 'SIZE Arial')
    return
  }
  if (market) {
    // The atlas stores every word on a 340 × 60 strip. Sample a
    // letter-sized region for each individually painted character.
    const boardY = top - 0.878
    f.box(0, boardY, 0.676, 3.185, 1.029, 0.14, 0x303231)
    for (const s of [-1, 1]) f.box(s * 1.238, top - 0.216, 0.681, 0.042, 0.426, 0.042, dark)
    for (let i = 0; i < 8; i++)
      f.sign(
        (i - 3.5) * 0.363,
        boardY + 0.097,
        0.758,
        0.361,
        0.63,
        text[i],
        bg,
        ['#36baba', '#e8ca36', '#f05247', '#79c675'][i % 4],
        'bold SIZE Arial',
        0.447,
        0.553,
      )
    f.sign(0, boardY - 0.227, 0.759, 2.55, 0.212, 'C A F É   &   M A R K E T', bg, '#67c8ba')
    for (let i = -3; i <= 3; i++) f.box(i * 1.08, top + 0.016, 1.214, 0.052, 0.119, 2.165, dark)
    f.box(0, top + 0.103, 1.197, w, 0.066, 2.26, white)
  } else f.sign(0, top - 0.385, 0.677, Math.min(4.28, span + 0.66), 0.548, text, bg, fg, 'bold SIZE Arial')
  if (korean) {
    // Red tiled eave, arched poster bays to either side of the real opening.
    f.box(0, top - 0.012, 0.86, w, 0.183, 1.54, 0xb36540)
    for (let i = 0; i < Math.floor(w / 0.19); i++)
      f.box(-w / 2 + 0.095 + i * 0.19, top + 0.073, 0.86, 0.103, 0.152, 1.579, 0xc5754c)
    for (const s of [-1, 1]) {
      const x = s * 2.914
      f.box(x, b + 0.89, 0.58, 2.907, 0.068, 0.111, frame)
      for (let j = -9; j <= 9; j++) {
        const a = (j * Math.PI) / 19
        f.box(x + 1.428 * Math.sin(a), b + 0.89 + 1.408 * Math.cos(a), 0.598, 0.252, 0.082, 0.094, frame, 0, -a)
      }
      for (const i of [-1, 0, 1]) {
        const X = x + 0.759 * i
        f.box(X, b + 1.418, 0.584, 0.73, 1, 0.062, frame)
        f.sign(X, b + 1.727, 0.63, 0.688, 0.264, ['BBQ', '미가원', 'CHICKEN'][i + 1], bg, fg)
        for (let j = 0; j < 3; j++) f.box(X, b + 1.077 + j * 0.172, 0.63, 0.51, 0.038, 0.024, white)
      }
    }
  }
}
export const centralFinishes = {
  'Holoholo Café & Market': [0xeee5cd, 0x544939, 0xb39772, 0.55, 0],
  Mikawon: [0xe2c8a5, 0x43392e, 0x9c603f, 0.87, 1],
  'Musubi & Bento IYASUME': [0xf4ba6a, 0xfaf2d3, 0x986944, 0.63, 0],
  'Musubi Cafe Iyasume': [0xfff6de, 0xf5c428, 0xb9865a, 0.48, 0],
  'Musubi Cafe Iyasume Monarch': [0xeacf8d, 0xead7a6, 0x8e5842, 0.613, 0],
  Jamba: [0xe3c898, 0xf7f5e5, 0xd9bf96, 0.35, 1],
}
// Each refrigerated run shares the same frame as its contents, including
// handles, shelf edges and a separate transparent panel on each door.
export function cooler(f, x, z, a, width, doors) {
  const g = f.frame(x, z, a),
    w = width / doors
  g.foot(width, 0.828)
  g.box(0, 1.114, -0.314, width, 2.212, 0.139, dark)
  for (let s of [-1, 1]) g.put('metal', s * (width / 2 - 0.031), 1.106, 0, 0.062, 2.198, 0.79, metal)
  for (let j = 0; j < 5; j++) {
    const y = 0.181 + j * 0.345
    g.put('metal', 0, y, 0, width, 0.039, 0.714, white)
    const n = doors * 6
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * (width - 0.123),
        c = [0x97bcc7, 0x73af59, 0xda4336, 0xf6c94d, 0xece7c1][(j + Math.floor(i / 4)) % 5]
      g.put('tube', u, y + 0.151, 0.207, 0.097, 0.244, 0.1, c)
      g.put('tube', u, y + 0.291, 0.207, 0.052, 0.043, 0.052, white)
      g.box(u, y + 0.145, 0.257, 0.077, 0.083, 0.011, white)
    }
  }
  for (let i = 0; i < doors; i++) {
    const u = (i + 0.5) * w - width / 2
    g.put('glass', u, 0.993, 0.378, w - 0.038, 1.837, 0.024, white)
    g.put('light', u, 1.903, 0.342, w - 0.084, 0.021, 0.024, white)
    g.put('metal', u + w / 2 - 0.024, 1.005, 0.41, 0.044, 1.892, 0.056, dark)
    g.put('metal', u + w / 2 - 0.1, 1.006, 0.453, 0.029, 0.608, 0.048, metal)
  }
  g.box(0, 2.063, 0.029, width, 0.272, 0.789, white)
  g.put('logo', 0, 2.063, 0.434, width - 0.061, 0.239, 0.026, white)
}
export function shelf(f, x, z, a, len, count, seed, paired = false) {
  const g = f.frame(x, z, a),
    H = 0.149 + count * 0.339
  g.foot(len, paired ? 0.78 : 0.458)
  g.box(0, H / 2, paired ? 0 : -0.173, len, H, 0.055, dark)
  for (const s of [-1, 1]) g.put('metal', s * (len / 2 - 0.018), H / 2, 0, 0.035, H, 0.041, metal)
  for (let j = 0; j < count; j++) {
    const y = 0.134 + 0.339 * j,
      n = Math.floor(len / 0.197)
    g.box(0, y, 0, len, 0.032, paired ? 0.767 : 0.44, dark)
    for (const side of [-1, 1]) g.put('metal', 0, y + 0.044, side * (paired ? 0.38 : 0.213), len, 0.01, 0.012, metal)
    for (const s of paired ? [-1, 1] : [1]) {
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * len,
          h = 0.226 + 0.018 * ((i + j * 2) % 4)
        g.put(
          'pouch',
          u,
          y + h / 2 + 0.017,
          s * (paired ? 0.214 : 0.083),
          len / n - 0.018,
          h,
          0.193,
          packet[(seed + j + Math.floor(i / 3)) % 6],
          0.041 * ((i % 3) - 1),
          -0.076 * s,
        )
        if (i % 3 === 1) g.box(u, y - 0.006, s * (paired ? 0.39 : 0.224), 0.102, 0.057, 0.013, white)
      }
    }
  }
}
function market(f) {
  const { W, B, h, box, frame } = f
  // Short gift tables occupy the glass frontage. Two offset aisles lead
  // to the cold drinks. Leave the cross aisle behind the checkout clear.
  for (const s of [-1, 1]) {
    const g = frame(s * 2.404, -1.38)
    g.foot(1.716, 1.23)
    for (const v of [-1, 1])
      for (const u of [-1, 1]) g.put('metal', u * 0.767, 0.396, v * 0.515, 0.047, 0.79, 0.049, dark)
    for (const y of [0.319, 0.813]) g.put('board', 0, y, 0, 1.716, 0.053, 1.23, oak)
    for (let i = -3; i <= 3; i++)
      for (let j = -1; j <= 1; j++) {
        const x = i * 0.232,
          z = j * 0.328
        if (s > 0) g.put('pouch', x, 1.006, z, 0.204, 0.333, 0.244, packet[(i + j + 6) % 6])
        else {
          g.put('tube', x, 0.905, z, 0.183, 0.136, 0.184, 0x8d522a)
          g.put('tube', x, 0.978, z, 0.144, 0.012, 0.144, 0xd89a52)
        }
      }
  }
  for (let i = 0; i < 2; i++) {
    const z = -5.057 - i * 4.26
    shelf(f, -1.172, z, R, 3.033, 4, i, true)
    shelf(f, 1.33, z, R, 3.103, 5, 2 + i, true)
    shelf(f, W - 0.259, z, -R, 3.664, 6, 3 + i)
  }
  shelf(f, -W + 0.263, -4.48, R, 4.451, 6, 1)
  cooler(f, -W + 0.463, -9.445, R, 4.451, 5)
  cooler(f, 1.852, B + 0.46, 0, 3.76, 4)
  f.host(-1.951, B + 1.994, 3.121)
  f.screen(-1.738, 2.317, B + 0.18, 2.853)
  for (let j = 0; j < 9; j++) {
    const z = -0.86 - 1.604 * j
    box(0, h - 0.129, z, 2 * W, 0.177, 0.149, dark)
    for (const s of [-1, 1]) f.put('spot', s * 2.273, h - 0.227, z, 0.212, 0.038, 0.213, white)
    if (j % 2 === 1) f.lamp(0, z, 0.188, 2.491, 0xc49258)
  }
}
function mikawon(f) {
  const { W, B, frame, box } = f
  const counter = f.island(2.73, -4.556, -R, 5.697, 0x703d24, 0x402920)
  for (let i = -3; i <= 3; i++) counter.put('menu', i * 0.763, 0.562, 0.409, 0.734, 0.728, 0.029, white)
  counter.put('light', 0, 0.994, 0.439, 5.628, 0.031, 0.021, white)
  counter.put('glass', 0, 1.314, 0.362, 4.053, 0.514, 0.012, white)
  f.till(2.644, -2.313, 1.04)
  const service = frame(W - 0.115, -4.625, -R)
  for (let i = -1; i <= 1; i++) service.put('menu', i * 1.78, 2.232, 0, 1.718, 0.752, 0.087, white)
  const prep = frame(W - 0.309, -4.625, -R)
  prep.foot(5.713, 0.612)
  prep.put('board', 0, 0.481, 0, 5.687, 0.944, 0.586, 0x6c4126)
  prep.put('metal', 0, 0.97, 0, 5.726, 0.032, 0.608, metal)
  for (const x of [-2.494, -1.412, 1.382, 2.417]) {
    prep.put('board', x, 1.373, 0, 0.77, 0.053, 0.523, oak)
    for (let j = 0; j < 5; j++) prep.put('tube', x, 1.021 + j * 0.042, 0, 0.269, 0.036, 0.269, white)
    for (let j = -1; j <= 1; j++)
      prep.put('tube', x + j * 0.172, 1.523, 0, 0.129, 0.238, 0.126, j === 0 ? white : 0xd2a67a)
  }
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.39
    counter.put('tube', x, 1.075, 0.02, 0.243, 0.062, 0.243, white)
    counter.put('oval', x, 1.119, 0.02, 0.208, 0.093, 0.209, fruit[(j + 5) % 6])
  }
  f.kitchen(1.517, B + 0.357, 5.576)
  for (let j = 0; j < 4; j++) {
    const z = -1.886 - j * 2.599
    for (const x of [-3.18, -0.882]) {
      f.table(x, z, 0x4e3024, 0x462b1a)
      f.put('metal', x, 0.815, z, 0.436, 0.024, 0.419, metal)
      for (let i = -2; i <= 2; i++) box(x + i * 0.067, 0.831, z, 0.025, 0.01, 0.341, dark)
    }
    const g = frame(-W + 0.073, z, R)
    g.put('board', 0, 0.549, 0, 2.585, 1.085, 0.095, 0x5b3627)
    for (let k = -3; k <= 3; k++)
      for (let r = 0; r < 3; r++) {
        const u = k * 0.341,
          y = 1.303 + r * 0.402
        g.box(u, y, 0.028, 0.328, 0.392, 0.017, white, 0.019 * k)
        for (let i = 0; i < 3; i++) g.box(u, y + 0.09 - i * 0.071, 0.041, 0.214, 0.012, 0.015, 0x835b42)
      }
    f.lamp(-1.934, z, 0.171, 2.384, 0xe8d092)
    if (j % 2 === 0) f.fan(-0.298, z, 0x413227)
  }
  f.table(2.427, -9.336, oak, dark)
  f.soffit(3.634, -4.581, 2.249, 6.391, 0x673f27)
}
function musubi(g, x, y, z, c) {
  g.put('upholstery', x, y + 0.038, z, 0.154, 0.074, 0.107, white)
  g.put('upholstery', x, y + 0.084, z, 0.161, 0.03, 0.109, c)
  g.box(x, y + 0.055, z, 0.055, 0.105, 0.113, 0x15201a)
}
function bento(f, x, z, a, n) {
  const g = f.frame(x, z, a),
    w = n * 0.218 + 0.144
  g.foot(w, 0.751)
  g.put('board', 0, 0.465, 0, w, 0.876, 0.721, oak)
  for (let j = 0; j < 3; j++) {
    const v = 0.231 - 0.229 * j,
      y = 0.927 + 0.079 * j
    g.box(0, y, v, w, 0.042, 0.221, dark)
    for (let i = 0; i < n; i++)
      musubi(g, (i - (n - 1) * 0.5) * 0.218, y + 0.022, v, [0xb25536, 0xecb450, 0x925632][(i + j) % 3])
  }
  for (const s of [-1, 1]) {
    g.put('metal', s * (w / 2 - 0.032), 1.254, 0, 0.029, 0.737, 0.041, metal)
    g.put('glass', s * (w / 2 - 0.032), 1.286, 0, 0.018, 0.655, 0.715, white)
  }
  g.put('glass', 0, 1.337, 0.341, w, 0.57, 0.012, white, 0, -0.12)
  g.put('glass', 0, 1.627, 0, w, 0.016, 0.652, white)
  g.put('light', 0, 1.596, -0.269, w, 0.014, 0.019, white)
}
function seaside(f) {
  const { B, W, h } = f
  cooler(f, -1.225, -3.673, 0, 0.896, 1)
  bento(f, 0.364, -3.925, 0, 9)
  shelf(f, W - 0.249, -1.98, -R, 2.091, 5, 1)
  for (let i = 0; i < 12; i++) f.box(0, 0.189 + 0.244 * i, B + 0.091, 2 * W, 0.234, 0.124, 0xe8a344)
  f.screen(-0.576, 2.196, B + 0.274, 1.75)
  for (let i = 0; i < 5; i++) {
    f.box(0.651 + 0.524 * (i % 2), 1.498 + i * 0.241, B + 0.195, 0.455, 0.35, 0.021, dark)
    f.put('menu', 0.651 + 0.524 * (i % 2), 1.498 + i * 0.241, B + 0.217, 0.397, 0.295, 0.029, white)
  }
  f.till(1.215, -3.717, 1.028)
  f.put('logo', 0.023, 2.488, -3.899, 2.421, 0.407, 0.041, white)
  for (const i of [-1, 1]) f.box(i, (h + 2.488) / 2, -3.899, 0.021, h - 2.488, 0.02, dark)
  f.lamp(-0.708, -1.867, 0.188, 2.5, 0xb33021)
  f.bounce(0.474, 2.275, -2.906, 0.83)
}
function beachwalk(f) {
  const { W, B, h, box, put } = f
  cooler(f, 0.594, -5.701, 0, 1.571, 2)
  bento(f, -1.335, -2.649, R, 12)
  shelf(f, W - 0.241, -2.761, -R, 2.682, 5, 4)
  shelf(f, -W + 0.229, -5.483, R, 1.912, 4, 2)
  f.host(-1.284, -5.076, 1.413)
  f.screen(-1.126, 2.228, -5.592, 1.849)
  const side = f.frame(-W + 0.069, -2.653, R)
  side.box(0, 1.995, 0, 1.952, 1.369, 0.051, dark)
  for (let i = -4; i <= 4; i++)
    for (let j = -2; j <= 2; j++) {
      side.box(i * 0.203, 1.994 + j * 0.239, 0.029, 0.187, 0.214, 0.024, white)
      side.put('oval', i * 0.203, 1.997 + j * 0.239, 0.059, 0.12, 0.119, 0.021, fruit[(i + j + 6) % 6])
    }
  for (const s of [-1, 1]) {
    const x = s * (W - 0.445)
    box(x, h - 0.113, -3.614, 0.866, 0.213, 7.201, white)
    for (let j = 0; j < 5; j++) put('spot', x, h - 0.227, -0.65 - 1.352 * j, 0.139, 0.024, 0.14, white)
  }
  f.lamp(-0.766, -2.566, 0.142, 2.395, 0xc22c26)
  f.bounce(0.645, 2.528, -4.128, 0.755)
}
function jamba(f) {
  const { W, B, h, frame, box, put } = f
  f.island(-0.548, -3.493, 0, 4.187, 0xdba869, 0xeee2c9)
  f.island(1.891, -4.079, -R, 1.976, oak, white)
  f.till(0.803, -3.451, 1.04)
  const appliance = frame(-2.104, -3.585)
  appliance.put('metal', 0, 1.364, 0, 0.836, 0.658, 0.626, metal)
  appliance.box(0, 1.416, 0.317, 0.417, 0.444, 0.019, 0x267450)
  appliance.put('logo', 0, 1.531, 0.33, 0.403, 0.081, 0.022, white)
  for (let j = 0; j < 4; j++) {
    const x = -0.26 + 0.167 * j
    appliance.put('tube', x, 1.789, 0, 0.135, 0.201, 0.139, metal)
    appliance.put('tube', x, 1.912, 0, 0.148, 0.038, 0.149, dark)
  }
  const sideBar = frame(W - 0.325, -4.211, -R)
  sideBar.put('metal', 0, 1.286, 0, 2.118, 0.483, 0.471, metal)
  for (let j = 0; j < 12; j++)
    sideBar.put('tube', (j % 6) * 0.176 - 0.45, 1.608 + 0.158 * Math.floor(j / 6), 0, 0.154, 0.156, 0.157, white)
  f.kitchen(0, B + 0.32, 4.938)
  const g = frame(-0.887, -2.761)
  g.foot(1.215, 0.671)
  g.box(0, 0.401, 0, 1.208, 0.8, 0.644, dark)
  for (const s of [-1, 1]) g.put('metal', s * 0.599, 0.907, 0, 0.036, 1.588, 0.622, metal)
  for (let j = 0; j < 3; j++) {
    const y = 0.734 + 0.348 * j
    g.put('metal', 0, y, 0, 1.209, 0.036, 0.549, metal)
    for (let i = -3; i <= 3; i++) {
      const u = i * 0.154
      if (!j) g.put('tube', u, y + 0.143, 0.163, 0.113, 0.252, 0.114, fruit[(i + 3) % 6])
      else g.put('pastry', u, y + 0.093, 0, 0.146, 0.13, 0.193, j === 1 ? 0xca8749 : 0x704125)
    }
  }
  g.put('glass', 0, 1.192, 0.311, 1.169, 1.063, 0.017, white, 0, -0.127)
  g.put('glass', 0, 1.727, -0.054, 1.189, 0.019, 0.633, white)
  g.put('light', 0, 1.683, -0.279, 1.142, 0.031, 0.026, white)
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.031
    f.screen(x, 2.351, -5.533, 0.999)
    if (j < 0) {
      box(x, 2.351, -5.451, 0.945, 0.613, 0.028, 0xa9d6ed)
      put('tube', x + 0.122, 2.346, -5.361, 0.167, 0.362, 0.151, j === -1 ? 0xe9553a : 0xfa9642, 0, -0.19)
      put('logo', x - 0.166, 2.41, -5.42, 0.431, 0.135, 0.016, white)
    }
  }
  box(0, h - 0.048, -4.855, 2 * W, 0.088, 2.663, 0x99a92a)
  const side = frame(-W + 0.037, -2.187, R)
  side.box(0, h * 0.5, 0, 3.917, h, 0.058, 0x919c3f)
  side.put('logo', 0, 1.614, 0.034, 1.543, 0.473, 0.019, white)
  for (let j = -2; j <= 2; j++) put('spot', j * 0.836, h - 0.115, -3.046, 0.168, 0.059, 0.168, white)
  for (const s of [-1, 1]) f.bounce(s * 1.218, 2.794, -2.558, 0.981)
}
function monarch(f) {
  const { W, h, B, box, put } = f
  // Long narrow aisle past souvenirs and packaged rice, opening to the
  // counter at the back. Fans hang between the ceiling bulkheads.
  for (const z of [-2.572, -5.851]) {
    f.fan(0, z, 0x48372e)
    f.lamp(0, z, 0.139, 2.42, 0xf3ce79)
    box(0, h - 0.167, z - 1.319, 2 * W, 0.311, 0.528, white)
  }
  const wall = f.frame(-W + 0.103, -3.693, R)
  wall.put('board', 0, 0.812, 0, 6.873, 1.611, 0.13, 0x824930)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.921
    wall.box(x, 2.023, 0.079, 0.832, 0.671, 0.046, dark)
    wall.box(x, 2.023, 0.115, 0.786, 0.631, 0.029, white)
    wall.put(i % 2 ? 'logo' : 'menu', x, 2.023, 0.136, 0.703, 0.483, 0.018, white)
  }
  bento(f, -W + 0.551, -2.005, R, 11)
  bento(f, -W + 0.551, -5.417, R, 12)
  const gifts = f.frame(W - 0.776, -3.62, -R)
  gifts.foot(3.753, 0.852)
  gifts.put('board', 0, 0.609, 0, 3.753, 1.202, 0.797, oak)
  for (let i = -3; i <= 3; i++) {
    const u = 0.487 * i,
      c = [0xfcf6de, 0x496288, 0xd44631, 0xc4be85][(i + 3) % 4]
    gifts.put('fabric', u, 1.089, 0.434, 0.404, 0.452, 0.068, c)
    gifts.put('loop', u, 1.344, 0.434, 0.218, 0.236, 0.028, c)
    gifts.put('logo', u, 1.081, 0.474, 0.294, 0.087, 0.012, white)
    gifts.put('stock', u, 1.368, 0, 0.231, 0.321, 0.213, c)
  }
  shelf(f, W - 0.281, -3.63, -R, 5.939, 6, 2)
  cooler(f, 1.866, -7.65, 0, 1.537, 2)
  f.island(-1.083, -8.579, 0, 3.352, oak, white)
  f.till(-1.174, -8.478, 1.04)
  f.screen(-1.138, 2.074, -8.823, 2.331)
  f.kitchen(-0.411, B + 0.305, 4.024)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 3; i++) {
      const x = 0.416 + i * 0.248
      box(x, 1.409 + 0.296 * j, -7.755, 0.227, 0.274, 0.023, white, 0.037 * i)
      put('menu', x, 1.409 + 0.296 * j, -7.739, 0.191, 0.221, 0.014, white)
    }
  f.bounce(0.594, 2.47, -7.272, 0.813)
}
export const centralPlans = {
  'Musubi Cafe Iyasume Monarch': monarch,
  'Holoholo Café & Market': market,
  Mikawon: mikawon,
  'Musubi & Bento IYASUME': seaside,
  'Musubi Cafe Iyasume': beachwalk,
  Jamba: jamba,
}
