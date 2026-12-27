import { butcher, aloha, butcherRoom, alohaRoom } from './marineSurf.js'
import { bario, noodle, stixHall } from './stix.js'
import { han, hanRoom } from './han.js'
import { ihop, rivals, breakfast, lounge } from './malia.js'
import { gyu, yakiniku } from './gyu.js'
import { wave, kahuna, meet, hale, kuhioBarViews, waveRoom, ohiaRoom, studio } from './kuhioBars.js'
import { mosa, icePlan } from './lauulaIce.js'
import { desi, leo, plazaPlan } from './seasideFood.js'
import { italy, harumi, sushiRoom, trattoria } from './royalDining.js'
import { sam, skewer, royalCourt } from './royal353.js'
import { islandBurger, islandDining } from './bigIsland.js'
import { topped, cuckoo, lanePlan } from './royalLane.js'
import { hys, hysRoom } from './hys.js'
import { ululani, iceRoom } from './ululani.js'
import { burger, pina, hallPlan } from './foodHall.js'
import { nalu, cafe } from './lewersCourt.js'
import { westPlans, ara, gin, ice } from './beachWest.js'
import { chang, changRoom } from './plazaWest.js'
import { walkPlans } from './beachWalkDining.js'
import { targetRoom } from './targetCafe.js'
import { brunch, grind, brunchRoom, grindRoom } from './kuhioBreakfast.js'
import { greek, yogurt } from './paradise.js'
import { ocean, oceanRoom } from './blueOcean.js'
import { sunGrill, sunCourt } from './sunGrill.js'
import { monarch, grove, lunchPlans } from './plateLunch.js'
import { coffeePlans, coffeeFinishes } from './islandCoffee.js'
import { beachGrill, grillInterior } from './kuhioGrill.js'
import { hyattDeck } from './hyattDeck.js'
import { kaiFresh } from './kaiFresh.js'
import { cookiePlans, cookieFinishes } from './cookies.js'
import { centralPlans, centralFinishes } from './central.js'
import { treatPlans, treatFinishes } from './treats.js'
import { junctionPlans, junctionFinishes } from './junction.js'
import { landing } from './laylow.js'
import { courtyardFinishes, courtyardPlans } from './marketDining.js'
import { kuhioFinishes, kuhioPlans } from './kuhio.js'
import { strandPlans, strandFinishes } from './strand.js'
// Frontage faces +Z. Angles rotate the service face, seats and their
// collision masks together. Dimensions estimate the public dining areas.
const pi = Math.PI,
  right = pi / 2,
  sides = [-1, 1]
const oak = 0xd0a468,
  espresso = 0x512b21,
  walnut = 0x854832,
  red = 0xa82921,
  ivory = 0xf3e7cc,
  teal = 0x306568,
  black = 0x282327
// Branch finishes: lining, ceiling, floor, light temperature, tile or boards.
// Keep the actual facade opening and the navigation identifier independent.
export const finishes = {
  [brunch]: [0xf6eddb, 0xfffaf1, 0xd1c8b6, 0.31, -2],
  [chang]: [0x50332a, 0x272428, 0x8c6e5b, 0.43, 4],
  [ihop]: [0xf2cf97, 0xffeed2, 0x735945, 0.29, -1],
  [rivals]: [0x633d37, 0x272231, 0x423334, 0.22, -1],
  [bario]: [0x755649, 0x262326, 0x685448, 0.285, -1],
  [noodle]: [0x755649, 0x262326, 0x685448, 0.285, -1],
  [butcher]: [0x996b47, 0xeed9c3, 0x544139, 0.44, -1],
  [aloha]: [0xc2ae97, 0xf3ece0, 0x4a4642, 0.41, -1],
  [han]: [0x755649, 0x262326, 0x685448, 0.285, -1],
  [gyu]: [0xe8dbbd, 0x292527, 0x514841, 0.34, -1],
  [hale]: [0xb7a598, 0x353232, 0x867567, 0.21, -1],
  [wave]: [0x725342, 0x332929, 0x72503a, 0.29, -1],
  [kahuna]: [0x583d2e, 0x45332a, 0x795142, 0.31, -1],
  [meet]: [0x624739, 0x393137, 0x865d49, 0.28, -1],
  [mosa]: [0xf1c3a8, 0xffeadb, 0xbab5aa, 0.276, -1],
  [desi]: [0xece4d7, 0xeee9de, 0xa49788, 0.23, -1],
  [leo]: [0xece4d7, 0xeee9de, 0xa49788, 0.23, -1],
  [italy]: [0xe0bc93, 0xf4e1c7, 0x917966, 0.32, -1],
  [harumi]: [0xe9caa2, 0xf9e7cc, 0x866141, 0.41, -1],
  [islandBurger]: [0x5f5342, 0x292626, 0x938b80, 0.123, -1],
  [topped]: [0x7cc8aa, 0xfff5dd, 0x98582f, 0.29, -1],
  [cuckoo]: [0x7cc8aa, 0xfff5dd, 0x98582f, 0.29, -1],
  [hys]: [0x632c1b, 0x502915, 0x65291e, 0.181, -1],
  [ululani]: [0xfff7ef, 0xfaf9ee, 0x948777, 0.23, -1],
  [nalu]: [0xfff3d8, 0x26242a, 0x907560, 0.31, 1],
  [burger]: [0xb29572, 0x26272b, 0x99795c, 0.35, 1],
  [pina]: [0xb29572, 0x26272b, 0x99795c, 0.35, 1],
  [gin]: [0xf2dbab, 0xffeed0, 0x816b57, 0.42, 1],
  [ara]: [0xe2ad65, 0xffedc5, 0x946847, 0.24, 1],
  [ice]: [0xdddace, 0xfffdef, 0x91867a, 0.21, 1],
  Taormina: [0xe9d8be, 0xfff4d1, 0xb19776, 0.37, 1],
  'Yard House': [0x694937, 0x332d2c, 0x49392f, 0.18, 0],
  Starbucks: [0xf4efea, 0xfffefa, 0xddd9cb, 0.16, 1],
  Target: [0xf4efea, 0xfffefa, 0xddd9cb, 0.16, 1],
  [grind]: [0xf9f7f0, 0xfbfaf6, 0xddd9cc, 0.16, 0],
  [ocean]: [0xd3b48a, 0xd3cebd, 0x666164, 0.18, -1],
  [sam]: [0xf0e6ce, 0xfff5df, 0x906545, 0.33, -1],
  [skewer]: [0xffcc84, 0xfff5df, 0xbda992, 0.33, -1],
  [sunGrill]: [0xf8f4ec, 0xffffff, 0x5b7040, 0.2, -1],
  [monarch]: [0x605754, 0x252220, 0x574f4a, 0.64, -1],
  [grove]: [0xf2ebde, 0xd8d6cc, 0x5e5248, 0.23, -1],
  [beachGrill]: [0xf2eadf, 0xdcd9d2, 0xcfc6bb, 0.18, -1],
  ...strandFinishes,
  ...kuhioFinishes,
  ...coffeeFinishes,
  ...courtyardFinishes,
  ...junctionFinishes,
  ...treatFinishes,
  ...centralFinishes,
  ...cookieFinishes,
  'Kai Fresh': [0x5e3b32, 0xf3eadf, 0xafa391, 0.48, 1],
  'Tanaka of Tokyo': [0x432726, 0x291b17, 0x852825, 0.93, 1],
  'Kirin Restaurant': [0xc58b4f, 0xffce87, 0x683b2e, 0.75, 1],
  'Sushi Sho': [0x584036, 0x271917, 0x50362c, 0.82, 0],
  'Kaiwa teppan & sushi': [0x27262b, 0x201b1e, 0x423c35, 0.36, 1],
  Baikohken: [0xe3dacc, 0xe2b986, 0x978577, 0.57, 1],
  'Camado Ramen Tavern': [0x49362d, 0x252122, 0x524942, 0.53, 1],
  Zigu: [0x6d4f39, 0x30241f, 0x604336, 0.94, 0],
  'natuRe waikiki': [0x685d51, 0x3d2e23, 0x796354, 0.62, 0],
  'Izakaya 855-ALOHA': [0xc5a070, 0xffe4b2, 0x96683c, 0.65, 0],
  Umi: [0xbd976e, 0x977151, 0xa2856a, 0.38, 0],
  SHOR: [0xfffbed, 0xf7f6ec, 0xebd5b0, 0.31, 1],
  SWIM: [0xfffbed, 0xf7f6ec, 0xebd5b0, 0.31, 1],
  'Kuhio Beach Grill': [0xe0caa8, 0xfff1dc, 0xae947c, 0.19, 1],
  'Kamakura Surf + Dine': [0xfff4e4, 0xfdf9f0, 0xbfb9b2, 0.12, 1],
  'Tim Ho Wan': [0xd4b38a, 0x885537, 0xe4d0ac, 0.54, 1],
  'Piko Kitchen + Bar': [0x9e582d, 0xb57541, 0x70655a, 0.65, 1],
  Basalt: [0x463c34, 0x4f453a, 0x897764, 0.62, 1],
  'MAUI BREWING CO.': [0x674b3d, 0x312728, 0xb48d62, 0.33, 0],
  'In Between': [0x412e36, 0x302532, 0x342733, 0.86, 1],
  'Honolulu Tavern': [0x352924, 0x635038, 0x593929, 0.9, 0],
  "Kelley O'Neil's": [0x644132, 0x885837, 0x452a20, 0.66, 0],
  'Green Lady Cocktail Room': [0x271c1e, 0x422a1a, 0x373239, 0.99, 1],
  Hideout: [0xb48360, 0xd1aa80, 0x766350, 0.47, 1],
  'Heavenly Island Lifestyle': [0xeddac0, 0xe5decf, 0x54483c, 0.48, 1],
  'Spada Bar & Restaurant': [0x725340, 0xf3e9db, 0xb6a394, 0.45, 1],
  'Kai Poke': [0xfffefa, 0xfffdf3, 0xc18258, 0.22, 0],
  'bb.q Chicken': [0xffefcf, 0x352925, 0xe5d1b6, 0.29, 1],
  Shingen: [0xac642c, 0x2d2118, 0x826445, 0.91, 1],
  'Tempura Kiki': [0xd2a476, 0x2b2320, 0x898279, 0.74, 1],
  'Ribs & Broth': [0x8d643c, 0xc6a887, 0x75726d, 0.58, 1],
  "Nana's Green Tea": [0x4a4945, 0xddd6ca, 0xc0b499, 0.24, 1],
  'Acai Republic': [0xfaf4e7, 0xf9f9f9, 0xe8d5aa, 0.17, 0],
  [greek]: [0xf9df76, 0xfffaf4, 0xc4c2bc, 0.15, 1],
  'Aloha Hot Dog & Banh Mi': [0xffebe0, 0xfffdfa, 0xc0a486, 0.19, 1],
  Hapas: [0xb35835, 0xbf9673, 0x9f7858, 0.78, 1],
}

