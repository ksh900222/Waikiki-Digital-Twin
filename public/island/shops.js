import { units, laneFront } from './kaiulani159.js'
import { deli, deliFront } from './delicatessen.js'
import { marketBranch, marketFront, koaFrame } from './abcMarkets.js'
import { kingsFront } from './kings.js'
import { aloFront } from './alo.js'
import { beach, marriott } from './cookies.js'
import { fronts, shopFront } from './central.js'
import { entries } from './laylow.js'
import * as T from '../three.module.min.js'
import { inscription } from '../finishes.js'

const milk = 0xfdf6e6,
  oak = 0x905533,
  ink = 0x252628,
  brass = 0xb99967
export function interior(f, index, x, y, z, w, h, name = '') {
  f.room(x, y, z + 0.045, w, h, name, [3, 1, 3, 6, 6, 6, 6, 7][index], 0.215)
}
export function blades(f, w, y, z, depth, col, step = 0.27) {
  const n = Math.ceil(w / step)
  for (let j = 0; j < n; j++) f.solid('koa', ((j + 0.5) / n - 0.5) * w, y, z, 0.087, 0.124, depth, col)
}
function awning(f, w, y, tone, other = tone) {
  const n = Math.ceil(w / 0.34)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) / n - 0.5) * w,
      c = j % 2 ? tone : other
    f.box(x, y - 0.19, 1.19, w / n + 0.002, 0.078, 1.27, c, 0.31)
    f.box(x, y - 0.49, 1.79, w / n + 0.002, 0.22, 0.047, c)
  }
  for (const s of [-1, 1]) f.beam([s * w * 0.46, y - 0.95, 0.62], [s * w * 0.46, y - 0.45, 1.74], 0.032, ink)
}
function casework(f, x, y, z, w, kind) {
  f.solid('koa', x, y + 0.33, z, w, 0.66, 0.38, oak)
  for (let j = 0; j < 3; j++) {
    const b = y + 0.68 + j * 0.33
    f.box(x, b, z, w, 0.033, 0.421, brass)
    f.solid('glow', x, b - 0.022, z + 0.18, w, 0.014, 0.03, 0xffdfab)
    const n = Math.floor(w / 0.26)
    for (let k = 0; k < n; k++) {
      const c = [0xb7dbc3, 0xf8d995, 0x4f3027, 0xfff5cd, 0x7fb799][(k + j * 3) % 5]
      const a = x + ((k + 0.5) / n - 0.5) * w
      f.box(a, b + 0.124, z, 0.214, 0.215, 0.22, kind === 'watch' ? ink : c)
      f.box(a, b + 0.118, z + 0.113, 0.13, 0.063, 0.012, kind === 'watch' ? brass : milk)
    }
  }
}
function cafe(f, x, z) {
  f.pole(x, 2.63, z, 0.07, 0.8, ink)
  f.pole(x, 2.265, z, 0.45, 0.046, ink)
  f.pole(x, 3.043, z, 0.78, 0.068, 0xc29261)
  for (const s of [-1, 1]) {
    const q = f.sub(x + s * 0.64, z, s * -0.5 * Math.PI)
    q.solid('koa', 0, 2.69, 0, 0.43, 0.056, 0.405, oak)
    q.solid('koa', 0, 2.98, -0.19, 0.43, 0.19, 0.04, oak)
    for (const k of [-1, 1])
      for (const j of [-1, 1])
        q.box(0.175 * k, j < 0 ? 2.66 : 2.46, 0.167 * j, 0.034, j < 0 ? 0.85 : 0.45, 0.034, ink)
    q.block(0, 0, 0.27)
  }
  f.block(x, z, 0.41)
}
function lanterns(f, w, y) {
  const n = Math.max(2, Math.round(w / 1.65))
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    f.pole(x, y - 0.23, 1.03, 0.018, 0.49, ink)
    f.solid('ball', x, y - 0.675, 1.03, 0.326, 0.533, 0.326, 0xc44829)
    for (let k = -2; k <= 2; k++) f.pole(x, y - 0.675 + 0.09 * k, 1.03, 0.337 - 0.021 * k * k, 0.014, 0x542617)
    f.solid('glow', x, y - 0.9, 1.03, 0.156, 0.056, 0.156, 0xffc782)
  }
}
// Explicit trim, lettering, and glazing where reference views were available.
const shops = {
  'Slice of Waikiki': ['#262729', '#fff8ee', 0, 'SLICE OF WAIKIKI'],
  'Slice of Waikiki Pizza': ['#fffaec', '#ad2723', 0, 'Slice of Waikiki  PIZZA'],
  'Il Gelato Hawaii': ['#f9dce3', '#933846', 0, 'IL GELATO HAWAII'],
  'Il Gelato': ['#fff5ec', '#963f4d', 0, 'IL GELATO CAFÉ'],
  'KONA Coffee Purveyors': ['#ed992f', '#35261a', 0, 'KONA   COFFEE  PURVEYORS'],
  'Honolulu Cookie Company': ['#164839', '#ffdfa1', 1],
  Zigu: ['#efe4cf', '#201e1d', 2, 'Z I G U'],
  'Waffle and Berry': ['#ffcf33', '#362b24', 0],
  'Dukes Lane Market & Eatery': ['#f2ece1', '#772828', -1, 'DUKES LANE'],
  Ross: ['#142346', '#fcfbff', 2, 'ROSS'],
  Jamba: ['#492c21', '#efae40', 0],
  ABC: ['#154e83', '#ffffff', -1, 'ABC STORES'],
  'ABC STORES': ['#154e83', '#ffffff', -1],
  'Fairway Villa': ['#ede9df', '#2b5742', 6, 'Fairway Villa'],
  'Earl’s': ['#653e29', '#fff6e1', 7],
  'Rip Curl': ['#1d2527', '#ffffff', 4],
  alo: ['#eee9dc', '#211f20', 2],
  TUDOR: ['#302e30', '#fffbf1', 1],
  SEIKO: ['#171a20', '#f7e8ac', 1],
  MONCLER: ['#aab6b4', '#201d1b', 2],
  FENDI: ['#c7c6bd', '#fff4db', 0],
  'H&M': ['#d8e7e6', '#c82030', 2],
  KITH: ['#363632', '#ffffff', 2],
  'MAUI BREWING CO.': ['#515758', '#ffffff', 7],
  Beachcomber: ['#252d26', '#ffdb9e', 3],
  'Honolulu Coffee': ['#5a3928', '#f7dfa9', 0],
  'The Capital Grille': ['#432a26', '#fff4df', 2],
  Hideout: ['#faf3e7', '#212220', 2, 'H I D E O U T'],
}
const gilded = new Set(['TUDOR', 'SEIKO', 'FENDI', 'MONCLER', 'KITH', 'H&M', 'Rip Curl', 'alo', 'Ross'])
// 2300 Kalākaua: a recessed glass pair between two narrow display bays.
// The adjacent facade returns absorb the difference from the street parcel.
function grandSeiko(f, w, top) {
  const cream = 0xf0eee6,
    navy = 0x143368,
    steel = 0xb3a790
  const width = 4.86
  const panels = [
    [-1.897, 0, 0.56, 0.991, 3.37],
    [1.897, 0, 0.56, 0.991, 3.37],
    [-0.565, -0.42, 0.56, 1.115, 2.485],
  ]
  f.room(0, 3.926, 0.31, width, 3.38, 'SEIKO', 1, panels, [0, 1.266, 0.135, 0])
  for (const s of [-1, 1]) {
    const x = s * 1.897
    f.solid('plaster', (s * (w + width)) / 4, 4.16, 0.318, (w - width) / 2, 3.86, 0.72, cream)
    f.solid('shell', s * 1.266, 3.926, 0.574, 0.269, 3.39, 0.632, cream)
    f.box(s * 2.408, 3.926, 0.657, 0.093, 3.45, 0.479, steel)
    f.box(x, 3.359, 0.58, 0.945, 0.165, 0.452, cream)
    f.solid('glow', x, 3.455, 0.59, 0.914, 0.026, 0.377, 0xffdfa3)
    for (const edge of [-1, 1]) {
      f.solid('brass', x + edge * 0.401, 2.82, 0.695, 0.029, 1.073, 0.028, steel)
      f.solid('brass', x + edge * 0.49, 3.929, 0.871, 0.017, 3.361, 0.024, steel)
    }
    f.box(x, 3.813, 0.437, 0.498, 0.71, 0.04, navy)
    f.box(x, 3.623, 0.649, 0.117, 0.309, 0.096, cream)
    f.solid('brass', x, 3.634, 0.706, 0.048, 0.222, 0.035, steel)
    f.solid('pole', x, 3.644, 0.734, 0.094, 0.023, 0.094, navy, Math.PI / 2)
    for (let j = -3; j <= 3; j++) {
      const u = x + j * 0.127
      f.box(u, 3.924, 0.348, 0.012, 3.284, 0.016, steel)
      for (let i = 0; i < 6; i++) {
        const y = 2.544 + i * 0.545
        for (const t of [-1, 1]) f.box(u, y + t * 0.135, 0.353, 0.009, 0.302, 0.015, steel, 0, t * 0.432)
      }
    }
    for (let j = 0; j < 3; j++) f.solid('glow', x + (j - 1) * 0.278, 5.582, 0.58, 0.062, 0.026, 0.071, 0xffe4be)
  }
  f.box(0, 5.217, 0.545, 2.308, 0.85, 0.579, cream)
  for (let j = -9; j <= 9; j++) f.box(j * 0.117, 5.217, 0.841, 0.009, 0.81, 0.013, steel, 0, 0.148)
  f.sign(0, 5.139, 0.858, 1.835, 0.336, 'Grand Seiko', '#e6e2d8', '#142d55', 'bold SIZE Georgia')
  f.box(0, 5.85, 0.45, w, 0.485, 0.67, cream)
  f.box(0, top + 0.058, 1.159, w, 0.134, 2.27, steel)
  blades(f, w, top - 0.045, 1.27, 2.128, 0x846648, 0.346)
  f.box(-0.566, 2.369, 0.88, 1.119, 0.236, 0.045, steel)
  f.box(-0.566, 4.644, 0.874, 1.119, 0.137, 0.047, steel)
  f.solid('brass', -0.096, 3.368, 0.904, 0.028, 0.76, 0.029, steel)
  // Right leaf is seen edge-on in the entrance photograph.
  const leaf = f.sub(1.085, 0.867, -Math.PI / 2)
  leaf.pane(0.536, 3.512, 0, 1.072, 2.455)
  for (const y of [2.304, 4.704]) leaf.box(0.536, y, 0, 1.078, 0.056, 0.04, steel)
  leaf.solid('brass', 0.998, 3.368, 0, 0.038, 0.76, 0.034, steel)
  f.shade(0, 0.53, w * 0.61, 0.45)
  f.lamp(0, 4.91, 0.92, 5)
}

