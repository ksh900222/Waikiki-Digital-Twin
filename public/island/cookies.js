// Shopfront proportions from the two side lights and double leaves.
// Depth and the stock behind the visible rows are estimates.
export const beach = 'Honolulu Cookie Company Beach Walk'
export const marriott = 'Honolulu Cookie Company Marriott'
export const outrigger = 'Honolulu Cookie Company Outrigger'
export const cookieFronts = {
  [beach]: [5.84, 0, 1.04],
  [marriott]: [4.91, 0, 0.98],
  [outrigger]: [5.42, 0, 1.13],
}
const walnut = 0x462b24,
  mint = 0x82cabe,
  pine = 0x28665c,
  gold = 0xd2ad61,
  cream = 0xffedcb
const shades = [mint, 0xf5dab0, 0x568379, 0xc27e54, 0xd09490, 0x614331]
export function cookieTrim(f, name, span, half, b, top) {
  const y = b + 2.4
  const width = span / 2 - half
  for (const s of [-1, 1]) {
    const x = s * (half + width / 2)
    f.box(x, b + 0.398, 0.502, width, 0.796, 0.104, walnut)
    f.box(x, b + 0.419, 0.56, width - 0.093, 0.65, 0.024, mint)
    for (const t of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        f.box(x + t * width * 0.31, b + 0.216 + j * 0.203, 0.581, width * 0.206, 0.023, 0.025, pine, 0, t * 0.43)
      f.box(x + t * 0.243, b + 0.413, 0.586, 0.027, 0.62, 0.023, pine)
    }
    f.solid('ball', x, b + 0.347, 0.588, 0.224, 0.302, 0.059, 0x4e998b)
    for (let i = -2; i <= 2; i++) f.box(x + i * 0.032, b + 0.544, 0.59, 0.042, 0.15, 0.04, pine, 0, -i * 0.41)
    for (let j = 0; j < 8; j++)
      f.box(x, y + 0.08 + j * 0.072, 0.511, width, 0.069, 0.116, name === marriott ? 0xaa906e : 0x554236)
    f.box(s * half, y - 0.132, 0.57, 0.11, 0.36, 0.12, mint)
    f.solid('glow', s * half, y - 0.154, 0.677, 0.098, 0.206, 0.095, 0xffdc86)
    for (const v of [-1, 1]) f.box(s * half, y - 0.154 + v * 0.118, 0.674, 0.149, 0.036, 0.15, walnut)
  }
  f.box(0, y + 0.304, 0.575, half * 2, 0.657, 0.26, mint)
  f.sign(
    0,
    y + 0.365,
    0.714,
    half * 2 - 0.072,
    0.43,
    'Honolulu Cookie',
    '#382a26',
    '#fffbe8',
    'italic bold SIZE Georgia',
  )
  f.sign(0, y + 0.082, 0.716, half * 2 - 0.072, 0.145, 'C O M P A N Y', '#382a26', '#fffbe8')
  f.box(0, (top + y + 0.634) / 2, 0.572, span, top - y - 0.634, 0.24, walnut)
}
function gift(g, x, y, z, c, w = 0.194, h = 0.224) {
  g.put('carton', x, y + h / 2, z, w, h, 0.158, c)
  g.box(x, y + h * 0.91, z, w + 0.004, 0.013, 0.162, gold)
}
function bank(f, x, z, a, w, seed) {
  const g = f.frame(x, z, a)
  g.foot(w, 0.506)
  g.box(0, 1.086, -0.199, w, 2.172, 0.078, walnut)
  g.box(0, 0.178, 0, w, 0.356, 0.495, walnut)
  for (const s of [-1, 1]) g.box(s * (w / 2 - 0.027), 1.103, 0, 0.054, 2.206, 0.473, walnut)
  const n = Math.floor((w - 0.142) / 0.23)
  for (let j = 0; j <= 4; j++) {
    const y = 0.36 + j * 0.435
    g.box(0, y, 0, w, 0.041, 0.511, walnut)
    if (j === 4) break
    g.put('light', 0, y + 0.397, 0.175, w - 0.154, 0.016, 0.024, cream)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * (w - 0.13),
        c = shades[(seed + j + Math.floor(i / 4)) % 6]
      if ((seed + j) % 4 === 0) {
        g.put('tube', u, y + 0.157, 0.114, 0.186, 0.272, 0.186, c)
        g.put('tube', u, y + 0.302, 0.114, 0.192, 0.019, 0.192, gold)
      } else gift(g, u, y + 0.021, 0.125, c, 0.204, 0.263 + ((seed + j) % 3) * 0.044)
    }
  }
}
function windowCase(f, s) {
  const x = (s * (f.W + cookieFronts[f.name][2])) / 2
  const w = f.W - cookieFronts[f.name][2] - 0.16
  const g = f.frame(x, -0.42)
  g.foot(w, 0.716)
  g.box(0, 0.407, 0, w, 0.813, 0.716, walnut)
  g.box(0, 0.817, 0, w, 0.042, 0.716, cream)
  for (let j = 0; j < 3; j++) {
    const n = 5 - j * 2
    for (let i = 0; i < n; i++)
      gift(g, (i - (n - 1) / 2) * 0.216, 0.838 + j * 0.17, 0, shades[(j + (s + 1) * 2) % 6], 0.212, 0.17)
  }
  g.put('glass', 0, 1.137, -0.318, w, 0.597, 0.023, cream)
  g.put('glass', 0, 1.442, 0, w, 0.021, 0.66, cream)
  for (const t of [-1, 1]) g.put('metal', t * (w / 2 - 0.016), 1.14, -0.321, 0.025, 0.609, 0.025, gold)
}
function trestle(f, x, z, a) {
  const g = f.frame(x, z, a)
  g.foot(1.142, 0.717)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) g.box(s * 0.278, 0.402, t * 0.265, 0.049, 0.961, 0.057, walnut, s * 0.55)
  g.put('board', 0, 0.843, 0, 1.141, 0.064, 0.719, walnut)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 5 - j; i++)
      for (const s of [-1, 1])
        gift(g, (i - (4 - j) / 2) * 0.211, 0.875 + j * 0.136, s * 0.14, shades[(j + 1) % 3], 0.208, 0.136)
}
function fitout(f) {
  const { W, B, h, name } = f
  for (const s of [-1, 1]) windowCase(f, s)
  for (let i = 0; i < 5; i++)
    for (const s of [-1, 1]) f.put('spot', s * (W - 0.84), h - 0.035, -0.94 - i * 1.32, 0.131, 0.031, 0.131, cream)
  if (name === outrigger) {
    // Outrigger, May 2023 storefront view. A recessed service doorway
    // behind a green counter, a runner at the sill and three caged lights.
    const counter = f.island(-1.026, B + 1.64, 0, 2.89, 0x456451, 0xe1cfaf)
    f.till(-1.026, B + 1.64, 1.042)
    for (let j = -9; j <= 9; j++) {
      const x = j * 0.14
      if (Math.abs(j) < 2) continue
      for (let i = 0; i < 4; i++)
        counter.box(x, 0.22 + i * 0.193, 0.395, 0.016, 0.177, 0.018, 0x779077, (j % 2 ? 1 : -1) * 0.67)
    }
    counter.put('oval', 0, 0.475, 0.399, 0.214, 0.287, 0.052, 0x98a673)
    for (let i = -2; i <= 2; i++) counter.box(i * 0.03, 0.682, 0.4, 0.027, 0.139, 0.025, 0x98a673, -i * 0.39)
    f.box(-0.64, 1.119, B + 0.041, 1.063, 2.238, 0.064, walnut)
    f.box(-0.64, 1.08, B + 0.083, 0.946, 2.16, 0.026, 0x302922)
    f.put('metal', -0.283, 0.983, B + 0.121, 0.032, 0.265, 0.047, gold)
    f.box(0, 0.008, -0.419, 1.62, 0.015, 0.765, 0x37352e)
    for (const side of [-1, 1]) f.box(side * 0.751, 0.017, -0.419, 0.016, 0.003, 0.72, 0x938563)
    bank(f, 1.39, B + 0.298, 0, 1.796, 3)
    trestle(f, 0, -2.838, 0)
    for (const s of [-1, 1]) {
      bank(f, s * (W - 0.283), -2.986, (-s * Math.PI) / 2, 3.856, s + 2)
    }
    for (const [x, y, z] of [[-0.306, 2.57, -2.95], [0.297, 2.414, -2.97], [0, 2.239, -2.59]]) {
      f.bounce(x, y - 0.1, z, 0.39)
      f.box(x, (h + y) / 2, z, 0.013, h - y, 0.013, walnut)
      f.put('oval', x, y, z, 0.205, 0.262, 0.205, 0xf7b66b)
      f.put('spot', x, y, z, 0.144, 0.285, 0.144, cream)
      for (let j = 0; j < 10; j++) {
        const a = j * Math.PI / 5
        f.put('metal', x + 0.107 * Math.sin(a), y, z + 0.107 * Math.cos(a), 0.012, 0.222, 0.012, walnut, 0, 0, a)
      }
      for (const sign of [-1, 1]) f.put('tube', x, y + sign * 0.116, z, 0.227, 0.018, 0.227, walnut)
    }
  } else if (name === beach) {
    f.host(0.967, B + 1.8, 3.297)
    bank(f, -W + 0.285, -3.68, Math.PI / 2, 5.216, 2)
    bank(f, -1.76, B + 0.304, 0, 1.874, 4)
    bank(f, W - 0.287, -3.21, -Math.PI / 2, 3.875, 3)
    f.frame(1.344, -1.168).foot(0.56, 0.56)
    f.put('tube', 1.344, h / 2, -1.168, 0.56, h, 0.56, mint)
    for (let i = 0; i < 4; i++) f.put('tube', 1.344, 0.71 + i * 0.53, -1.168, 0.565, 0.048, 0.565, gold)
    trestle(f, 0.51, -3.25, 0.13)
    f.lamp(0.51, -3.25, 0.258, 2.409, walnut)
  } else {
    bank(f, W - 0.284, -3.61, -Math.PI / 2, 5.111, 1)
    bank(f, -W + 0.281, -2.265, Math.PI / 2, 2.533, 3)
    bank(f, 0.912, B + 0.314, 0, 2.716, 2)
    f.host(-1.171, B + 1.926, 1.907)
    trestle(f, -0.524, -2.938, Math.PI / 2)
    f.lamp(-0.518, -2.938, 0.21, 2.365, gold)
  }
}
export const cookiePlans = Object.fromEntries(Object.keys(cookieFronts).map((k) => [k, fitout]))
export const cookieFinishes = {
  [beach]: [0xa8d3bf, 0xfff1da, 0xc39463, 0.48, 1],
  [marriott]: [0x9ec6b6, 0xffedd2, 0x996339, 0.55, 1],
  [outrigger]: [0x9daf91, 0xfff0db, 0xb08a66, 0.43, 0],
}
export const cookieViews = {
  [beach]: {
    entry: ['기둥과 선물 탁자', 0, -0.42, 0, -0.09],
    shelves: ['왼쪽 벽 진열장', -0.82, -2.81, 1.57, -0.21],
    glass: ['창가 전시함', 1.85, -2.33, 3.14, -0.31],
  },
  [marriott]: {
    entry: ['입구와 오른쪽 벽', 0, -0.42, -0.18, -0.12],
    shelves: ['선물 상자', 0.566, -3.46, -1.54, -0.25],
    glass: ['창가 전시함', -1.44, -1.97, 3.14, -0.36],
  },
  [outrigger]: {
    entry: ['중앙 탁자와 조명', 0, -0.41, 0, -0.091],
    counter: ['왼쪽 계산대', 0.943, -4.19, 0.767, -0.17],
    glass: ['창가 전시함', 1.5, -2.14, 3.39, -0.31],
  },
}