function furniture(room, parts) {
  const { frame, white, ink, gold, wood } = parts
  const {
    name,
    h,
    spec: { width: w, depth: d, accent },
  } = room
  const W = w / 2,
    B = -d + 0.14
  const { put, box } = frame()
  const polar = (x, z, a, r) => [x + r * Math.sin(a), z + r * Math.cos(a)]
  function chair(x, z, a, tone, high = false, back = true) {
    const g = frame(x, z, a),
      y = high ? 0.753 : 0.468
    g.foot(0.464, 0.467)
    for (const s of sides) {
      for (const t of sides)
        g.box(s * 0.18, y / 2, t * 0.175, 0.033, y, 0.032, high ? tone : espresso, s * 0.042)
      g.box(s * 0.181, y * 0.36, 0, 0.032, 0.036, 0.375, high ? tone : espresso)
      if (back) g.box(s * 0.177, y + 0.158, 0.196, 0.035, 0.373, 0.036, high ? tone : espresso)
    }
    if (high) g.put('metal', 0, 0.263, -0.182, 0.404, 0.032, 0.035, gold)
    g.box(0, y, 0, 0.451, 0.066, 0.452, high ? tone : espresso)
    g.put('tube', 0, y + 0.046, 0, 0.448, 0.062, 0.436, tone)
    if (back) {
      if (high || name === 'Kirin Restaurant') {
        for (let j = -1; j <= 1; j++) g.box(0.089 * j, y + 0.241, 0.211, 0.024, 0.341, 0.025, tone)
      } else g.box(0, y + 0.319, 0.21, 0.451, 0.186, 0.056, tone, 0, -0.103)
      g.box(0, y + 0.42, 0.22, 0.463, 0.027, 0.051, tone)
    }
  }
  function setting(g, u, z, y = 0.8, napkin = false) {
    g.put('tube', u, y + 0.014, z, 0.235, 0.026, 0.235, white)
    g.put('tube', u, y + 0.033, z, 0.181, 0.013, 0.181, ivory)
    g.put('tube', u + 0.148, y + 0.066, z - 0.12, 0.064, 0.132, 0.064, 0xacc4c2)
    for (const j of [-1, 1]) g.box(u + 0.149 + j * 0.012, y + 0.011, z + 0.017, 0.007, 0.012, 0.166, espresso)
    if (napkin) g.put('cone', u, y + 0.123, z, 0.116, 0.161, 0.087, red, 0.3)
  }
  function table(x, z, tone = oak, pad = espresso, round = false, chairs = 2, a = 0) {
    const g = frame(x, z, a)
    g.foot(0.896, 0.883)
    g.put('tube', 0, 0.38, 0, 0.099, 0.759, 0.099, black)
    g.put('tube', 0, 0.039, 0, 0.502, 0.057, 0.502, black)
    if (name === 'The Capital Grille' || name === 'Taormina') {
      g.put(round ? 'tube' : 'box', 0, 0.571, 0, 0.949, 0.412, 0.919, ivory)
      for (const side of sides) {
        g.put('glass', side * 0.279, 0.921, 0.154, 0.071, 0.142, 0.071, white)
        g.put('metal', side * 0.279, 0.839, 0.154, 0.009, 0.093, 0.009, gold)
        g.box(side * 0.268, 0.832, -0.147, 0.143, 0.034, 0.079, white, 0, 0, 0.39)
      }
    }
    g.put(round ? 'tube' : 'board', 0, 0.767, 0, 0.94, 0.066, 0.91, tone)
    if (name !== brunch) tableware(g, -0.04, 0, 0.801)
    for (let j = 0; j < chairs; j++) {
      const q = a + (j * pi * 2) / chairs
      chair(...polar(x, z, q, 0.708), q, pad)
      setting(g, 0.273 * Math.sin(q - a), 0.273 * Math.cos(q - a))
    }
  }
  function tableware(g, u, z, y) {
    g.put('tube', u, y + 0.069, z, 0.057, 0.138, 0.057, espresso)
    g.put('metal', u, y + 0.143, z, 0.061, 0.018, 0.061, 0xb9b6ad)
    g.box(u + 0.091, y + 0.067, z, 0.079, 0.134, 0.069, walnut)
    for (let j = 0; j < 3; j++)
      g.box(u + 0.067 + j * 0.021, y + 0.143, z, 0.018, 0.071, 0.041, j === 1 ? red : ivory, 0.117 * j)
  }
  function lamp(x, z, r = 0.25, y = 2.18, tone = ivory) {
    parts.bounce?.(x, y - r * 0.5, z, r * 2.6)
    box(x, (h + y) / 2, z, 0.015, h - y, 0.015, ink)
    put('tube', x, y, z, r * 2, r * 1.02, r * 2, tone)
    put('spot', x, y - r * 0.52, z, r * 1.91, 0.022, r * 1.91, 0xffdf9c)
    put('tube', x, y + r * 0.5, z, r * 2.02, 0.028, r * 2.02, walnut)
  }
  function fan(x, z, tone) {
    put('tube', x, h - 0.186, z, 0.088, 0.36, 0.088, black)
    put('tube', x, h - 0.354, z, 0.297, 0.138, 0.297, black)
    for (let i = 0; i < 5; i++) {
      const a = i * pi * 0.4,
        [u, v] = polar(x, z, a, 0.613)
      box(u, h - 0.375, v, 0.181, 0.037, 0.991, tone, 0.088, 0, a)
    }
  }
  function planter(x, z, base = 0) {
    const g = frame(x, z)
    if (!base) g.foot(0.49, 0.48)
    g.put('cone', 0, base + 0.235, 0, 0.526, 0.47, 0.526, 0x998169, pi)
    for (let j = 0; j < 10; j++) {
      const a = j * 2.4
      g.put(
        'oval',
        0.17 * Math.sin(a),
        base + 0.809 + 0.126 * Math.sin(j),
        0.17 * Math.cos(a),
        0.152,
        0.96,
        0.072,
        j % 2 ? 0x477632 : 0x244b29,
        0,
        0.54 + 0.26 * Math.sin(j),
        a,
      )
    }
  }
  function island(x, z, a, len, tone = wood, top = walnut, height = 1.04) {
    const g = frame(x, z, a)
    g.foot(len, 0.816)
    g.put('board', 0, height * 0.5, 0, len, height - 0.09, 0.739, tone)
    for (let i = 0.099; i < len; i += 0.198)
      g.put('board', i - len / 2, height * 0.489, 0.372, 0.012, height - 0.163, 0.024, tone)
    g.box(0, 0.074, 0, len + 0.018, 0.108, 0.762, ink)
    g.put('board', 0, height - 0.044, 0, len + 0.042, 0.088, 0.892, top)
    g.put('metal', 0, height - 0.067, 0.447, len, 0.013, 0.013, gold)
    g.put('light', 0, height - 0.103, 0.381, len - 0.05, 0.014, 0.02, 0xffc872)
    return g
  }
  function bar(x, z, a, len, pad, top = walnut, tone = espresso, high = true, back = true) {
    const y = high ? 1.04 : 0.824
    const g = island(x, z, a, len, tone, top, y)
    const n = Math.floor(len / 0.754)
    for (let j = 0; j < n; j++) {
      const t = ((j + 0.5) / n - 0.5) * len
      chair(
        x + t * Math.cos(a) + 0.764 * Math.sin(a),
        z - t * Math.sin(a) + 0.764 * Math.cos(a),
        a,
        pad,
        high,
        back,
      )
      setting(g, t, 0.239, y)
      if (j % 3 === 1 && name !== 'Kaiwa teppan & sushi') tableware(g, t, -0.09, y)
    }
    if (high) {
      g.put('metal', 0, 0.228, 0.511, len, 0.04, 0.039, gold)
      for (let i = 0.241; i < len; i += 1.051) g.box(i - len / 2, 0.228, 0.445, 0.033, 0.042, 0.172, gold)
    }
    return g
  }
  function bottles(x, z, a, len, levels = 3) {
    const g = frame(x, z, a)
    g.foot(len, 0.345)
    g.box(0, 1.188, -0.119, len, 2.376, 0.122, 0x261f20)
    const n = Math.floor(len / 0.175)
    for (let k = 0; k < levels; k++) {
      const y = 0.85 + k * 0.432
      g.put('board', 0, y, 0, len, 0.055, 0.357, espresso)
      g.put('light', 0, y + 0.037, 0.11, len, 0.019, 0.026, 0xffbc68)
      for (let i = 0; i < n; i++) {
        const u = len * ((i + 0.5) / n - 0.5),
          col = [0x384c34, 0x86552a, 0x5f191c, 0x6c7757, 0xb27c2c][(i * 3 + k + Math.floor(i / 4)) % 5]
        const height = 0.186 + 0.045 * Math.sin(i * 4 + k)
        g.box(u, y + 0.028 + height / 2, 0.028, 0.101, height, 0.098, col)
        g.box(u, y + 0.066 + height, 0.028, 0.048, 0.092, 0.048, col)
        g.box(u, y + 0.12, 0.081, 0.083, 0.066, 0.006, i % 3 ? ivory : red)
      }
    }
    g.put('glass', 0, 1.469, 0.156, len, 1.34, 0.012, white)
  }
  function slats(x, z, a, len, tone = oak) {
    const g = frame(x, z, a)
    g.foot(len, 0.078)
    const n = Math.ceil(len / 0.122)
    for (let i = 0; i < n; i++) g.put('board', len * ((i + 0.5) / n - 0.5), h / 2, 0, 0.059, h, 0.077, tone)
  }
  function booth(x, z, a, len, tone, count, pad = oak) {
    const g = frame(x, z, a)
    g.foot(len, 0.598)
    g.box(0, 0.219, 0, len, 0.432, 0.585, espresso)
    g.box(0, 0.465, 0, len, 0.127, 0.601, tone)
    const n = Math.floor(len / 0.279)
    for (let i = 0; i < n; i++)
      g.box(len * ((i + 0.5) / n - 0.5), 0.773, -0.245, len / n - 0.009, 0.59, 0.13, tone, 0, -0.085)
    for (let i = 0; i < count; i++) {
      const f = len * ((i + 0.5) / count - 0.5),
        u = x + Math.cos(a) * f,
        v = z - Math.sin(a) * f
      table(...polar(u, v, a, 0.712), ivory, pad, false, 1, a)
      setting(g, f, 0.493)
    }
  }
  function screen(x, y, z, len) {
    box(x, y, z, len, 0.691, 0.092, black)
    put('menu', x, y, z + 0.056, len - 0.064, 0.621, 0.025, white)
  }
  function soffit(x, z, len, depth, tone) {
    put('board', x, h - 0.147, z, len, 0.282, depth, tone)
    for (const s of sides)
      put('light', x, h - 0.297, z + s * (depth * 0.5 - 0.07), len - 0.118, 0.022, 0.034, 0xffdd94)
  }
  function kitchen(x, z, len) {
    const g = frame(x, z)
    g.foot(len, 0.512)
    g.put('metal', 0, 0.51, 0, len, 1, 0.468, 0x787372)
    g.put('metal', 0, 2.389, 0, len, 0.623, 0.621, 0x575553)
    g.put('light', 0, 2.069, 0.21, len - 0.098, 0.022, 0.063, 0xffead4)
    g.box(0, 1.53, -0.193, len, 1.061, 0.05, 0x353d40)
    for (let i = 0; i < Math.floor(len / 0.6); i++) {
      const u = -len / 2 + 0.322 + i * 0.591
      g.put('metal', u, 1.109, 0, 0.303, 0.22, 0.334, 0xb3b5b3)
      g.put('tube', u, 1.228, 0, 0.331, 0.033, 0.34, 0x565758)
      g.box(u, 0.531, 0.24, 0.53, 0.812, 0.036, 0x505457)
    }
  }
  function taps(x, z, a = 0) {
    const g = frame(x, z, a)
    g.put('metal', 0, 1.364, 0, 0.932, 0.073, 0.075, gold)
    for (const i of [-1, 1]) g.put('metal', i * 0.363, 1.199, 0, 0.069, 0.328, 0.075, gold)
    for (let j = -2; j <= 2; j++) {
      g.put('metal', j * 0.143, 1.33, 0.057, 0.036, 0.131, 0.047, gold)
      g.box(j * 0.143, 1.471, 0.057, 0.042, 0.19, 0.046, j % 2 ? black : red, 0, 0.12)
    }
  }
  function round(x, z, r, pad, tone, n) {
    const g = frame(x, z)
    g.foot(r * 1.8, r * 1.8)
    g.put('tube', 0, 0.381, 0, r * 0.54, 0.755, r * 0.54, espresso)
    if (name === 'The Capital Grille') g.put('tube', 0, 0.547, 0, r * 2, 0.42, r * 2, ivory)
    g.put('tube', 0, 0.754, 0, r * 2, 0.092, r * 2, tone)
    if (name === 'Kirin Restaurant') {
      g.put('metal', 0, 0.829, 0, 0.273, 0.047, 0.273, gold)
      g.put('tube', 0, 0.862, 0, 0.968, 0.026, 0.968, 0x90ada3)
      for (const side of sides) g.put('cone', side * 0.188, 0.945, 0, 0.185, 0.144, 0.185, white, pi)
    } else if (name !== 'Baikohken') tableware(g, -0.044, 0, 0.8)
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * pi) / n
      chair(...polar(x, z, a, r + 0.213), a, pad)
      const [u, v] = polar(0, 0, a, r - 0.21)
      setting(g, u, v)
    }
  }
  function beamGrid() {
    for (let x = -W + 0.38; x < W; x += 0.99) box(x, h - 0.075, -d / 2, 0.06, 0.149, d, oak)
    for (let z = -0.44; z > -d; z -= 0.99) box(0, h - 0.076, z, w, 0.15, 0.052, oak)
  }
  function lightbox(x, z, span, col = white) {
    const g = frame(x, z)
    g.put('frost', 0, 1.6, 0, span, 2.32, 0.044, col)
    g.put('glass', 0, 1.6, 0.039, span, 2.32, 0.017, white)
    for (let j = 0; j <= 4; j++) g.box(span * (j / 4 - 0.5), 1.59, 0.064, 0.039, 2.445, 0.052, espresso)
    g.box(0, 0.974, 0.068, span, 0.046, 0.05, espresso)
  }
  function host(x, z, len = 1.34) {
    island(x, z, 0, len, wood, ivory)
    parts.till(x, z, 1.042)
  }
  return {
    name,
    till: parts.till,
    bounce: parts.bounce ?? (() => {}),
    w,
    h,
    d,
    W,
    B,
    accent,
    frame,
    white,
    ink,
    gold,
    wood,
    box,
    put,
    chair,
    setting,
    table,
    lamp,
    fan,
    planter,
    island,
    bar,
    bottles,
    slats,
    booth,
    screen,
    soffit,
    kitchen,
    taps,
    round,
    beamGrid,
    lightbox,
    host,
  }
}

