import { noa, collective, avenueViews, noaPlan, collectivePlan } from './royal345.js'
import { honolua, courtViews as banyanViews, courtPlan } from './banyanCourt.js'
import { aroma, aromaViews, aromaPlan } from './beachcomber.js'
import { earls, earlViews, earlPlan } from './earls.js'
import { saratogaFinishes, saratogaPlans, saratogaViews } from './saratoga.js'
import { walkFinishes, walkPlans, walkViews } from './walk280.js'
import { northFinishes, northPlans, northViews } from './beachWalkNorth.js'
import { seasideFinishes, seasidePlans, seasideViews } from './seaside333.js'
import { coco, escapeRoom, courtViews, courtPlans } from './lewersCourt.js'
import { tees, abc, plazaViews, plazaPlans } from './plazaWest.js'
import { bagPlans, bagViews, bagFinishes } from './kalakauaBags.js'
import { lewersPlans, lewersViews, lewersFinishes } from './lewers.js'
import { uplift, upliftViews, furnish209 } from './kaiulani209.js'
import { wash, washViews, laundry } from './paradise.js'
import { suzies, suziesViews, furnish151 } from './kaiulani151.js'
import { laneViews, laneFinishes, lanePlans } from './kaiulani159.js'
import { deli, deliViews, furnishDeli } from './delicatessen.js'
import { marketViews, marketFinishes, furnishMarket } from './abcMarkets.js'
import { kingsViews, furnishKings } from './kings.js'
import { aloViews } from './alo.js'
import { resortViews, resortPlans, resortFinishes } from './outriggerStores.js'
// Lining, ceiling, floor, warmth and board pattern. Street openings stay fixed.
export const boutiqueViews = {
  ...avenueViews,
  [honolua]: banyanViews,
  [aroma]: aromaViews,
  [earls]: earlViews,
  ...saratogaViews,
  ...walkViews,
  ...northViews,
  ...seasideViews,
  [uplift]: upliftViews,
  [wash]: washViews,
  [suzies]: suziesViews,
  ...courtViews,
  ...plazaViews,
  ...bagViews,
  ...lewersViews,
  ...resortViews,
  ...marketViews,
  ...laneViews,
  [deli]: deliViews,
  'Kings & Queens': kingsViews,
  alo: aloViews,
  'Tori Richard': {
    entry: ['쇼윈도와 통로', 0, -0.42, 0, -0.13],
    shirts: ['셔츠 진열대', -0.602, -4.25, -0.19, -0.151],
    glass: ['쇼윈도 안쪽', 1.61, -2.298, 2.95, -0.239],
    till: ['가방과 계산대', 1.89, -6.035, -0.113, -0.116],
  },
}
export const boutiqueFinishes = {
  [noa]: [0xf3f4ec, 0xffffff, 0xd8c7a9, 0.32, -1],
  [collective]: [0xfaf7ef, 0xfefefe, 0xd1bfa9, 0.34, -1],
  [honolua]: [0xf5ede1, 0xfff9ec, 0xccc3ae, 0.31, -1],
  [aroma]: [0xf6f5ef, 0xfffdf8, 0xcac3b6, 0.317, -1],
  [earls]: [0xe3d8c4, 0xffedd4, 0x99816c, 0.317, 0],
  ...saratogaFinishes,
  ...walkFinishes,
  ...northFinishes,
  ...seasideFinishes,
  [uplift]: [0x252528, 0x212127, 0x967f68, 0.13, 0],
  [wash]: [0xf6f3ee, 0xfdfcf6, 0xbdbab0, 0.22, -1],
  [suzies]: [0xede5df, 0xe7e4df, 0xe1cebc, 0.19, -1],
  [coco]: [0xfff4e3, 0xfffbe6, 0x915430, 0.38, 1],
  [escapeRoom]: [0x60687d, 0x242128, 0x9d8266, 0.39, 1],
  [tees]: [0x936246, 0x312b28, 0xbfa58a, 0.28, 1],
  [abc]: [0xe6d8bd, 0xfff8eb, 0xd5c4ae, 0.22, 1],
  ...bagFinishes,
  ...lewersFinishes,
  ...resortFinishes,
  ...marketFinishes,
  ...laneFinishes,
  [deli]: [0xfffbf3, 0xfffdf9, 0xad9480, 0.27, 4],
  'Kings & Queens': [0xfffcf3, 0xfffcf8, 0xd9b692, 0.23, 4],
  'Tori Richard': [0xffefd9, 0xfff6e8, 0xe1c7a3, 0.37, 1],
  'Mānoa Chocolate': [0x1e573e, 0xefeee2, 0x504f4d, 0.53, 0],
  'Island Slippery': [0xc6ac88, 0xfbefe0, 0xd8c9b4, 0.53, 0],
  Kahala: [0x193f56, 0xfbeed7, 0xbd9469, 0.53, 1],
  ROXY: [0xefddc6, 0xf9f4eb, 0x888888, 0.53, 0],
  'Sand People': [0xefe7dc, 0xede1d3, 0x896347, 0.53, 1],
  'SoHa Living': [0xddf2ee, 0xffffff, 0x736461, 0.53, 1],
  'Reyn Spooner': [0xfaf2de, 0xf4e6db, 0xb0693c, 0.53, 1],
  Noanoa: [0xc48047, 0x986535, 0xb9a989, 0.53, 0],
  'Sunshine Swimwear': [0xffeca8, 0x694432, 0xa58168, 0.53, 1],
  '123 Waikiki Mart': [0x94735b, 0xd3b28d, 0x846358, 0.53, 1],
  '123 Store': [0xe5dbbd, 0xc5c3be, 0xbcac96, 0.53, 0],
}
const S = [-1, 1],
  R = Math.PI / 2,
  oak = 0xac7447,
  teal = 0x3eaaa9,
  navy = 0x192a44,
  linen = 0xfff0cf