// Both restaurant links are wayfinding points for the third floor.
// Do not project the pool into the street-level glass.
function deckEntrance(f, title, w, y, opening, top) {
  f.room(0,y,0.31,w,opening,title,3,0)
  f.solid('koa',0,y,0.387,w,opening,0.115,0x835130)
  for(const s of [-1,1]){
    f.box(s*0.65,y,0.48,1.272,opening-0.08,0.074,0x897d70)
    f.box(s*1.357,y,0.51,0.097,opening,0.135,0x372922)
    f.solid('glow',s*1.71,y+0.25,0.547,0.121,0.761,0.096,0xffe8b6)
    for(let j=0;j<14;j++)f.solid('koa',s*(2.09+j*0.151),y,0.49,0.086,opening,0.14,0xae7951)
    f.plant(s*3.19,2.23,0.902,1.32,s,true)
  }
  f.box(0,top-0.393,0.429,w,0.822,0.556,0x493325)
  f.sign(0,top-0.393,0.72,4.06,0.592,title+'   ·   3F   ↑','#493325','#fff1cd')
  f.sign(0,y+1.11,0.56,1.085,0.26,'↑   3','#252522','#fff6cc')
}
export function storefront(work, f, width, title, t, h = 4.1, style = 0) {
  if (!title || width < 3.1 || h < 3) return work.shop(f, width, title, t, h, style)
  const [x, z] = f.at(0, 0)
  if (title === 'ABC') {
    const branch = marketBranch(x, z)
    if (branch) {
      if (branch === 'ABC Stores 52') {
        // Close the original service elevation on the far end of the parcel.
        f.solid('plaster', 0, 4.05, 0.14, width, h, 0.27, 0xe2cfab)
        f = koaFrame(work)
        width = 14.9
      }
      return marketFront(f, branch, width, h)
    }
  }
  // The two Iyasume entries have the same source tag. Keep the original
  // Beach Walk slug and give the Pacific Monarch unit its own destination.
  if (title === 'Musubi Cafe Iyasume' && Math.hypot(x - 346.01, z - 57.06) < 2) title = 'Musubi Cafe Iyasume Monarch'
  if (title === 'Honolulu Cookie Company') {
    if (Math.hypot(x + 409.55, z + 227.8) < 2) title = beach
    if (Math.hypot(x - 390.55, z - 422.25) < 2) title = marriott
  }
  const spec = shops[title]
  // Bridge the setback between the threshold and sidewalk, below the
  // primary pavement so its curbs and tactile tiles retain priority.
  let depth = 1.1
  while (depth < 4.2 && work.clear(...f.at(0, depth + 0.4))) depth += 0.4
  f.solid('shell', 0, 2.1, depth * 0.5, width + 0.02, 0.248, depth, 0xd7c4aa)
  if (Object.hasOwn(units, title)) return laneFront(f, title, width)
  if (title === 'shoreline Hotel · Waikiki') {
    for (let i = 0; i < 16; i++)
      f.box(
        -width * 0.304,
        2.417 + i * 0.23,
        0.826,
        width * 0.37,
        0.232,
        0.238,
        new T.Color(0xba1444).lerp(new T.Color(0x242e81), i / 15),
      )
    f.sign(
      -width * 0.304,
      4.45,
      0.952,
      width * 0.32,
      0.36,
      'shoreline',
      '#452373',
      '#ffffff',
      'italic SIZE Georgia',
    )
  }
  if (['Aloha Surf Hotel', 'Waikiki Resort Hotel', 'Pacific Monarch Hotel'].includes(title)) {
    const color = title === 'Aloha Surf Hotel' ? 0x4b9dc2 : title.startsWith('Waikiki') ? 0x367d65 : 0xae664f
    f.box(0, 6.369, 2.12, width + 3.34, 0.39, 4.61, milk)
    f.box(0, 6.427, 4.416, width + 3.36, 0.24, 0.146, color)
    for (const s of [-1, 1]) {
      f.pole(s * width * 0.455, 4.245, 2.43, 0.344, 4.04, milk)
      f.block(s * width * 0.455, 2.43, 0.27)
    }
  }

  const japanese = /japan|ramen|udon|sushi|izakaya|soba|tonkatsu|yaki|katsu|Zigu|Tofu|Daidokoro|Furusato/i.test(
    title,
  )
  const snack = /coffee|bakery|cafe|café|Berry|tea |ice cream|boba|latte|Jamba/i.test(title)
  const lodge = t < 0 || /hotel|apartment|villa|tower|resort|condominium/i.test(title)
  const sweet = /cookie|chocolat|candy|macadamia/i.test(title)
  const id = Math.abs(Math.round(x * 79 + z * 97))
  const residential = /apartment|villa|townhouse|palms|towers|condominium|holiday surf/i.test(title)
  const business = /plaza|center|bank|galleria|lilia|hilton|island colony|pacific monarch/i.test(title)
  const bar = /grill|bar\b|tavern|pub|brewing|basalt|steak/i.test(title)
  const lobby = residential
    ? 4
    : business
      ? 6
      : /Aloha Surf|Bamboo|White Sands/i.test(title)
        ? 5
        : [3, 5, 6][id % 3]
  const room = sweet ? 1 : japanese ? 2 : snack ? 0 : bar ? 7 : lodge ? lobby : -1
  const back = spec && !gilded.has(title) ? spec[2] : room
  const classic = t === 1 || /jewel|watch/i.test(title)

  const palette = lodge
    ? ['#b7a889', '#344647', '#755544', '#456258', '#4e423c']
    : t === 3
      ? ['#64422e', '#234745', '#7b3430', '#34363b']
      : ['#434848', '#284764', '#35473a', '#654830']
  const [bg, fg, , name = title] = spec || [
    japanese ? '#352a26' : classic ? '#262526' : palette[id % palette.length],
    '#fff6dd',
  ]
  const trim = parseInt(bg.slice(1), 16)
  const w = width - 0.14,
    top = h + 2,
    opening = h - 0.99,
    base = 2.235,
    y = base + opening * 0.5
  const metal = japanese || snack ? ink : classic ? brass : lodge ? 0x655746 : 0x373f40
  const door = lodge || width < 6 || title === 'FENDI' ? 0 : ((id % 3) - 1) * w * 0.147
  f.box(0, y, 0.066, w, opening, 0.125, ink)
  if (title === deli) return deliFront(f, w, y, opening, top)
  if (title === 'Kings & Queens') return kingsFront(f, w, y, opening, top)
  if (title === 'alo') return aloFront(f, w, y, opening, top)
  if (title === 'SWIM' || title === 'SHOR') return deckEntrance(f,title,w,y,opening,top)
  if (Object.hasOwn(fronts, title)) return shopFront(f, title, w, y, opening, top)
  // The historic pizza window is recessed behind the street aperture.
  // Keep the central bay clear so its own glass and display remain visible.
  if (title === 'Slice of Waikiki Pizza') {
    const bay = 4.28
    const pier = (w - bay) / 2
    f.room(0, y, 0.31, bay, opening, title, 3, 0, [0, bay / 2, 0.04, 0])
    for (const s of [-1, 1]) {
      f.solid('plaster', s * (w - pier) / 2, y, 0.424, pier, opening, 0.36, 0xe6ddc8)
      f.box(s * bay / 2, y, 0.51, 0.065, opening, 0.17, milk)
    }
    f.box(0, top - 0.39, 0.381, w, 0.82, 0.476, milk)
    f.box(0, top - 0.83, 0.961, bay + 0.24, 0.084, 1.63, 0x25386b)
    f.sign(0, top - 0.378, 0.64, 2.562, 0.492, name, bg, fg, 'bold SIZE Arial')
    return
  }
  const stairs = entries[title]
  if (stairs) {
    const span = (w - stairs.width) / 2
    f.room(0, y, 0.31, stairs.width, opening, title, 3, 0, [0, stairs.width / 2, 0.04, 0])
    for (const s of [-1, 1]) {
      f.solid('shell', (s * (w - span)) / 2, y, 0.356, span, opening, 0.256, milk)
      f.solid('koa', (s * stairs.width) / 2, y, 0.487, 0.112, opening, 0.146, oak)
    }
    f.solid('shell', 0, top - 0.39, 0.411, w, 0.81, 0.544, milk)
    f.sign(
      0,
      top - 0.39,
      0.695,
      stairs.width - 0.29,
      0.494,
      title,
      title === 'Seoul Tofu House' ? '#81252b' : '#5f3d2b',
      '#fff7df',
      'bold SIZE Arial',
    )
    return
  }
  if (title === 'SEIKO') return grandSeiko(f, w, top)
  f.room(0, y, 0.31, w, opening, title, back >= 0 ? [3, 1, 3, 6, 6, 6, 6, 7][back] : t, 0.101, [
    door,
    Math.min(0.98, w * 0.29),
    0.049,
    0.055,
  ])
  if (title === 'MONCLER') {
    for (const [x, span] of [[door, 3.752], [-w * 0.289, 2.463]]) {
      awning(f.sub(x, 0), span, top - 0.804, 0xf6f4ec)
      for (const t of [-1, 1])
        f.solid('shell', x + t * (span / 2 + 0.083), y, 0.481, 0.186, opening, 0.382, 0x9ba6a4)
    }
  }
  const frame = f.sub(door, 0.52)
  for (const side of [-1, 1]) {
    const end = side * w * 0.5
    f.solid(
      japanese ? 'koa' : 'shell',
      end,
      base + (h - 0.25) / 2,
      0.4,
      0.215,
      h - 0.25,
      0.67,
      japanese ? oak : milk,
    )
    f.box(end, 2.395, 0.43, 0.252, 0.31, 0.699, 0x887967)
    const half = Math.min(0.98, w * 0.29)
    frame.box(side * half, y, 0, 0.098, opening, 0.185, metal)
    frame.box(side * 0.032, 3.43, 0.02, 0.046, 2.39, 0.135, metal)
    frame.solid('brass', side * 0.153, 3.41, 0.187, 0.029, 0.64, 0.026, classic ? brass : milk)
    for (const b of [3.12, 3.7]) frame.box(side * 0.153, b, 0.142, 0.026, 0.027, 0.119, metal)
    const l = Math.abs(end - door) - half,
      c = door + side * (half + l / 2)
    if (l > 2.23) f.box(c, y, 0.384, 0.066, opening, 0.117, metal)
    if (l > 1.07 && (sweet || classic)) casework(f, c, 2.28, 0.459, l - 0.17, classic ? 'watch' : 'sweet')
    if (japanese && l > 1)
      for (let i = 0; i < 5; i++)
        f.solid('koa', end - side * (0.13 + 0.102 * i), y, 0.45, 0.061, opening, 0.15, oak)
    if (lodge && l > 1.15) {
      if (residential) {
        const g = f.sub(end - side * 0.51, 0.652)
        g.solid('plaster', 0, y, 0, 0.73, opening, 0.29, milk)
        if (side === 1) {
          g.box(0, 3.67, 0.165, 0.31, 0.531, 0.062, ink)
          for (let k = 0; k < 12; k++)
            g.box(
              0.069 * ((k % 3) - 1),
              3.706 - 0.063 * Math.floor(k / 3),
              0.201,
              0.043,
              0.031,
              0.012,
              0xccc9b7,
            )
          g.solid('glow', 0, 3.84, 0.201, 0.2, 0.055, 0.016, 0x98cec6)
        }
      } else if (lobby === 5) {
        for (let j = 0; j < 7; j++)
          f.solid('koa', end - side * (0.18 + 0.117 * j), y, 0.63, 0.072, opening, 0.38, oak)
        f.solid('glow', end - side * 0.51, y + 0.31, 0.895, 0.255, 0.44, 0.151, 0xffdfa5)
      } else {
        f.solid('shell', end - side * 0.51, y, 0.48, 0.78, opening, 0.54, lobby === 6 ? 0xe9e6de : 0xddcfb6)
        f.solid('glow', end - side * 0.51, y + 0.31, 0.798, 0.147, 0.66, 0.127, 0xffe7b8)
      }
    }
  }
  frame.box(0, 4.618, 0, Math.min(2, w * 0.61), 0.081, 0.161, metal)
  f.box(0, 2.283, 0.41, w, 0.096, 0.53, metal)
  f.box(0, top - 0.39, 0.409, w, 0.81, 0.545, trim)
  f.box(0, top - 0.789, 0.42, w, 0.041, 0.65, metal)
  if (title === 'shoreline Hotel · Waikiki') {
    f.sign(w * 0.184, top - 0.38, 0.696, w * 0.5, 0.5, 'HOTEL  WAIKIKI', bg, fg)
  } else if (title === 'Zigu') {
    f.solid('plaster', -w * 0.29, 4.09, 0.684, w * 0.41, 3.72, 0.26, 0xefe5d3)
    for (let i = 0; i < 18; i++) f.box(-w * 0.29, 2.36 + i * 0.206, 0.817, w * 0.41, 0.008, 0.013, 0xb8ab96)
    inscription(f, 'ZIGU', -w * 0.29, 4.01, 0.839, 1.28, 0.26, ink)
    f.pole(-w * 0.29, 4.68, 1.047, 0.365, 0.157, ink)
    f.solid('glow', -w * 0.29, 4.593, 1.047, 0.25, 0.023, 0.25, 0xffdea9)
    cafe(f, -w * 0.27, 1.51)
  } else if (title === 'H&M') {
    f.box(0, top - 0.39, 0.699, w, 0.812, 0.136, milk)
  } else if (title === 'Dukes Lane Market & Eatery') {
    inscription(f, 'DUKES LANE', 0, top - 0.207, 0.705, 3.35, 0.387, 0x8f352c)
    f.sign(0, top - 0.595, 0.695, 2.74, 0.245, 'M A R K E T   &   E A T E R Y', bg, '#542a24')
    for (const s of [-1, 1]) awning(f.sub(s * w * 0.39, 0), w * 0.2, top - 0.17, 0x8b2832)
  } else if (
    ['MAUI BREWING CO.', 'FENDI', 'MONCLER', 'TUDOR', 'SEIKO', 'KITH', 'Fairway Villa'].includes(title)
  ) {
    inscription(
      f,
      name.toUpperCase().replaceAll('.', ''),
      0,
      top - 0.402,
      0.693,
      Math.min(w * 0.76, name.length * 0.335),
      0.36,
      parseInt(fg.slice(1), 16),
    )
  } else {
    f.sign(
      0,
      top - 0.39,
      0.695,
      Math.min(w - 0.32, Math.max(2.22, name.length * 0.298 + 0.75)),
      0.606,
      name,
      bg,
      fg,
      classic || lodge || sweet ? 'SIZE Georgia' : 'bold SIZE Arial',
    )
  }
  if (title === 'KONA Coffee Purveyors') {
    for (let i = 0; i < 5; i++) f.box(-w * 0.44 + i * 1.11, top - 0.117, 1.294, 0.063, 0.14, 2.55, ink)
    f.box(-w * 0.174, top - 0.03, 1.304, w * 0.57, 0.087, 2.57, 0xb7d7dd)
    cafe(f, -w * 0.31, 1.61)
  } else if (title === 'Ross') {
    const b = f.sub(w * 0.38, 1.31, Math.PI / 2)
    b.box(0, 5.14, 0, 1.25, 0.61, 0.14, ink)
    for (const dir of [0, Math.PI])
      b.sub(0, 0, dir).sign(0, 5.14, 0.08, 1.17, 0.49, 'ROSS', bg, fg, 'bold SIZE Arial')
  } else if (title === 'Waffle and Berry' || title === 'Earl’s')
    awning(
      f,
      w - 0.1,
      top - 0.816,
      title === 'Waffle and Berry' ? 0xd0a034 : 0x236488,
    )
  else if (japanese && title !== 'Zigu') lanterns(f, w, top - 0.77)
  else if (lodge || (gilded.has(title) && title !== 'MONCLER') || title === 'MAUI BREWING CO.') {
    f.box(0, top + 0.05, 1.172, w, 0.152, 2.268, metal)
    if (!lodge || id % 3 === 0) blades(f, w, top - 0.044, 1.229, 2.123, 0x855a40)
    for (let i = -1; i <= 1; i++)
      f.solid('glow', i * w * 0.36, top - 0.121, 1.723, 0.178, 0.029, 0.178, 0xffe3ae)
  } else if (t === 3 && h >= 3.8) awning(f, w, top - 0.8, trim, id % 3 ? trim : milk)
  f.shade(0, 0.53, w * 0.61, 0.45)
  f.lamp(0, top - 0.86, 0.8, 5)
}