// Tables with integral cooking surfaces have seats on three sides only.
function teppan(f, x, z) {
  const { frame, box, put, h, chair, setting } = f
  const g = frame(x, z)
  g.foot(2.65, 1.92)
  g.box(0, 0.399, 0, 2.24, 0.75, 1.56, espresso)
  g.put('board', 0, 0.747, 0, 2.67, 0.105, 1.434, 0xba7641)
  g.put('board', 0, 0.747, 0.827, 2.19, 0.105, 0.221, 0xba7641)
  for (const s of sides) {
    g.put('board', s * 1.147, 0.747, 0.711, 0.308, 0.103, 0.335, 0xba7641, 0, 0, (s * pi) / 4)
    for (let i = -1; i <= 1; i++) {
      chair(x + s * 1.567, z + i * 0.624, s * right, red)
      setting(g, s * 1.081, i * 0.55, 0.8, true)
    }
    chair(x + s * 0.443, z + 1.164, 0, red)
    setting(g, s * 0.443, 0.708, 0.8, true)
  }
  g.put('metal', 0, 0.804, -0.161, 1.619, 0.029, 1.084, 0x69605e)
  g.box(0, 0.823, 0.369, 1.59, 0.008, 0.03, black)
  box(x, (h + 2.58) / 2, z, 1.31, h - 2.58, 0.86, black)
  for (let j = 0; j < 5; j++)
    box(x, 2.37 + j * 0.076, z, 2.62 - j * 0.241, 0.079, 1.887 - j * 0.191, j === 0 ? 0x331d18 : 0x904423)
  for (const s of sides) g.put('light', 0, 2.32, s * 0.687, 2.11, 0.02, 0.041, ivory)
}