export function boutique(name, f) {
  if (name === noa) return noaPlan(f)
  if (name === collective) return collectivePlan(f)
  if (name === honolua) return courtPlan(f)
  if (name === aroma) return aromaPlan(f)
  if (name === earls) return earlPlan(f)
  if (Object.hasOwn(saratogaPlans, name)) return saratogaPlans[name](f)
  if (Object.hasOwn(walkPlans, name)) return walkPlans[name](f)
  if (Object.hasOwn(northPlans, name)) return northPlans[name](f)
  if (Object.hasOwn(seasidePlans,name)) return seasidePlans[name](f)
  if (Object.hasOwn(courtPlans, name)) return courtPlans[name](f)
  if (Object.hasOwn(plazaPlans, name)) return plazaPlans[name](f)
  if (Object.hasOwn(bagPlans, name)) return bagPlans[name](f)
  if (Object.hasOwn(lewersPlans, name)) return lewersPlans[name](f)
  if (name === uplift) return furnish209(f)
  if (name === wash) return laundry(f)
  if (name === suzies) return furnish151(f)
  if (Object.hasOwn(lanePlans, name)) return lanePlans[name](f)
  if (name === deli) return furnishDeli(f)
  if (Object.hasOwn(marketViews, name)) return furnishMarket(name, f)
  if (name === 'Kings & Queens') return furnishKings(f)
  if (Object.hasOwn(resortPlans, name)) return resortPlans[name](f)
  const { frame, W, B, h, ink, white, slab, desk, lights, drum, plant, rail, wall, color, bounce, hat } = f
  const { put, box } = frame()
  const logo = (x, y, z, l) => put('logo', x, y, z, l, 0.42, 0.076, white)
  const back = (c = oak) => {
    desk(0, B + 1.56, 2.42, c)
    logo(0, 2.19, B + 0.09, 2.39)
  }
  const tracks = (x) => {
    for (const s of S) lights(s * x, B / 2, -B - 0.55)
  }
  function pendant(x, z, y, r) {
    put('tube', x, (h + y) / 2, z, 0.018, h - y, 0.018, ink)
    put('oval', x, y, z, r, r, r, linen)
    put('light', x, y - r * 0.3, z, r * 0.74, 0.037, r * 0.74, linen)
  }
  if (name === 'Mānoa Chocolate') {
    // The narrow pop-up sits inside a wider street bay.
    for (const s of S) {
      const width = W - 1.85,
        x = s * (1.85 + width / 2)
      frame(x, B / 2).foot(width, -B - 0.02)
      put('lining', x, h / 2, B / 2, width, h, -B, 0x23583a)
      const g = frame(s * 1.592, -3.94, -s * R)
      g.foot(6.62, 0.51)
      for (let i = 0; i <= 6; i++) g.box((i - 3) * 1.09, 1.33, -0.14, 0.035, 2.52, 0.039, ink)
      for (let j = 0; j <= 5; j++) {
        const y = 0.29 + j * 0.435
        g.put('board', 0, y, 0, 6.62, 0.074, 0.53, oak)
        if (j === 5) break
        g.put('light', 0, y + 0.382, 0.21, 6.54, 0.018, 0.017, linen)
        for (let i = 0; i < 36; i++) {
          const u = (i - 17.5) * 0.18,
            c = [linen, 0xb7724b, 0x607b62, 0xa7b8e1, 0x313650, 0x7e323b][(Math.floor(i / 6) + s * j + 6) % 6]
          g.box(u, y + 0.188, 0.098, 0.167, 0.292, 0.158, c, 0, -0.09)
          g.box(u, y + 0.204, 0.178, 0.132, 0.062, 0.005, ink, 0, -0.09)
          g.box(u, y + 0.204, 0.184, 0.101, 0.015, 0.004, white)
        }
      }
      for (const z of [-1, -5.31]) plant(s * 1.56, 2.49, z)
    }
    for (const side of S) {
      box(side, (h + 2.61) / 2, -2.31, 0.022, h - 2.61, 0.024, ink)
      plant(side * 0.691, 0.961, B + 1.13)
      put('board', side * 1.333, 1.38, B + 0.24, 0.07, 2.76, 0.445, oak)
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4
      put(
        'oval',
        0.442 * Math.sin(a),
        1.953 + 0.32 * Math.cos(a),
        B + 0.112,
        0.183,
        0.41,
        0.065,
        [0xd87333, 0xe4b552, 0x963516][i % 3],
        -a,
      )
    }
    tracks(0.86)
    desk(0, B + 1.14, 1.86, oak)
    logo(0, 2.386, -2.237, 2.72)
    put('board', 0, 2.386, -2.308, 2.79, 0.482, 0.076, oak)
    bounce(0, 2.2, -3, 0.8)
    return
  }
  if (name === 'Island Slippery') {
    function slippers(g, l, rows, start) {
      g.foot(l, 0.43)
      g.put('board', 0, 1.26, -0.19, l, 2.51, 0.07, 0xb79570)
      g.box(0, 2.51, 0, l, 0.061, 0.44, white)
      g.put('light', 0, 2.46, 0.15, l, 0.028, 0.03, linen)
      const n = Math.floor(l / 0.423)
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) / n - 0.5) * l,
            y = start + 0.48 * j
          g.box(x, y + 0.18, 0, 0.025, 0.023, 0.37, ink)
          for (const s of S) {
            const u = x + s * 0.084
            g.put('oval', u, y, 0.06, 0.144, 0.326, 0.062, color(2 * i + j))
            for (const t of S)
              g.box(u + t * 0.03, y + 0.041, 0.102, 0.019, 0.131, 0.027, j % 2 ? white : ink, t * 0.52)
          }
          g.box(x + 0.123, y - 0.07, 0.098, 0.043, 0.085, 0.01, white, -0.23)
        }
    }
    for (const s of S) {
      slippers(wall(s, -4.13), 6.9, 5, 0.35)
      slippers(frame(s * 2.691, B + 0.31), 2.64, 5, 0.35)
    }
    slippers(frame(0, B + 0.31), 2.517, 2, 0.35)
    box(0, 1.82, B + 0.43, 2.25, 1.24, 0.122, ink)
    put('glass', 0, 1.82, B + 0.502, 2.16, 1.152, 0.023, navy)
    desk(0, -2.83, 3.31, navy)
    logo(0, 0.579, -2.347, 1.59)
    plant(0.87, 0.961, -2.77)
    for (const s of S) slab(frame(s * 2.29, -5.096, R), 2.26, 0.72, 0.46, 0x846046)
    tracks(2.87)
    return
  }
  if (name === 'SoHa Living' || name === 'Sand People') {
    const soha = name === 'SoHa Living',
      paint = soha ? white : 0x614432
    function goods(g, l, rows) {
      g.foot(l, 0.48)
      g.box(0, 1.28, -0.229, l, 2.56, 0.038, soha ? 0xd6e0d7 : 0x795538)
      for (const s of S) g.box(s * (l / 2 - 0.019), 1.28, 0, 0.041, 2.56, 0.46, paint)
      for (let j = 0; j <= rows; j++) {
        const y = 0.16 + (j * 2.36) / rows
        g.box(0, y, 0, l, 0.046, 0.47, paint)
        if (j === rows) break
        for (let i = -3; i <= 3; i++) {
          const x = (i * l) / 7.4,
            c = [teal, linen, 0xcba075, white, 0xaed1c9][(i + 5 + j) % 5]
          if ((i + j) % 3 === 0) {
            g.box(x, y + 0.202, 0, 0.308, 0.349, 0.058, white, 0, -0.09)
            g.box(x, y + 0.202, 0.031, 0.249, 0.253, 0.012, c, 0, -0.09)
          } else {
            g.put('cone', x, y + 0.135, 0, 0.22, 0.226, 0.22, c, Math.PI)
            g.put('tube', x, y + 0.254, 0, 0.181, 0.019, 0.181, 0x735746)
            g.put('oval', x + 0.116, y + 0.16, 0, 0.083, 0.113, 0.044, c)
          }
        }
      }
    }
    for (const s of S) {
      const l = (-B - 1.8) / 3
      for (let i = 0; i < 3; i++) goods(wall(s, -1.13 - l * (i + 0.5)), l, 5)
    }
    back(paint)
    tracks(2.44)
    if (soha) {
      for (let i = 0; i < 3; i++) {
        const x = i % 2 ? -1.23 : 1.14,
          z = -2.12 - i * 2.42
        const g = frame(x, z, 0.14)
        g.foot(2.06, 0.86)
        for (const y of [0.181, 0.846]) g.box(0, y, 0, 2.06, 0.059, 0.86, white)
        for (const side of S) for (const t of S) g.box(side * 0.92, 0.511, t * 0.34, 0.05, 0.682, 0.05, ink)
        for (let j = -2; j <= 2; j++) {
          g.put('cone', j * 0.357, 0.398, 0, 0.325, 0.368, 0.431, j % 2 ? teal : linen, Math.PI)
          g.box(j * 0.357, 0.408, 0.189, 0.123, 0.063, 0.014, white)
        }
        for (const s of S) for (const t of S) g.put('oval', s * 0.92, 0.081, t * 0.34, 0.147, 0.15, 0.07, ink)
        for (let j = 0; j < 3; j++) {
          hat(g, -0.713, 0.891 + j * 0.18, 0, j + i)
          for (const t of S) {
            const u = -0.264 + j * 0.327
            g.put('tube', u, 1.022, t * 0.169, 0.196, 0.293, 0.196, j % 2 ? teal : white)
            g.put('tube', u, 1.183, t * 0.169, 0.192, 0.028, 0.192, oak)
            g.box(u, 1.024, t * 0.169 + 0.093, 0.113, 0.092, 0.012, linen)
          }
        }
        plant(x + 0.81, 0.88, z)
        pendant(x, z, 2.37, 0.26)
        for (let j = 0; j < 8; j++) {
          const a = (j * Math.PI) / 4
          put('metal', x, 2.25, z, 0.034, 0.035, 1.05, ink, 0, 0, a)
          put('light', x + 0.497 * Math.sin(a), 2.33, z + 0.497 * Math.cos(a), 0.055, 0.178, 0.055, linen)
        }
      }
    } else {
      const door = frame(-1.86, -0.746, 1.08)
      door.foot(1.41, 0.086)
      for (const s of S) door.box(s * 0.665, 1.19, 0, 0.08, 2.38, 0.09, teal)
      for (const y of [0.214, 2.33]) door.box(0, y, 0, 1.33, y < 1 ? 0.427 : 0.102, 0.09, teal)
      door.put('glass', 0, 1.369, 0, 1.25, 1.88, 0.022, white)
      goods(frame(2.237, -0.79), 2.73, 4)
      for (let i = 0; i < 6; i++) {
        const t = 0.35 + i * 0.603,
          y = 2.14 + 0.156 * Math.sin(i * 5)
        put('tube', t, (y + h) / 2, -2.24, 0.012, h - y, 0.012, white)
        for (let k = 0; k < 5; k++) {
          const a = (k * 2 * Math.PI) / 5
          put('oval', t - 0.069 * Math.sin(a), y + 0.069 * Math.cos(a), -2.24, 0.049, 0.191, 0.044, linen, a)
        }
      }
      drum(0.29, -3.83, 1.015, 0.76, white)
      for (let k = 0; k < 10; k++)
        hat(frame(), 0.29 + 0.723 * Math.sin(k * 0.628), 0.781, -3.83 + 0.723 * Math.cos(k * 0.628), k)
      plant(0.29, 0.76, -3.83)
    }
    return
  }
  function shirt(g, x, y, z, c, long = false) {
    g.put('aloha', x, y, z, 0.456, 0.57, 0.23, c)
    for (const s of S) {
      g.put('aloha', x + s * 0.239, y + 0.123, z, 0.183, 0.279, 0.225, c, s * 0.382)
      g.box(x + s * 0.057, y + 0.257, z + 0.121, 0.089, 0.131, 0.018, c, s * 0.54)
    }
    if (long) g.put('cone', x, y - 0.468, z, 0.621, 0.61, 0.32, c)
    else for (let j = -2; j < 3; j++) g.box(x, y + 0.079 * j, z + 0.119, 0.015, 0.014, 0.007, linen)
  }
  function model(x, z, c, long = false) {
    const g = frame(x, z)
    g.foot(0.74, 0.61)
    g.put('board', 0, 0.064, 0, 0.74, 0.128, 0.61, oak)
    for (const s of S) {
      g.put('oval', s * 0.113, 0.613, 0, 0.167, 1, 0.164, linen)
      g.put('oval', s * 0.31, 1.163, 0, 0.109, 0.561, 0.117, linen, s * 0.077)
      if (!long) g.box(s * 0.115, 0.957, 0, 0.222, 0.381, 0.239, 0xbcaa8e)
    }
    g.put('tube', 0, 1.631, 0, 0.127, 0.212, 0.137, linen)
    shirt(g, 0, 1.331, 0, c, long)
  }
  function folded(g, len, height, tone) {
    g.foot(len, 1.094)
    g.put('board', 0, height - 0.04, 0, len, 0.08, 1.094, tone)
    for (const s of S)
      for (const t of S)
        g.box(s * (len / 2 - 0.092), height * 0.47, t * 0.435, 0.083, height * 0.94, 0.083, tone)
    const n = Math.floor(len / 0.455)
    for (let i = 0; i < n; i++)
      for (const s of S) {
        const count = 3 + ((i * 5 + s + 1) % 4),
          x = len * ((i + 0.5) / n - 0.5),
          c = color(i + 3 * s + 3)
        for (let j = 0; j < count; j++) {
          const a = 0.044 * Math.sin(i + j),
            y = height + 0.024 + j * 0.048
          g.put('aloha', x, y, s * 0.25, 0.396, 0.046, 0.418, c, 0, 0, a)
          g.put('oval', x, y, s * 0.457, 0.403, 0.045, 0.039, c, 0, 0, a)
        }
        for (const t of S)
          g.box(x + 0.044 * t, height + 0.048 * count + 0.013, s * 0.14, 0.11, 0.031, 0.078, c, 0, 0, 0.51 * t)
      }
  }
  function perimeter(side) {
    for (let i = 0; i < 3; i++) rail(wall(side, -1.42 + ((B + 2.17) * (i + 0.5)) / 3, 0.421), (-B - 2.29) / 3)
  }
  if (name === 'Tori Richard') {
    // Later window displays replaced the original opening-day car.
    tracks(1.86)
    for (const [x, z, tone, dress] of [
      [-2.54, -0.689, 0xe9ddce, false],
      [-1.645, -0.652, 0x2c3545, true],
      [1.67, -0.814, 0xd25449, false],
      [2.512, -0.648, 0x8575a7, true],
    ]) {
      model(x, z, tone, dress)
      for (const side of S) {
        put('oval', x + side * 0.113, 0.172, z + 0.053, 0.123, 0.092, 0.231, linen)
        put('oval', x + side * 0.113, 0.293, z, 0.099, 0.234, 0.104, linen)
        put('oval', x + side * 0.336, 0.884, z, 0.073, 0.209, 0.081, linen)
      }
    }
    for (const s of S) {
      for (let j = 0; j < 2; j++) {
        const z = -2.516 - 2.516 * j
        rail(wall(s, z, 0.402), 2.348)
        for (let i = -1; i <= 1; i++) shirt(wall(s, z + i * 0.695, 0.41), 0, 2.279, 0, color(6 + j + i + s))
      }
      bounce(2.055 * s, 2.588, -0.84, 0.77)
    }
    folded(frame(-1.56, -2.74), 1.48, 0.722, 0xd2ae89)
    folded(frame(1.552, -3.82), 1.521, 0.837, 0xcfaa81)
    // Recessed timber shirt bar, lighted lattice dividers and bag shelves.
    const wood = 0xb38b68
    for (const s of S) {
      const g = frame(s * 2.188, B + 0.354)
      g.foot(1.93, 0.674)
      g.put('board', 0, 1.33, -0.271, 1.93, 2.66, 0.071, 0x765342)
      for (const j of [-1, 0, 1]) g.put('board', j * 0.941, 1.33, 0, 0.054, 2.66, 0.616, wood)
      for (let i = 0; i < 5; i++) {
        const y = 0.164 + i * 0.514
        g.put('board', 0, y, 0, 1.922, 0.052, 0.616, wood)
        for (const side of S) {
          const x = 0.459 * side
          if (s < 0) {
            for (let j = 0; j < 6; j++)
              g.put('aloha', x, y + 0.061 + j * 0.062, 0.074, 0.552, 0.061, 0.436, color(i * 2 + side + 2))
          } else {
            g.box(x, y + 0.168, 0.06, 0.398, 0.274, 0.196, i % 2 ? linen : 0xc8854d)
            for (const t of S) g.put('metal', x + t * 0.087, y + 0.35, 0.122, 0.013, 0.146, 0.018, 0x7e4f31, t * 0.24)
            g.box(x, y + 0.417, 0.122, 0.152, 0.018, 0.018, 0x7e4f31)
          }
        }
      }
      for (let j = 0; j < 10; j++) {
        const x = s * 0.883,
          y = 0.163 + j * 0.244
        box(x, y, B + 0.121, 0.488, 0.235, 0.033, 0xbad4d1)
        for (const t of S) box(x + t * 0.086, y, B + 0.148, 0.026, 0.253, 0.035, wood, t * 0.49)
      }
    }
    desk(1.792, -7.667, 2.119, wood)
    folded(frame(-0.979, -6.874), 2.133, 0.894, wood)
    for (const [x, y, z, c] of [
      [-1.48, 2.418, -6.867, linen],
      [-0.964, 2.183, -6.749, linen],
      [-0.396, 2.362, -6.931, ink],
    ]) {
      put('tube', x, (y + h) / 2, z, 0.015, h - y, 0.015, ink)
      put('tube', x, y, z, 0.339, 0.465, 0.339, c)
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8
        box(x + 0.17 * Math.sin(a), y, z + 0.17 * Math.cos(a), 0.015, 0.453, 0.015, wood)
      }
      put('spot', x, y - 0.237, z, 0.311, 0.015, 0.311, linen)
      bounce(x, y - 0.239, z, 0.781)
    }
    return
  }
  if (name === 'Sunshine Swimwear') {
    for (let i = -10; i <= 10; i++) put('board', i * 0.406, h - 0.046, B / 2, 0.357, 0.087, -B, oak)
    for (let i = 0; i < 5; i++)
      pendant((i - 2) * 1.07, -1.84 - 0.44 * (i % 2), 2.44 + 0.138 * Math.cos(i * 2.7), 0.348)
    for (const s of S) {
      const g = wall(s, B / 2, 0.36)
      g.foot(-B - 1.6, 0.52)
      for (let j = 0; j < 3; j++) {
        const y = 0.651 + j * 0.758
        g.box(0, y + 0.297, 0, -B - 1.6, 0.028, 0.039, ink)
        for (let i = -5; i <= 5; i++) {
          const x = i * 0.588,
            c = color(i + 5 + j)
          for (const t of S) {
            g.put('oval', x + t * 0.092, y + 0.114, 0.061, 0.215, 0.174, 0.134, c, t * 0.229)
            g.box(x + t * 0.145, y + 0.234, 0.034, 0.018, 0.193, 0.019, c, t * 0.27)
          }
          g.put('cone', x, y - 0.154, 0.042, 0.316, 0.166, 0.152, c, Math.PI)
        }
      }
      rail(frame(s * 1.951, -3.551, R), 2.47)
    }
    model(-2.15, -0.61, teal, true)
    back()
    return
  }
  tracks(2.37)
  for (const s of S) perimeter(s)
  if (name === 'Kahala' || name === 'Reyn Spooner') {
    const kahala = name === 'Kahala'
    const g = frame(0, B + 0.396)
    g.foot(2 * W - 1.68, 0.774)
    g.put('board', 0, 1.363, -0.324, 2 * W - 1.68, 2.725, 0.093, oak)
    for (let i = -4; i <= 4; i++) shirt(g, i * 0.669, 2.053, 0, color(i + 4))
    rail(g, 2 * W - 1.7)
    logo(0, 2.555, B + 0.47, 3.8)
    if (kahala) {
      model(0.289, -5.208, navy)
      for (const s of S) put('board', s * 3.06, 1.253, B + 0.659, 0.183, 2.506, 0.192, oak)
      for (const s of S) {
        model(s * 2.453, -0.76, s > 0 ? navy : 0x8da596)
        plant(s * 3.295, 0, -0.837)
        drum(s * 1.242, -3.142, 0.786, 0.825, oak)
        for (let j = 0; j < 5; j++)
          hat(frame(), s * 1.242 + 0.49 * Math.cos(j * 1.256), 0.846, -3.142 + 0.49 * Math.sin(j * 1.256), j)
      }
      folded(frame(-1.079, -5.72, R), 2.416, 0.883, oak)
      desk(1.77, -6.71, 1.81, oak)
    } else {
      put('tube', -0.757, 0.01, -2.951, 3.563, 0.019, 3.563, 0xe1d1ac)
      for (const x of [-2.83, 2.83]) {
        frame(x, -3.64).foot(0.574, 0.574)
        put('tube', x, h / 2, -3.64, 0.574, h, 0.574, white)
      }
      folded(frame(-0.757, -2.951, 0.097), 1.926, 0.791, oak)
      folded(frame(0.186, -5.953), 3.118, 0.93, navy)
      model(2.44, -0.83, teal)
      desk(-2.08, -7.511, 1.41, navy)
    }
  } else if (name === 'ROXY') {
    back(ink)
    folded(frame(0.88, -2.208, -0.06), 2.293, 0.82, white)
    folded(frame(-0.993, -5.027, R), 2.46, 0.747, oak)
    box(-W + 0.34, 2.558, -4.338, 0.077, 0.046, 7.532, ink)
    for (let i = 0; i < 8; i++) shirt(wall(-1, -1.11 - i * 0.92, 0.4), 0, 2.234, 0, color(i))
    const g = frame(2.36, -5.032, -0.35)
    g.foot(0.714, 0.42)
    g.put('oval', 0, 1.166, 0, 0.623, 2.332, 0.149, 0xffc851, -0.114)
    g.box(0, 1.17, 0.079, 0.038, 2.19, 0.018, ink, -0.114)
  } else if (name === 'Noanoa') {
    for (let i = 0; i < 18; i++) put('board', 0, h - 0.081, -0.207 - i * 0.471, 2 * W, 0.15, 0.439, 0x81472c)
    for (const s of S) {
      rail(frame(s * 1.676, -4.046, R + s * 0.19), 2.712)
      model(s * 1.504, -0.729, s === 1 ? teal : 0xb7462b, true)
    }
    for (const s of S) {
      model(s * 1.37, -2.127, s === 1 ? 0x803821 : 0x3d7881, true)
      pendant(s * 1.03, -3.274, 2.298, 0.289)
    }
    model(2.366, -0.93, 0x823634, true)
    back()
  } else {
    const bags = name === '123 Waikiki Mart'
    for (const s of S) {
      rail(frame(s * 1.824, -4.61, R), 3.091)
      if (bags) {
        for (let i = 0; i < 3; i++) {
          const g = frame(s * (1.22 + i * 0.934), -0.841 - 0.142 * i)
          slab(g, 0.899, 1.15, 0.234, ink)
          for (let j = 0; j < 3 + i; j++) {
            g.put('aloha', 0, 0.363 + j * 0.253, 0, 0.833, 0.239, 0.784, color(i + j))
            g.box(0, 0.38 + j * 0.253, 0.403, 0.238, 0.055, 0.022, ink)
          }
        }
      } else {
        for (let j = 0; j < 3; j++)
          for (let k = 0; k < 2; k++)
            shirt(frame(), s * (1.36 + j * 0.814), 1.106 + k * 0.846, -0.54, color(j + s + 2 + 3 * k))
        const g = frame(s * 2.182, -0.591)
        g.foot(2.56, 0.559)
        g.box(0, 0.267, 0, 2.56, 0.532, 0.559, white)
        for (let j = 0; j < 2; j++) box(s * 2.182, 1.418 + j * 0.846, -0.54, 2.59, 0.056, 0.041, ink)
        if (s === 1)
          for (let j = 0; j < 5; j++) put('light', 0, h - 0.141, -1.716 * j - 0.627, 2.217, 0.074, 0.284, white)
      }
    }
    back(ink)
  }
}