const plans = {
  [chang]: changRoom,
  [ihop]: breakfast,
  [rivals]: lounge,
  [bario]: stixHall,
  [noodle]: stixHall,
  [butcher]: butcherRoom,
  [aloha]: alohaRoom,
  [han]: hanRoom,
  [gyu]: yakiniku,
  [wave]: waveRoom,
  [hale]: studio,
  [meet]: ohiaRoom,
  [kahuna]: ohiaRoom,
  [mosa]: icePlan,
  [desi]: plazaPlan,
  [leo]: plazaPlan,
  [italy]: trattoria,
  [harumi]: sushiRoom,
  [islandBurger]: islandDining,
  [topped]: lanePlan,
  [cuckoo]: lanePlan,
  [hys]: hysRoom,
  [ululani]: iceRoom,
  [nalu]: cafe,
  [burger]: hallPlan,
  [pina]: hallPlan,
  ...westPlans,
  ...walkPlans,
  Target: targetRoom,
  Starbucks: targetRoom,
  [grind]: grindRoom,
  [brunch]: brunchRoom,
  [ocean]: oceanRoom,
  [sam]: royalCourt,
  [skewer]: royalCourt,
  [sunGrill]: sunCourt,
  ...lunchPlans,
  [beachGrill]: grillInterior,
  ...strandPlans,
  ...kuhioPlans,
  ...coffeePlans,
  ...courtyardPlans,
  ...junctionPlans,
  ...treatPlans,
  ...centralPlans,
  ...cookiePlans,
  'Kai Fresh': kaiFresh,
  'Tanaka of Tokyo': (f) => {
    for (const s of sides) {
      teppan(f, s * 2.13, -3.03)
      teppan(f, s * 2.13, -7.01)
      f.slats(s * 3.184, f.B, 0, 2.1, espresso)
      f.box(s * 1.74, 1.49, f.B, 0.139, 3, 0.139, black)
    }
    f.bottles(0, f.B + 0.078, 0, 3.27, 3)
    f.put('logo', 0, 2.525, f.B + 0.119, 2.51, 0.43, 0.053, ivory)
  },
  'Kirin Restaurant': ({ W, B, h, put, box, round, slats }) => {
    for (const s of sides) {
      for (const z of [-2.58, -5.88, -9.22]) round(s * 3.983, z, 0.982, espresso, 0x306159, 7)
      slats(s * (W - 0.093), -5.48, -s * right, 9.81, walnut)
      put('light', s * (W - 0.648), h - 0.164, -5.45, 0.264, 0.041, 9.81, 0x1762b0)
      for (const z of [-3.3, -7.604]) {
        put('tube', s * 2.464, h - 0.13, z, 1.929, 0.23, 1.929, espresso)
        for (let j = 0; j < 4; j++) {
          const r = 0.85 - j * 0.119
          put('spot', s * 2.464, h - 0.271 - j * 0.068, z, r * 2, 0.049, 2 * r, 0xffca83)
          put('metal', s * 2.464, h - 0.233 - j * 0.068, z, 2 * r + 0.061, 0.037, 2 * r + 0.061, 0xbc7b31)
        }
      }
    }
    round(0, -5.69, 1.062, espresso, 0x306159, 8)
    box(0, 1.57, B, 3.02, 3, 0.128, 0xb6853c)
    put('tube', 0, 1.62, B + 0.118, 1.707, 0.072, 1.707, 0xf4c668, 0, right)
    put('logo', 0, 1.601, B + 0.176, 1.56, 0.332, 0.072, ivory)
  },
  'Sushi Sho': ({ B, h, w, bar, kitchen, put, box, planter, slats }) => {
    // Mitred cedar counter, with the chef's side open to the pass.
    bar(1.424, -3.711, 0, 4.14, 0x9d836a, ivory, black, false)
    bar(-1.277, -4.338, -pi / 4, 1.768, 0x9d836a, ivory, black, false)
    bar(-1.907, -6.967, -right, 3.98, 0x9d836a, ivory, black, false)
    kitchen(1.441, B + 0.427, 4.896)
    slats(-3.998, -5.112, right, 8.486, espresso)
    planter(-1.617, -9.653)
    for (let j = 0; j < 36; j++) box(0, h - 0.113, -0.225 - j * 0.291, w, 0.204, 0.134, 0x34221c)
    for (let i = -1; i < 5; i++) put('board', 0.033 + i * 0.617, 0.848, -3.928, 0.449, 0.052, 0.231, oak)
  },
  'Kaiwa teppan & sushi': ({ bar, kitchen, B, box, put, soffit, bottles }) => {
    bar(-2.188, -4.434, right, 5.72, black, 0xa16139, black, false)
    put('metal', -2.288, 0.835, -4.434, 0.39, 0.028, 5.57, 0x71645c)
    kitchen(-2.405, B + 0.382, 3.015)
    bar(2.828, -5.628, -right, 4.011, ivory, black, black)
    islandGlow()
    function islandGlow() {
      box(2.828, 0.544, -3.595, 0.766, 0.835, 0.031, 0x6099dc)
      put('light', 2.443, 0.538, -5.628, 0.027, 0.869, 3.943, 0x7292f3)
      for (let i = 0; i < 13; i++)
        box(2.419, 0.519, -3.824 - i * 0.302, 0.029, 0.908, 0.026, black, 0, 0.307 * Math.cos(i * 1.51))
    }
    soffit(2.831, -5.696, 1.611, 4.439, black)
    bottles(2.47, B + 0.107, 0, 2.69)
  },
  Baikohken: ({ B, bar, kitchen, round, planter, beamGrid, table, box }) => {
    beamGrid()
    kitchen(0.627, B + 0.233, 6.04)
    bar(0.629, -5.463, 0, 5.238, oak, ivory, oak, false)
    for (const s of sides) box(0.629 + s * 2.728, 0.783, -5.45, 0.213, 1.566, 0.861, oak)
    round(-2.612, -2.254, 1.008, 0x933d2f, oak, 7)
    planter(-2.612, -2.254, 0.8)
    table(2.993, -2.074, ivory, 0x963e32)
  },
  'Camado Ramen Tavern': ({ W, bar, booth, box, put, B, kitchen, lamp, h }) => {
    bar(-W + 1.218, -4.291, right, 5.272, 0xbf6e57, ivory, walnut, false)
    booth(W - 0.624, -4.277, -right, 5.879, 0x2a3938, 3, black)
    for (const z of [-1.302, -3.285, -5.246, -7.195]) {
      box(W - 1.218, 0.628, z, 1.971, 1.246, 0.093, espresso)
      lamp(W - 1.271, z, 0.213, 2.084)
    }
    kitchen(-0.662, B + 0.296, 4.022)
    bar(-0.788, -7.714, 0, 2.351, walnut, walnut, espresso)
    for (let j = 0; j < 7; j++) {
      const x = -3.678 + j * 0.653
      box(x, h - 0.471, -5.546, 0.631, 0.921, 0.046, ivory)
      put('tube', x, h - 0.92, -5.546, 0.621, 0.042, 0.621, ivory, 0, right)
    }
  },
  Zigu: ({ bar, B, soffit, box, bottles, table, lamp, put, planter }) => {
    bar(-1.657, -3.987, 0, 5.054, black, 0xa16139, 0x695447)
    bar(1.248, -6.348, right, 3.889, black, 0xa16139, 0x695447)
    bottles(-1.36, B + 0.237, 0, 5.06)
    bottles(-3.948, -6.723, right, 3.151)
    soffit(-1.397, -5.689, 5.994, 3.779, walnut)
    for (let j = 0; j < 23; j++) {
      const x = -4.129 + j * 0.247
      box(x, 2.602, -3.807, 0.032, 0.519, 0.033, black)
      if (j % 2 === 0) put('cone', x, 2.269, -3.894, 0.111, 0.164, 0.117, ivory, pi)
    }
    for (const z of [-2.339, -5.482, -8.549]) {
      table(4.079, z, walnut, black)
      lamp(4.079, z, 0.244, 2.116)
    }
    planter(4.924, -0.91)
  },
  'natuRe waikiki': ({ bar, B, bottles, table, planter, box, put, lamp }) => {
    bar(-1.644, -4.41, right, 5.711, black, walnut, espresso, false)
    bottles(-1.055, B + 0.178, 0, 4.916)
    for (const z of [-2.022, -4.94, -7.636]) {
      table(2.437, z, ivory, black)
      box(2.437, 0.669, z, 0.951, 0.234, 0.937, ivory)
      planter(3.419, z)
      lamp(2.437, z, 0.192, 2.137)
    }
    for (let i = 0; i < 6; i++) put('tube', -1.736, 0.941, -2.221 - i * 0.886, 0.127, 0.253, 0.127, 0x496744)
  },
  'Izakaya 855-ALOHA': ({ B, table, lamp, box, frame, chair, bottles, setting, put }) => {
    for (const s of sides) {
      bottles(s * 2.682, B + 0.206, 0, 2.42, 4)
      for (const z of [-2.358, -5.594]) table(s * 3.051, z, oak, 0xbab098)
    }
    const g = frame(0, -4.831)
    g.foot(1.081, 4.886)
    g.put('board', 0, 0.758, 0, 1.081, 0.083, 4.886, oak)
    for (let j = 0; j < 5; j++) {
      const z = -2.94 - j * 0.924
      box(0, 0.382, z, 0.16, 0.764, 0.318, espresso)
      for (const s of sides) {
        chair(s * 0.803, z, s * right, 0xb8a893)
        setting(g, s * 0.302, z + 4.831)
      }
      for (let k = -1; k <= 1; k++)
        lamp(k * 0.812, z, 0.307 + 0.063 * Math.cos(k + j), 2.62 + 0.106 * Math.sin(j * 4 + k))
    }
    put('board', 0, 1.68, B, 2.728, 1.291, 0.068, oak)
    put('logo', 0, 1.724, B + 0.064, 2.616, 0.614, 0.078, ivory)
  },
  Umi: ({ round, B, box, put, frame, lamp, slats, W, d }) => {
    slats(0, B, 0, 7.993, walnut)
    for (const s of sides) {
      for (const z of [-2.268, -5.731, -9.388]) round(s * 2.509, z, 0.657, teal, ivory, 4)
      lamp(s * 1.057, -5.872, 0.282, 2.299, espresso)
      box(s * (W - 0.154), 1.368, -d / 2, 0.118, 2.738, d - 0.172, 0xa27553)
    }
    frame(0, -6.37).foot(1.64, 1.64)
    put('tube', 0, 1.555, -6.37, 0.902, 3.11, 0.902, 0xb3a59d)
    put('tube', 0, 0.414, -6.37, 1.713, 0.804, 1.713, 0x92715a)
    put('tube', 0, 0.835, -6.37, 1.836, 0.075, 1.836, ivory)
  },
  SHOR: hyattDeck,
  SWIM: hyattDeck,
  'Kuhio Beach Grill': ({ B, fan, table, box, h, lightbox }) => {
    for (const s of sides) {
      lightbox(s * 2.669, B, 2.767, 0xaaccdc)
      for (const z of [-2.216, -5.361, -8.223]) table(s * 2.632, z, oak, 0xb69a69, false, 4)
      for (let j = 0; j < 27; j++) box(s * 2.339, h - 0.121, -1.124 - j * 0.138, 3.428, 0.151, 0.069, 0xa16139)
    }
    fan(0, -5.396, black)
    fan(0, -8.366, black)
    box(0, 1.553, B, 2.339, 3.089, 0.111, 0xbdac9a)
  },
  'Kamakura Surf + Dine': ({ booth, fan, soffit, bar, B, kitchen, slats, box }) => {
    for (const s of sides) {
      booth(1.627 + s * 0.301, -5.254, s * right, 6.983, 0xc1d2cf, 4, oak)
      for (let i = 0; i < 10; i++)
        box(1.627 + s * 0.143, 0.843, -2.197 - i * 0.673, 0.222, 0.368, 0.464, i % 3 ? teal : ivory, 0, 0.102)
    }
    bar(-3.456, -4.662, right, 5.04, oak, ivory, teal, false)
    kitchen(-2.142, B + 0.374, 4.253)
    slats(1.514, B, 0, 5.372, ivory)
    fan(1.627, -3.582, ivory)
    fan(1.627, -7.813, ivory)
    soffit(-3.328, -4.747, 1.312, 6.107, ivory)
  },
  'Tim Ho Wan': ({ W, box, table, host, B, slats }) => {
    for (const s of sides) {
      for (const z of [-2.809, -5.712, -8.722]) table(s * 2.311, z, oak, walnut, true, 4)
      box(s * 2.762, 0.641, -1.016, 0.19, 1.282, 0.179, oak)
    }
    for (let j = -15; j <= 15; j++) {
      const a = (j * pi) / 30
      box(
        2.763 * Math.sin(a),
        1.221 + 1.754 * Math.cos(a),
        -1.016,
        0.316,
        0.155,
        0.201,
        oak,
        -Math.atan2(1.754 * Math.sin(a), 2.763 * Math.cos(a)),
      )
    }
    host(1.392, -1.673, 1.111)
    slats(0, B, 0, 2 * W - 0.218, oak)
  },
  'Piko Kitchen + Bar': ({ W, B, h, bar, box, bottles, soffit, table, put }) => {
    bar(-1.731, -3.828, 0, 4.889, oak, ivory, 0xa16139)
    bar(1.082, -6.369, right, 4.268, oak, ivory, 0xa16139)
    bottles(-1.64, B + 0.233, 0, 4.817)
    for (let j = 0; j < 117; j++) {
      const z = -0.792 - j * 0.087,
        ext = 0.198 + 0.123 * Math.sin(j * 0.112)
      box(W - ext * 0.5, h - 1.05, z, ext, 2.1, 0.071, 0xa16139)
      box(W - 0.23 + ext * 0.37, 0.881, z, 0.119, 1.459, 0.073, walnut)
    }
    for (const z of [-2.225, -5.387, -8.799]) table(W - 1.181, z, oak, oak, true)
    soffit(-1.635, -5.296, 6.579, 4.117, 0xa16139)
    for (let i = 0; i < 8; i++) put('spot', -3.961 + i * 0.701, h - 0.303, -3.54, 0.11, 0.029, 0.111, ivory)
  },
  Basalt: ({ bar, W, box, bottles, soffit, table, screen, h }) => {
    bar(1.308, -5.408, -right, 7.355, black, 0x99968c, 0xb09777)
    bottles(W - 0.344, -5.522, -right, 7.481)
    soffit(2.396, -5.382, 3.908, 8.186, 0x985126)
    for (const z of [-3.267, -7.293]) {
      box(2.37, h / 2, z, 0.506, h, 0.528, 0x777578)
      screen(2.382, 2.172, z + 0.313, 1.893)
    }
    for (const z of [-1.814, -5.079, -8.583]) table(-2.672, z, ivory, black, false, 4)
  },
  'MAUI BREWING CO.': ({ bar, taps, put, h, bottles, B, table, fan }) => {
    bar(1.653, -5.829, -right, 8.126, 0xd62c1f, 0x84817a, 0x4a382b)
    for (const z of [-3.078, -6.094, -9.002]) {
      taps(1.63, z, -right)
      put('tube', 1.879, 2.161, z, 0.16, 1.738, 0.16, red)
      put('metal', 1.879, 1.384, z, 0.203, 0.127, 0.203, 0xaaa39a)
      put('tube', 2.966, h - 0.156, z, 0.175, 2.237, 0.175, red, right)
      table(-2.177, z, oak, red, false, 4)
    }
    put('tube', 1.879, h - 0.156, -6.032, 0.191, 6.078, 0.191, red, 0, right)
    bottles(1.581, B + 0.173, 0, 4.69)
    fan(-1.611, -4.523, black)
  },
  'In Between': ({ bar, W, B, bottles, lamp, box, h, screen, taps }) => {
    bar(1.04, -4.353, -right, 6.137, black, 0xa16139, black)
    bar(-W + 0.713, -4.596, right, 5.57, red, black, espresso, true, false)
    bottles(W - 0.433, -4.335, -right, 6.078)
    screen(0, 2.118, B + 0.126, 2.433)
    taps(1.11, -3.373, -right)
    for (let j = 0; j < 4; j++) {
      const z = -1.414 - j * 1.827
      lamp(0.69, z, 0.364, 2.412, red)
      box(0, h - 0.091, z, 2 * W, 0.166, 0.112, black)
    }
  },
  'Honolulu Tavern': ({ bar, put, B, bottles, taps, table, box }) => {
    bar(0, -4.081, 0, 7.439, walnut, 0xa16139, espresso)
    bottles(0, B + 0.193, 0, 7.2, 4)
    taps(-1.851, -4.155)
    put('oval', 0, 2.283, -4.144, 4.352, 0.924, 0.113, oak)
    put('logo', 0, 2.269, -4.074, 3.553, 0.49, 0.052, ivory)
    for (const s of sides) {
      box(s * 1.311, 2.805, -4.154, 0.024, 0.591, 0.021, black)
      table(s * 3.319, -1.607, walnut, espresso, true)
    }
  },
  "Kelley O'Neil's": ({ bar, taps, bottles, table, B, box, h, put }) => {
    bar(0.433, -3.158, 0, 4.842, espresso, walnut, black)
    bar(-2.348, -5.994, -right, 4.799, espresso, walnut, black)
    taps(0.18, -3.194)
    taps(-2.303, -5.356, -right)
    bottles(-0.174, B + 0.217, 0, 5.422)
    box(-0.718, h / 2, -3.263, 0.229, h, 0.248, walnut)
    put('metal', -0.718, 1.384, -3.263, 0.265, 0.143, 0.279, 0xd4ad6e)
    table(2.921, -6.428, walnut, black, true)
  },
  'Green Lady Cocktail Room': ({ W, B, h, box, put, booth, lamp, table, planter, frame }) => {
    for (let i = 0; i < 54; i++) {
      const z = -0.416 - i * 0.119
      box(
        -W + 0.148 + 0.046 * Math.sin(i * 1.762),
        h / 2,
        z,
        0.246,
        h,
        0.126,
        0x254431,
        0,
        0,
        0.218 * Math.cos(i * 1.762),
      )
    }
    booth(W - 0.476, -3.702, -right, 4.755, 0x763024, 2, 0x602420)
    booth(1.402, B + 0.479, 0, 4.4, 0x763024, 2, 0x602420)
    for (let i = 0; i < 9; i++) {
      const a = (i * pi) / 16,
        x = W - 1.61 + 1.133 * Math.cos(a),
        z = B + 1.613 - 1.133 * Math.sin(a)
      const g = frame(x, z, -right + a)
      g.foot(0.283, 0.5)
      g.box(0, 0.273, 0, 0.308, 0.526, 0.588, 0x763024)
      g.box(0, 0.734, -0.218, 0.304, 0.546, 0.113, 0x763024)
    }
    for (const z of [-2.291, -5.644]) {
      table(-W + 1.081, z, walnut, 0x672e21, true)
      lamp(-W + 0.99, z, 0.158, 1.478, 0xf9b95d)
    }
    put('light', W - 0.123, 1.116, -3.721, 0.055, 0.035, 4.91, 0xf7983e)
    put('light', 1.372, 1.116, B + 0.122, 4.466, 0.035, 0.055, 0xf7983e)
    planter(W - 0.549, -0.72)
  },
  Hideout: ({ booth, W, B, box, lamp, planter, table }) => {
    booth(W - 1.033, -5.875, -right, 8.447, 0x447363, 4, oak)
    for (let j = 0; j < 11; j++) planter(W - 0.329, -1.935 - j * 0.783)
    for (const z of [-2.632, -5.673, -8.883]) {
      lamp(W - 1.809, z, 0.441, 2.121, 0xa16139)
      table(-W + 1.348, z, 0xa16139, oak, true)
    }
    for (let j = 0; j < 38; j++)
      for (const s of sides) box(-W + 0.068, 1.526, -0.716 - j * 0.259, 0.048, 3.038, 0.027, oak, 0, 0.232 * s)
    booth(-1.251, B + 0.468, 0, 4.251, teal, 2, oak)
  },
  'Heavenly Island Lifestyle': ({ bar, W, B, booth, fan, kitchen, box }) => {
    booth(W - 0.558, -4.212, -right, 6.134, walnut, 4, 0xc56b3a)
    kitchen(-2.527, B + 0.378, 2.956)
    bar(-2.296, -3.824, right, 4.076, ivory, ivory, black, false)
    for (const z of [-2.672, -5.847]) fan(0.067, z, 0xa16139)
    for (let i = -2; i <= 2; i++) {
      const y = 1.667 + 0.304 * Math.sin(i * 6.734)
      box(0.9 + i * 0.623, y, B, 0.551, 0.463, 0.074, walnut)
      box(0.9 + i * 0.623, y, B + 0.04, 0.461, 0.398, 0.042, i % 2 ? teal : ivory)
    }
    for (let i = -5; i <= 5; i++)
      for (let j = 0; j < 10; j++)
        box(i * 0.723, 0.003, -0.512 - j * 0.768, 0.714, 0.006, 0.758, (i + j) % 3 ? 0x514b41 : 0x3c403b)
  },
  'Spada Bar & Restaurant': ({ W, B, bar, put, frame, table, bottles, lightbox }) => {
    bar(-W + 1.172, -4.766, right, 5.269, espresso, walnut, 0xa16139)
    bottles(-W + 0.356, -4.924, right, 5.17)
    for (const z of [-2.351, -5.083, -7.986]) table(W - 1.538, z, walnut, espresso, true, 4)
    lightbox(0.487, B, 5.148, 0xb6c9a9)
    frame(-1.111, -1.825).foot(0.68, 0.68)
    put('tube', -1.111, 0.478, -1.825, 0.673, 0.948, 0.673, 0xa16139)
    for (const y of [0.099, 0.421, 0.799, 0.942]) put('metal', -1.111, y, -1.825, 0.692, 0.038, 0.692, 0x79766a)
  },
  'Kai Poke': ({ W, bar, box, put, fan, frame }) => {
    bar(W - 0.803, -3.536, -right, 5.462, 0xa16139, 0x36b9c4, 0x574638, true, false)
    for (let i = 0; i < 6; i++)
      put('board', W - 0.097, 0.497 + i * 0.207, -3.594, 0.137, 0.195, 5.728, i % 2 ? oak : 0xa16139)
    put('oval', W - 0.139, 2.135, -4.615, 0.147, 0.536, 2.307, 0x4d9cac)
    for (let i = 0; i < 3; i++)
      box(
        W - 0.156,
        2.093 + Math.sin(i * 4) * 0.196,
        -1.224 - i * 0.679,
        0.092,
        0.504,
        0.564,
        i === 1 ? teal : 0x2c93bd,
      )
    islandPoke()
    function islandPoke() {
      const g = frame(-W + 1.276, -3.809, right)
      g.foot(4.827, 0.797)
      g.box(0, 0.531, 0, 4.827, 1.047, 0.797, ivory)
      g.put('glass', 0, 1.274, 0, 4.812, 0.42, 0.785, ivory)
      for (let j = 0; j < 13; j++)
        g.box(-2.163 + j * 0.36, 1.078, 0, 0.312, 0.077, 0.48, [0xbc6851, 0xa13c28, 0x749853][j % 3])
    }
    fan(0, -3.66, black)
  },
  'bb.q Chicken': ({ W, booth, host, box, put, B, kitchen, table }) => {
    booth(W - 0.421, -4.328, -right, 5.65, ivory, 3, oak)
    for (let j = 0; j < 43; j++) {
      const z = -1.516 - j * 0.131
      box(W - 0.109, 1.802, z, 0.161 + 0.038 * Math.sin(j), 1.69, 0.146, j % 3 ? 0x355834 : 0x2f4830)
    }
    put('logo', W - 0.223, 1.738, -4.015, 2.124, 0.393, 0.014, ivory, 0, 0, -right)
    host(-2.494, -2.096, 2.545)
    kitchen(-2.041, B + 0.497, 3.698)
    table(-2.421, -5.13, oak, 0xd1783c)
  },
  Shingen: ({ W, B, slats, box, put, booth, planter, screen }) => {
    slats(-W + 0.228, -4.053, right, 7.553, oak)
    slats(W - 0.201, -4.048, -right, 7.611, oak)
    for (const s of sides) booth(s * (W - 0.722), -4.299, -s * right, 5.739, walnut, 3, 0xa16139)
    for (let i = -14; i <= 14; i++) box(i * 0.294, 2.637, -0.93, 0.066, 0.756, 0.091, oak)
    put('light', 0, 2.237, -0.957, 8.556, 0.033, 0.043, 0xffb144)
    for (const s of sides) planter(s * 3.842, -0.728)
    screen(0.21, 1.65, B + 0.028, 2.399)
  },
  'Tempura Kiki': ({ slats, bar, kitchen, box, put, host }) => {
    bar(1.091, -4.288, 0, 5.84, 0xa16139, ivory, oak, false)
    kitchen(0.823, -6.813, 6.086)
    slats(-3.221, -1.375, 0, 1.958, oak)
    host(-2.221, -2.244, 1.521)
    for (let i = -4; i <= 4; i++) {
      box(0.808 + i * 0.753, 2.414, -1.593, 0.731, 0.601, 0.061, ivory)
      box(0.808 + i * 0.753, 2.722, -1.593, 0.021, 0.111, 0.029, black)
    }
    box(0.808, 2.789, -1.593, 6.932, 0.048, 0.039, walnut)
    put('logo', -3.121, 1.55, -1.314, 1.548, 0.898, 0.061, ivory)
  },
  'Ribs & Broth': ({ B, box, put, booth, table, frame }) => {
    booth(1.229, B + 0.53, 0, 5.253, 0x675744, 2, oak)
    for (const s of sides) for (const z of [-1.755, -4.463]) table(s * 2.435, z, 0xa16139, oak)
    const g = frame(-1.097, -5.714)
    g.foot(0.967, 0.711)
    for (let j = 0; j < 18; j++)
      g.box(0, 0.085 + j * 0.169, 0, 0.964, 0.157, 0.668, j % 2 ? 0x4c443c : 0x676054)
    for (let j = -3; j <= 3; j++)
      g.put('light', j * 0.08, 1.721 + j * j * 0.016, 0.348, 0.087, 0.029, 0.026, 0x4ceab7, -j * 0.212)
    for (const s of sides) g.put('light', 0.092 * s, 1.997, 0.344, 0.024, 0.174, 0.03, 0x6cc8f9, 0.36 * s)
  },
  "Nana's Green Tea": ({ B, host, frame, slats, screen, kitchen, put }) => {
    host(1.945, -3.571, 3.239)
    slats(1.973, -4.018, 0, 3.26, 0xa16139)
    screen(1.926, 2.21, -3.479, 3.212)
    kitchen(-0.639, B + 0.361, 4.659)
    const g = frame(-2.416, -2.817)
    g.foot(2.061, 0.763)
    g.put('board', 0, 0.478, 0, 2.058, 0.949, 0.761, oak)
    g.put('glass', 0, 1.129, 0, 2.052, 0.409, 0.728, ivory)
    for (let j = -3; j <= 3; j++)
      g.put('cone', 0.261 * j, 1.038, 0.085, 0.147, 0.186, 0.147, j % 2 ? 0x93b969 : ivory, pi)
    g.put('light', 0, 1.326, 0.343, 2.062, 0.022, 0.032, ivory)
  },
  'Acai Republic': ({ island, box, put, frame, screen, planter }) => {
    const g = island(-1.496, -3.066, 0, 5.122, oak, ivory)
    g.put('logo', 0, 0.55, 0.395, 2.718, 0.574, 0.036, ivory)
    screen(-1.54, 2.092, -5.428, 4.378)
    box(-1.541, 1.414, -5.574, 4.712, 2.824, 0.169, 0xa16139)
    put('oval', 2.617, 1.193, -2.179, 0.624, 2.531, 0.244, 0x502668, -0.197)
    frame(2.617, -2.179).foot(0.618, 0.338)
    box(1.502, 0.011, -3.583, 1.629, 0.019, 1.194, 0x499332)
    planter(3.991, -2.439)
    planter(1.26, -4.791)
    for (const s of sides) box(0, 2.873, -3.02 + s * 1.463, 7.997, 0.043, 0.056, black)
  },
  [greek]: yogurt,
  'Aloha Hot Dog & Banh Mi': ({ h, host, kitchen, put, box, screen }) => {
    host(0, -2.622, 5.473)
    kitchen(-0.744, -5.734, 5.118)
    screen(1.611, 1.739, -4.32, 1.933)
    for (const s of sides) {
      box(3.053 * s, 1.534, -2.628, 0.72, h, 0.498, red)
      put('oval', s * 2.989, 1.391, -2.317, 0.876, 2.574, 0.194, black)
      for (let j = 0; j < 11; j++)
        box(s * 2.989, 0.698 + j * 0.143, -2.212, 0.421 - 0.1 * Math.cos(j), 0.024, 0.009, ivory)
    }
    put('board', 0, 0.521, -2.217, 4.651, 0.742, 0.023, 0xe4ac53)
    put('logo', 0, 2.692, -2.488, 5.443, 0.6, 0.187, ivory)
    for (const s of sides) put('tube', s * 1.645, 2.302, -2.491, 0.252, 0.329, 0.252, red)
  },
  Hapas: ({ B, island, kitchen, put, box, frame }) => {
    island(0.047, -3.371, 0, 7.864, walnut, ivory)
    kitchen(-2.374, B + 0.441, 3.853)
    const g = frame(1.638, -3.365)
    g.put('glass', 0, 1.424, 0, 3.761, 0.837, 0.911, ivory)
    for (const y of [1.051, 1.41, 1.82]) {
      g.box(0, y, 0, 3.78, 0.047, 0.928, black)
      if (y < 1.77)
        for (let j = -7; j <= 7; j++) {
          g.put('tube', j * 0.229, y + 0.152, 0.207, 0.121, 0.247, 0.118, j % 3 ? 0x195a3b : 0x8a281f)
          g.put('tube', j * 0.229, y + 0.307, 0.207, 0.066, 0.083, 0.063, 0xd4ad6e)
        }
    }
    for (const s of sides) {
      put('oval', s * 2.124, 2.369, -4.111, 3.981, 0.912, 0.131, s > 0 ? teal : red)
      put('menu', s * 2.124, 2.369, -4.022, 3.211, 0.511, 0.053, ivory)
    }
  },
}
export function furnishDining(room, parts) {
  const build = plans[room.name]
  if (typeof build !== 'function' || !Object.hasOwn(plans, room.name)) return false
  const f = furniture(room, landing(room, parts))
  build(f)
  if (build !== butcherRoom && build !== alohaRoom && build !== stixHall && build !== hanRoom && build !== lounge && build !== breakfast && build !== yakiniku && !Object.hasOwn(kuhioBarViews, room.name) && build !== icePlan && build !== plazaPlan && build !== royalCourt && build !== islandDining && build !== lanePlan && build !== hysRoom && build !== iceRoom && build !== hallPlan && room.name !== nalu && !Object.hasOwn(westPlans, room.name) && room.name !== chang && !Object.hasOwn(walkPlans, room.name) && room.name !== "Target" && room.name !== "Starbucks" && room.name !== brunch && room.name !== grind && room.name !== greek && room.name !== ocean && room.name !== sunGrill && !room.spec.deck && room.name !== beachGrill && !Object.hasOwn(lunchPlans, room.name)) trim(f)
  return true
}

// Details that stay above the circulation plane.
function trim(f) {
  const { B, W, name, box, put, frame, w, h, d, planter } = f
  const arch = (x, z, r, a, tone) => {
    for (let j = 0; j < 17; j++) {
      const q = pi * (j / 16 - 0.5)
      box(
        x + r * Math.sin(q),
        a + r * 0.59 * Math.cos(q),
        z,
        r * 0.202,
        0.169,
        0.133,
        tone,
        -Math.atan2(0.59 * Math.sin(q), Math.cos(q)),
      )
    }
  }
  const wallArt = (s, z, len, col) => {
    const g = frame(s * (W - 0.071), z, -s * right)
    g.box(0, 1.78, 0, len, 0.945, 0.06, espresso)
    g.box(0, 1.78, 0.031, len - 0.072, 0.868, 0.026, ivory)
    g.box(0, 1.78, 0.05, len - 0.158, 0.787, 0.019, col)
    for (let j = -3; j <= 3; j++)
      g.put(
        'oval',
        (j * (len - 0.33)) / 8,
        1.664 + 0.136 * Math.sin(j),
        0.071,
        0.068,
        0.335,
        0.024,
        oak,
        -0.412 + j * 0.094,
      )
  }
  if (name === 'Tanaka of Tokyo') {
    // The exhaust boxes are connected to the ceiling by a beam grid.
    for (const x of [-2.13, 2.13]) {
      box(x, h - 0.099, -5.194, 0.263, 0.197, 10.364, black)
      for (const z of [-3.03, -7.01]) {
        f.bounce(x, 2.301, z, 1.517)
        for (let j = -5; j <= 5; j++) box(x + j * 0.135, 2.314, z, 0.073, 0.026, 0.781, black)
      }
    }
    for (const z of [-1.309, -5.062, -8.831]) box(0, h - 0.103, z, w, 0.203, 0.281, black)
  }
  if (name === 'Kirin Restaurant') {
    for (const s of sides)
      for (let i = 0; i < 4; i++) {
        box(s * (2.27 + i * 0.838), 1.52, B, 0.14, 3.04, 0.183, walnut)
        put('metal', s * (2.27 + i * 0.838), 1.52, B + 0.103, 0.028, 2.882, 0.01, 0xe4b163)
      }
  }
  if (name === 'Piko Kitchen + Bar' || name === 'Zigu') {
    const x = -1.562
    for (let i = 0; i < 17; i++) {
      const u = x + (i - 8) * 0.233
      put('tube', u, 1.182, -4.206, 0.084, 0.281, 0.082, i % 3 ? 0x21432b : walnut)
      put('tube', u, 1.343, -4.206, 0.038, 0.103, 0.037, black)
      box(u, 1.19, -4.159, 0.071, 0.091, 0.009, ivory)
    }
    if (name === 'Piko Kitchen + Bar') {
      for (let j = 0; j < 59; j++) {
        const t = j * 0.166 - W + 0.14
        put(
          'board',
          t,
          2.016 + 0.166 * Math.sin(j * 0.178),
          B,
          0.14,
          1.664,
          0.175 + 0.135 * Math.sin(j * 0.213),
          0xaf6842,
        )
      }
      put('light', 0, 1.035, B + 0.193, w - 0.42, 0.028, 0.03, 0xffbc5d)
    }
  }
  if (name === 'Kamakura Surf + Dine' || name === 'Hideout' || name === 'Umi' || name === 'natuRe waikiki') {
    const s = name === 'Umi' || name === 'natuRe waikiki' ? -1 : 1
    for (let z = -1.354; z > -d + 1; z -= 2.286) {
      const g = frame(s * (W - 0.055), z, -s * right)
      g.put('frost', 0, 1.63, 0, 2.244, 2.239, 0.026, 0x96bdbf)
      g.put('glass', 0, 1.63, 0.038, 2.236, 2.239, 0.015, ivory)
      for (const t of sides) g.box(t * 1.119, 1.622, 0.058, 0.049, 2.302, 0.061, black)
      g.box(0, 1.021, 0.066, 2.272, 0.048, 0.066, black)
      g.put('board', 0, 0.491, 0.088, 2.285, 0.046, 0.157, oak)
    }
  }
  if (
    name === 'In Between' ||
    name === 'MAUI BREWING CO.' ||
    name === 'Basalt' ||
    name === "Kelley O'Neil's" ||
    name === 'Honolulu Tavern'
  ) {
    const s = name === 'In Between' || name === "Kelley O'Neil's" ? 1 : -1
    for (let z = -1.7; z > -d + 1; z -= 2.14) {
      const g = frame(s * (W - 0.108), z, -s * right)
      g.box(0, 2.026, 0, 1.789, 1.049, 0.109, black)
      g.box(0, 2.029, 0.064, 1.709, 0.958, 0.04, 0x213944)
      g.put('light', 0, 1.679, 0.092, 1.689, 0.044, 0.014, name === 'In Between' ? 0xab345a : 0x2577a3)
      g.put('logo', 0, 2.066, 0.087, 1.224, 0.26, 0.028, ivory)
    }
  }
  if (name === 'Green Lady Cocktail Room') {
    f.bounce(W - 1.003, 1.599, -3.723, 1.18)
    f.bounce(1.523, 1.602, B + 1.078, 1.18)
    for (let i = 0; i < 32; i++) {
      const x = 0.071 + i * 0.124
      put(
        'oval',
        x,
        1.482 + 0.25 * Math.sin(i * 0.909),
        B + 0.024,
        0.097,
        0.663 + 0.262 * Math.sin(i),
        0.038,
        0x885932,
        0.45 * Math.sin(i * 0.547),
      )
    }
    for (let i = 0; i < 39; i++) {
      const z = -1.28 - i * 0.126
      put(
        'oval',
        W - 0.061,
        1.537 + 0.183 * Math.sin(i * 1.772),
        z,
        0.051,
        0.846 + 0.171 * Math.sin(i),
        0.12,
        0x805125,
        0,
        0.55 * Math.cos(i * 0.318),
      )
    }
    put('tube', 2.527, 0.013, -4.366, 3.994, 0.021, 4.377, 0x613326)
  }
  if (name === 'Tim Ho Wan') {
    arch(0, -7.387, 2.81, 1.111, walnut)
    for (const s of sides) {
      box(s * 2.807, 0.558, -7.387, 0.158, 1.118, 0.201, walnut)
      put('glass', s * 1.924, 1.158, -0.987, 1.324, 2.311, 0.013, ivory)
      box(s * 1.269, 1.164, -0.973, 0.031, 2.328, 0.038, black)
      frame(s * 1.924, -0.987).foot(1.324, 0.044)
    }
  }
  if (name === 'Shingen' || name === 'Tempura Kiki') {
    box(0, 2.218, -1.658, 7.6, 0.091, 0.093, espresso)
    for (const side of sides) box(side * 3.628, 2.669, -1.658, 0.053, 0.896, 0.053, black)
    for (let i = -5; i <= 5; i++) {
      put('spot', i * 0.634, 2.112, -1.66, 0.076, 0.047, 0.073, 0xffb557)
      box(i * 0.634, 2.427, -1.546, 0.286, 0.025, 0.015, walnut)
    }
    if (name === 'Shingen')
      for (const s of sides) {
        put('board', s * 3.67, 1.449, -1.527, 0.782, 0.989, 0.067, oak)
        put('logo', s * 3.67, 1.487, -1.483, 0.743, 0.234, 0.017, ivory)
      }
  }
  if (name === 'Sushi Sho' || name === 'Kaiwa teppan & sushi') {
    if (name === 'Sushi Sho') {
      put('board', 1.971, 1.927, B + 0.31, 3.819, 0.749, 0.219, 0xe4b86a)
      put('light', 1.986, 1.532, B + 0.318, 3.751, 0.041, 0.201, 0xffcd87)
      for (const z of [-2.343, -4.218, -6.135]) wallArt(1, z, 1.085, 0x37443f)
    } else {
      for (let i = -5; i <= 5; i++)
        box(-2.488 + i * 0.269, 1.829, B + 0.123, 0.211, 1.132, 0.036, i % 2 ? 0xcc5c2f : ivory, 0.43)
      put('board', -2.319, h - 0.081, -4.447, 2.38, 0.119, 6.345, 0x813323)
    }
  }
  if (name === 'Camado Ramen Tavern' || name === 'Baikohken' || name === 'Ribs & Broth') {
    for (let i = 0; i < 3; i++) wallArt(1, -1.568 - i * 2.043, 1.37, i % 2 ? teal : walnut)
  }
  if (name === 'Izakaya 855-ALOHA') {
    for (const s of sides) {
      for (let i = 0; i < 3; i++)
        put('spot', s * (W - 0.075), 1.315 + i * 0.36, -3.919, 0.192, 0.093, 0.192, 0xffca76, right)
    }
  }
  if (name === 'Kamakura Surf + Dine') {
    for (let j = 0; j < 7; j++) {
      const x = -4.5 + j * 0.478
      put('metal', x, 2.348, -2.098, 0.249, 0.057, 0.253, 0xbeb7aa)
      box(x, 2.728, -2.098, 0.015, 0.76, 0.015, black)
    }
    for (let j = 0; j < 4; j++) planter(W - 0.533, -1.652 - j * 2.138)
  }
  if (name === 'Acai Republic') {
    f.till(-0.269, -3.065, 1.04)
    f.bottles(2.873, B + 0.319, 0, 2.812, 2)
    put('board', -1.159, 1.763, -5.261, 5.261, 0.173, 0.445, oak)
  }
  if (name === 'Baikohken') {
    const g = frame(-2.612, -2.254)
    g.put('tube', 0, 1.562, 0, 0.083, 1.428, 0.083, espresso)
    for (let i = 0; i < 47; i++) {
      const a = i * 2.4,
        r = 0.25 + 0.274 * (1 + Math.sin(i * 0.336))
      g.put(
        'oval',
        r * Math.sin(a),
        2.105 + 0.27 * Math.cos(i * 2.38),
        r * Math.cos(a),
        0.251,
        0.278,
        0.225,
        i % 3 ? 0xe2b9b6 : ivory,
      )
    }
  }
  if (name === 'Aloha Hot Dog & Banh Mi' || name === 'Hapas') {
    for (const side of sides)
      for (const x of [1.13, 2.874])
        box(x * side, 2.741, name === 'Hapas' ? -4.111 : -2.51, 0.023, 0.74, 0.023, black)
  }
  if (name === 'Acai Republic' || name === 'Kai Poke') {
    for (let i = 0; i < 3; i++) wallArt(-1, -1.711 - i * 1.867, 1.474, i % 2 ? teal : 0x387798)
    put('logo', 0, 2.332, B + 0.141, 2.145, 0.443, 0.029, ivory)
  }
}
