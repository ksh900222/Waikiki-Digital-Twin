import { royalCenter } from './royalCenter.js'
import { sheratonCourt } from './sheratonCourt.js'
import { hyattBay } from './hyattCorner.js'
import { loco, sliceWindow, maliaShop, maliaBay } from './royal358.js'
import { poke, hoku, art, lovely, koa, kaiwa, arcFront } from './beachArc.js'
import { mahina, alle, whalers, subway, replacedBay, streetFront } from './kaiolu.js'
import { outlet, pantry, siam, bac, outletFront, pantryFront, lewersCorner } from './lew408.js'
import { kioskFronts, cafeBlocked } from './arcadeShops.js'
import { nail, sole, ice, macFront, kuhioFront } from './kuhio2229.js'
import { cooperFront, cafeFront, shuttered, cooperBay, nature, tapas, zigu } from './cooper.js'
import { marineFront, marineBay, terraceBlocked } from './marineSurf.js'
import { rampFront, centerFront, centerSide, wind } from './lauulaDrive.js'
import { passageFront } from './seaside325.js'
import { bario, noodle, stixFront } from './stix.js'
import { han, hanFront } from './han.js'
import { ihop, rivals, breakfastFront, loungeFront } from './malia.js'
import { gyu, lewers307 } from './gyu.js'
import { wave, kahuna, meet, hale, waveFront, haleFront, hotelFront } from './kuhioBars.js'
import { mosa, mosaFront } from './lauulaIce.js'
import { desi, leo, plazaFront } from './seasideFood.js'
import { gableBay, italy, harumi, gable, izakaya } from './royalDining.js'
import { noa, collective, avenueFront, avenueBay } from './royal345.js'
import { sam, skewer, royalFront } from './royal353.js'
import { honolua, courtPortal } from './banyanCourt.js'
import { beachPortal } from './beachcomber.js'
import { earlFront, earls } from './earls.js'
import { saratogaFront, saratogaViews } from './saratoga.js'
import { walkFront as walk280Front, walkViews } from './walk280.js'
import { northFront, northViews } from './beachWalkNorth.js'
import { islandBurger, islandFront } from './bigIsland.js'
import { seasideFront, seasideViews } from './seaside333.js'
import { cuckoo, laneFront } from './royalLane.js'
import { hys, hysFront } from './hys.js'
import { ululani, iceFront } from './ululani.js'
import { burger, hallFront } from './foodHall.js'
import { courtSites, courtFront } from './lewersCourt.js'
import { regencyBay, westFront, westPlans } from './beachWest.js'
import { tees, abc, chang, promenade, changFront } from './plazaWest.js'
import { bagPlans, bagFront } from './kalakauaBags.js'
import { lewersPlans, lewersFront } from './lewers.js'
import { walkPlans, walkFront } from './beachWalkDining.js'
import { targetFront } from './targetCafe.js'
import { brunch, grind, brunchFront, grindFront } from './kuhioBreakfast.js'
import { uplift, nene, corner209, cafe209 } from './kaiulani209.js'
import { greek, wash, paradiseFront, garage } from './paradise.js'
import { suzies, suziesFront } from './kaiulani151.js'
import { ocean, oceanFront } from './blueOcean.js'
import { sunGrill, sunFront } from './sunGrill.js'
import { lunchSites, plateFront } from './plateLunch.js'
import { coffeeFront, beachCoffee, royalCoffee, lobbyCoffee, courtFrame } from './coffeeFront.js'
import { beachGrill, kuhioBeachShop } from './kuhioGrill.js'
import { streetscape, borders } from './kalakaua.js'
import { veranda } from './veranda.js'
import { fittings } from './lanai.js'
import { royalCourt } from './royalCourt.js'
import { oceanfront } from './oceanfront.js'
import { district } from './district.js'
import { resort } from './resort.js'
import { interior, storefront } from './shops.js'
import { landmarks as base } from '../landmarks.js'
import { local } from '../avenue.js'
import { parasol, pad, pillow } from './models.js'
import { deckLights, palms, sconces } from './courtyard.js'
import { major, minor, centre, bearing, ropeX, ropeHalf } from './pool.js'
import { retail } from './retail.js'
import * as T from '../three.module.min.js'
const { PI, sin, cos } = Math
const cream = 0xfff6e5,
  wood = 0x935734,
  bronze = 0x503425,
  steel = 0xcdced0
const disc = new T.CylinderGeometry(0.5, 0.5, 1, 28)
const rail = new T.CylinderGeometry(0.5, 0.5, 1, 12)
rail.material = new T.MeshStandardMaterial({ roughness: 0.18, metalness: 0.32 })

function lounger(f, n) {
  const tilt = 0.31 + 0.44 * (0.5 + 0.5 * cos(n * 45))
  const c = cos(tilt),
    s = sin(tilt)
  const canvas = n % 4 === 1 ? 0xe2cfad : 0xf8ebd4
  f.solid(pad, 0, 2.705, 0.335, 0.72, 0.102, 1.39, canvas)
  f.solid(pad, 0, 2.693 + 0.386 * s, -0.352 - 0.386 * c, 0.72, 0.104, 0.783, canvas, tilt)
  for (const j of [-1, 1]) {
    const x = j * 0.364
    f.box(x, 2.675, 0.32, 0.037, 0.057, 1.49, cream)
    f.box(x, 2.67 + 0.405 * s, -0.35 - 0.405 * c, 0.04, 0.066, 0.834, cream, tilt)
    for (const k of [-1, 1]) f.box(x, 2.504, 0.18 + 0.64 * k, 0.045, 0.38, 0.058, cream, 0.23 * k)
    f.box(0, 2.45, 0.18 + 0.64 * j, 0.72, 0.028, 0.046, cream)
    f.solid('ball', x, 2.417, -0.55, 0.056, 0.178, 0.178, 0x746958)
  }
  if (n % 3 !== 0) {
    f.solid(pillow, 0, 2.78 + 0.622 * s, -0.349 - 0.622 * c, 0.565, 0.137, 0.22, 0xfffcf3, tilt)
    for (const j of [-1, 1])
      f.box(0.221 * j, 2.848 + 0.622 * s, -0.349 - 0.622 * c, 0.029, 0.014, 0.191, 0x4f999e, tilt)
  }
  if (n % 5 === 3) {
    f.solid(pad, 0.04, 2.788, 0.33, 0.52, 0.061, 0.48, 0xfaf7e8)
    for (let i = 0; i < 3; i++) f.box(0.04, 2.823, 0.42 + 0.04 * i, 0.46, 0.004, 0.017, 0x41898d)
  }
  f.block(0, 0.53, 0.55)
  f.block(0, -0.33, 0.53)
}
function shade(f) {
  f.solid(parasol, 0, 5.25, 0, 1, 1, 1, cream, 0, 0, 0, 130)
  f.pole(0, 3.78, 0, 0.066, 2.94, 0xc3a376)
  f.solid(disc, 0, 2.376, 0, 0.61, 0.11, 0.61, 0x958b79)
  f.solid('ball', 0, 5.27, 0, 0.114, 0.15, 0.114, wood)
  for (let k = 0; k < 8; k++) {
    const a = (k * PI) / 4,
      r = k % 2 ? 2.205 : 1.56
    const p = (t) => [cos(a) * t * r, 5.228 - 0.6 * t ** 0.78, sin(a) * t * r]
    f.beam([0, 4.37, 0], p(0.49), 0.018, wood)
    for (let i = 0; i < 3; i++) f.beam(p(i / 3), p((i + 1) / 3), 0.018, wood)
  }
  f.block(0, 0, 0.34)
}
function furniture(f) {
  let n = 0
  const pair = (x, z, a, covered = true) => {
    const g = f.sub(x, z, a)
    if (covered === 'cabana') cabana(g)
    else if (covered) shade(g.sub(0, -0.82))
    for (const side of [-1, 1]) lounger(g.sub(0.58 * side, 0, cos(n * 19) * 0.034), ++n)
    g.solid(disc, 0, 2.778, 0.565, 0.436, 0.048, 0.436, 0xc37539)
    g.pole(0, 2.55, 0.565, 0.055, 0.45, bronze)
    g.solid(disc, 0, 2.343, 0.565, 0.282, 0.04, 0.282, wood)
    if (n % 6 === 2) {
      g.pole(0.12, 2.9, 0.56, 0.086, 0.2, 0xe99932)
      g.pole(0.12, 3.032, 0.56, 0.011, 0.109, cream)
    }
  }
  for (let i = 0; i < 5; i++) pair(79.73 + 3.405 * i, -59.38, 0, i !== 4)
  for (const [x, z, a] of [
    [98.9, -59.53, -0.48],
    [100.96, -56.81, -1.12],
    [101.68, -53.47, -1.5],
    [101.74, -50.1, -1.61],
  ])
    pair(x, z, a)
  pair(72.44, -58.11, 1.32)
  pair(72.69, -54.58, PI / 2, 'cabana')
  pair(72.69, -51.24, PI / 2, 'cabana')
  for (let i = 0; i < 5; i++) lounger(f.sub(73.1, -47.634 + 1.284 * i, PI / 2), ++n)
  pair(77.97, -40.07, PI - 0.145)
  pair(81.36, -40.15, PI - 0.05)
}
function rails(f) {
  // Separate the shallow steps at the west end from the main basin.
  const end = ropeHalf
  f.beam([ropeX, 2.302, -end], [ropeX, 2.302, end], 0.021, cream)
  for (let i = -21; i <= 21; i++)
    f.solid('ball', ropeX, 2.31, (i * end) / 22, 0.104, 0.11, 0.164, i % 2 ? 0xf3f4ef : 0x2065a3)
  for (const a of [-0.63, 2.97, -1.91]) {
    const g = f.sub(major * cos(a), minor * sin(a), Math.atan2(-cos(a) * minor, -sin(a) * major))
    for (const side of [-1, 1]) {
      const x = side * 0.31
      g.solid(disc, x, 2.35, -0.35, 0.148, 0.04, 0.148, steel)
      g.solid(rail, x, 2.631, -0.35, 0.053, 0.59, 0.053, steel)
      g.solid(rail, x, 2.59, 0.33, 0.053, 0.69, 0.053, steel)
      const pt = (t) => [x, 2.92 + 0.314 * sin(t), -0.01 + 0.34 * cos(t)]
      for (let k = 0; k < 14; k++) g.beam(pt((k * PI) / 14), pt(((k + 1) * PI) / 14), 0.052, steel, rail)
    }
    g.box(0, 2.334, 0.355, 0.66, 0.046, 0.139, steel)
  }
}
function plantBeds(f, map) {
  function bed(x, z, len, rot = 0, h = 0.46) {
    const g = f.sub(x, z, rot)
    g.solid('shell', 0, 2.316 + h / 2, 0, len, h, 0.86, 0xbb926f)
    g.box(0, 2.317 + h, 0, len + 0.056, 0.06, 0.907, 0xe0ccad)
    g.box(0, 2.35 + h, 0, len - 0.06, 0.037, 0.75, 0x4e3928)
    for (let i = -len / 2 + 0.23; i < len / 2; i += 0.49) {
      g.plant(i, 2.33 + h, -0.09, 0.61 + 0.18 * cos(i * 13), i, true)
      g.plant(i, 2.33 + h, 0.22, 0.39, i + 1)
      g.block(i, 0, 0.64)
      if (sin(i * 5) < -0.4)
        for (let k = 0; k < 6; k++)
          g.solid(
            'orb',
            i + 0.19 * cos(k * 2),
            2.75 + h + 0.065 * sin(k),
            0.16 + 0.15 * sin(k * 2),
            0.104,
            0.093,
            0.13,
            k % 2 ? 0xde5c53 : 0xef6e90,
          )
    }
  }
  for (const [x, z, h] of [
    ...palms,
    [51.3, -12.95, 16.1],
    [63.4, -12.95, 17.2],
    [74.9, -12.95, 15.7],
    [98.8, -12.95, 16.7],
  ]) {
    map.streetTrees.push([...f.at(x, z), true, h])
    f.block(x, z, 0.4)
    for (let i = 0; i < 4; i++)
      f.plant(
        x + 0.33 * cos(i * 1.57),
        z > -15 ? 2.23 : 2.3,
        z + 0.33 * sin(i * 1.57),
        0.65 + 0.2 * sin(i * 2),
        i,
        true,
      )
  }
  for (const args of [
    [70.48, -46.4, 9.17, PI / 2, 0.19],
    [89, -63, 17],
    [106, -49.1, 12.6, PI / 2],
    [98, -33.31, 17],

    [77.73, -35.7, 5],
    [104.24, -56.57, 6.53, PI / 2],
  ])
    bed(...args)
  veranda(f)
}
function bar(f) {
  f.box(0, 5.93, 0, 18, 0.53, 5.08, 0xf0e3ce)
  f.solid('koa', 0, 5.64, 0.05, 17.9, 0.096, 4.89, wood)
  for (let i = -8; i <= 8; i++) {
    f.solid('koa', i, 5.48, 0.07, 0.093, 0.226, 5.12, bronze)
    if (i % 4 === 0) f.solid('shell', i, 3.97, 2.17, 0.32, 3.3, 0.32, 0xcbac8a)
    if (i % 2 !== 0) {
      f.pole(i, 5.17, 1.27, 0.026, 1, bronze)
      f.solid('glow', i, 4.65, 1.27, 0.26, 0.263, 0.26, 0xffde98)
      f.lamp(i, 4.6, 1.31, 5)
    }
  }
  f.solid('koa', 0, 3.5, -1.91, 17.8, 2.62, 0.36, wood)
  for (let j = 0; j < 3; j++) {
    f.box(0, 3.23 + j * 0.485, -1.502, 16.85, 0.052, 0.41, bronze)
    f.solid('glow', 0, 3.19 + j * 0.485, -1.322, 16, 0.023, 0.04, 0xffbb64)
    for (let k = 0; k < 78; k++) {
      const c = [0xc69241, 0x375a37, 0x9c4d1b, 0x699692, 0x502e1e][(j * 37 + k * 13) % 5]
      const x = (k - 38.5) * 0.201,
        y = 3.256 + j * 0.485,
        h = 0.193 + 0.058 * sin(k)
      f.pole(x, y + h / 2, -1.465, 0.112, h, c)
      f.pole(x, y + h + 0.068, -1.465, 0.05, 0.14, c)
      f.pole(x, y + h / 2, -1.465, 0.117, 0.097, cream)
    }
  }
  f.solid('koa', 0, 2.841, 0.33, 15.9, 1.05, 0.89, 0x985332)
  f.solid('shell', 0, 3.415, 0.33, 16.2, 0.109, 1.17, 0xf9e5cb)
  for (let j = -7; j <= 7; j++) {
    f.pole(j, 2.74, 1.47, 0.074, 0.85, 0x795441)
    f.solid(disc, j, 3.154, 1.47, 0.473, 0.119, 0.473, 0x339394)
    f.pole(j, 2.37, 1.47, 0.367, 0.063, bronze)
    f.block(j, 1.28, 1.05)
  }
  f.solid('koa', 0, 5.96, 2.54, 18, 0.89, 0.18, bronze)
  f.sign(0, 5.96, 2.64, 5.6, 0.78, 'Splash  Bar', '#433026', '#fff3c6', 'italic bold SIZE Georgia')
}
// Pleated valances and tied sun curtains on the poolside cabanas.
function cabana(f) {
  for (let k = -9; k <= 9; k++) f.solid('koa', k * 0.161, 4.645, 0, 0.125, 0.081, 2.959, bronze)
  for (const side of [-1, 1]) {
    f.solid('koa', 0, 4.542, 1.364 * side, 3.141, 0.168, 0.133, bronze)
    for (const s of [-1, 1]) f.solid('koa', s * 1.439, 3.446, 1.364 * side, 0.119, 2.276, 0.138, bronze)
  }
  for (let s of [-1, 1]) {
    f.solid('koa', s * 1.49, 3.46, 0, 0.085, 2.3, 0.081, wood)
    f.box(s * 1.49, 4.543, -0.82, 0.098, 0.116, 1.65, bronze)
    f.block(s * 1.49, 0, 0.29)
    for (let j = -6; j <= 6; j++) {
      const z = j * 0.117
      const x = s * (1.49 + 0.045 * cos(j * 2.84))
      f.beam([x, 4.532, z], [x, 3.348, z * 0.17], 0.136, j % 2 ? cream : 0xf0e4ce, 'box')
      f.beam([x, 3.375, z * 0.17], [x, 2.394, z * 0.56], 0.094, cream, 'box')
    }
    f.solid(disc, 1.49 * s, 3.36, 0, 0.286, 0.104, 0.464, 0xb9a584)
  }
}
function lobby(f) {
  // Deep overhang, stained timber slats and shaded colonnade.
  f.box(0, 5.974, 0, 48, 0.276, 3.74, cream)
  f.solid('koa', 0, 5.797, 0, 48, 0.098, 3.55, wood)
  for (let j = -6; j < 6; j++) {
    const g = f.sub(4 * j + 2, 0)
    g.solid('shell', -2, 4.002, 1.3, 0.473, 3.65, 0.43, 0xf7e8cd)
    g.solid('koa', -2, 2.863, 1.3, 0.557, 1.09, 0.508, 0x763f26)
    g.solid('glow', -2, 4.325, 1.55, 0.23, 0.46, 0.118, 0xffc980)
    g.block(-2, 1.3, 0.41)
    g.solid('koa', 0, 5.592, 0.84, 3.94, 0.262, 0.178, 0x634327)
    if ((j + 6) % 3 !== 2) {
      if ((j + 6) % 3 === 0) interior(g, [5, 3, 7, 5][(j + 6) / 3], 2, 3.937, 0.04, 7.71, 3.15)
      for (let i = -1; i <= 1; i++) g.box(i * 0.926, 3.91, 0.14, 0.042, 3.31, 0.081, bronze)
    } else {
      g.solid('koa', 0, 3.99, 0, 3.77, 3.45, 0.207, 0x48271e)
      for (let k = -9; k <= 9; k++) g.solid('koa', k * 0.193, 3.982, 0.16, 0.082, 3.45, 0.186, 0xd79b68)
    }
    g.pole(0, 5.39, 1.11, 0.018, 0.71, bronze)
    g.solid('ball', 0, 4.965, 1.11, 0.387, 0.36, 0.387, 0xffdb9b)
    g.lamp(0, 4.965, 1.11, 5)
  }
  // The long white spandrel continues across the shaded ground floor.
  f.box(0, 6.34, 1.823, 48, 1.21, 0.223, 0xfffdf8)
  for (let j = -12; j <= 12; j++) f.box(j * 1.92, 6.34, 1.941, 0.026, 1.21, 0.029, 0xcbc6bd)
  for (let j = -5; j <= 5; j++) {
    const g = f.sub(j * 4.09, 1.81)
    g.solid('plaster', 0, 5.49, 1.35, 4.068, 0.082, 2.776, cream, 0.161)
    g.box(0, 5.23, 2.705, 4.075, 0.169, 0.051, cream)
    for (const s of [-1, 1]) g.beam([s * 1.97, 4.97, 0.1], [s * 1.97, 5.21, 2.67], 0.035, 0xb9af9e)
  }
}
function towerBase(f) {
  for (const [y, h, z] of [
    [6.41, 1.45, 3.55],
    [10.56, 2.63, 2.92],
    [14.32, 0.562, 1.27],
  ]) {
    f.box(0, y, z, 32.3, h, 0.43, 0xfffdf6)
    f.box(0, y - h * 0.5, z / 2, 32.3, 0.201, z + 0.38, cream)
    for (let i = -10; i <= 10; i++) f.box(i * 1.54, y, z + 0.224, 0.041, h, 0.034, 0xd6cebf)
  }
  for (let i = -4; i <= 4; i++) f.solid('shell', i * 3.94, 8.24, 1.38, 0.427, 11.96, 0.583, cream)
}
function gardens(f, map) {
  for (const [x, z, n] of [
    [74, -33.18, 10],
    [93.52, -34.87, 7],
    [101, -34.8, 6],
    [109, -51, 13],
    [112, -45, 11],
    [68, -62, 10],
    [71, -61, 5],
    [101, -61, 5],
    [96, -63, 6],
    [65, -38, 8],
  ]) {
    for (let i = 0; i < n; i++) {
      const u = x + 1.69 * cos(i * 2.4),
        v = z + sin(i * 2.4)
      const h = 1.65 + 0.62 * cos(i * 43)
      f.plant(u, 2.31, v, h, i, true)
      f.plant(u, 2.31, v + 0.34, h * 0.56, i)
    }
    f.block(x, z, 1.57)
  }
  for (const [u, v, h] of [
    [114, -45, 8.8],
    [107, -38, 7],
    [79.46, -38.4, 4.17],
    [109, -52, 7.5],
    [65.67, -33.84, 5.26],
    [66, -61, 6.2],
    [102, -62, 6.1],
  ])
    map.streetTrees.push([...f.at(u, v), false, h])
  for (let i = 0; i < 20; i++) {
    const x = 95 + 7.5 * cos(i * 1.83),
      z = -31.64 + 0.35 * sin(i)
    f.plant(x, 2.315, z, 1.9 + 0.77 * sin(i * 9), i, true)
  }
}
function avenues({ strip }) {
  // Moana's timber shutters, veranda flower boxes and lights.
  const m = strip(86.28, 16.1, true)
  for (const [x, z, count] of [
    [27, 0.07, 4],
    [-34, -0.1, 4],
    [14.98, -9.82, 5],
    [-16.13, -10.44, 5],
  ]) {
    for (let k = 0; k < count; k++) {
      const g = m.sub(x + (k - (count - 1) * 0.5) * (count === 5 ? 3.2 : x > 0 ? 3.3375 : 2.875), z + 1.15)
      g.solid('koa', 0, 2.979, 0.07, 2.614, 0.379, 0.51, 0xf7f4e7)
      for (let j = -5; j <= 5; j++) {
        g.pole(j * 0.224, 3.251, 0.339, 0.032, 0.576, cream)
        if (j % 2 === 0) g.plant(j * 0.205, 3.142, 0.035, 0.54, j + x)
      }
      g.box(0, 3.522, 0.337, 2.48, 0.061, 0.073, cream)
      for (let j = 0; j < 3; j++) g.box(0, 3.911 + 0.423 * j, -0.136, 2.15, 0.041, 0.047, cream)
      g.solid('glow', 0, 5.367, 0.033, 0.179, 0.267, 0.146, 0xffdea2)
    }
  }
  // Atrium railings, canopy lights and fluted piers facing Kūhiō Beach.
  const h = strip(224, -4.54).sub(0, 0, -0.073)
  for (let i = -6; i < 6; i++) {
    const g = h.sub(i * 6 + 3, 2.915)
    for (const y of [8.511, 9.415]) g.box(0, y, 0, 6, 0.064, 0.066, bronze)
    for (let k = -10; k < 10; k++) g.box(k * 0.3, 8.988, 0, 0.027, 0.895, 0.043, bronze)
    g.solid('koa', 0, 7.41, 0, 5.874, 0.26, 0.266, 0xcd8739)
    g.solid('glow', 0, 7.235, 0.001, 5.61, 0.048, 0.093, 0xffdba2)
    for (const s of [-1, 1]) {
      g.solid('brass', s * 2.49, 4.78, -0.405, 0.189, 0.764, 0.319, bronze)
      g.solid('glow', s * 2.49, 4.776, -0.239, 0.141, 0.581, 0.129, 0xffddad)
      g.pole(s * 2.99, 6.98, -0.557, 0.933, 0.199, 0xf8d092)
    }
  }
}
export function landmarks(work, map) {
  const { strip } = work
  const blocked = map.blocked
  map.blocked = (x, z) => blocked(x, z) || terraceBlocked(x, z) || cafeBlocked(x, z)
  const districtWork = { ...work, clear: map.clearOfRoad }
  // Keep the base walking routes, replacing only the two retail wings.
  base(
    {
      ...work,
      courtPortal,
      strip(u, v, reverse) {
        if (v === -17 && (u === 52 || u === 103)) return { box() {} }
        return strip(u, v, reverse)
      },
      frame(x, z, a) {
        if (maliaBay(x, z) || replacedBay(x, z) || cooperBay(x, z) || marineBay(x, z)) return { box() {} }
        if (Math.hypot(x + 234.64, z + 386.51) < 0.1) return { box() {} }
        if (Math.hypot(x + 138.84, z + 458.98) < 0.1) return { box() {} }
        if (Math.hypot(x + 116.26, z + 288.54) < 0.1 || Math.hypot(x + 96.05, z + 275.85) < 0.1) return { box() {} }
        if (Math.hypot(x + 128.87, z + 243.95) < 0.1) return { box() {} }
        if (Math.hypot(x + 146.9, z + 511) < 0.1) return { box() {} }
        if (gableBay(x, z) || avenueBay(x, z)) return { box() {} }
        if (hyattBay(x, z) || regencyBay(x, z)) return { box() {} }
        if (Math.hypot(x + 370, z + 308.32) < 0.1) return { box() {} }
        // The two empty bays bordering Dior get procedural awnings upstream.
        // Leave the random sequence intact for every other building.
        if (Math.hypot(x + 335.14, z + 320.25) < 0.2 || Math.hypot(x + 324.11, z + 329.43) < 0.2)
          return { box() {} }
        return work.frame(x, z, a)
      },
      shop(f, ...args) {
        if (args[1] === loco) return maliaShop(f, map)
        if (args[1] === sliceWindow) {
          // The former pizza hatch faced Kuhio between the corner suite and Rivals.
          return storefront(districtWork, work.frame(-107.66, -431.22, 2.4145), 8.35, ...args.slice(1))
        }
        if (args[1] === subway) return
        if (args[1] === alle) return streetFront(work.frame(-196.45, -561.8, -2.3289), alle)
        if (args[1] === whalers || args[1] === mahina) return streetFront(f, args[1])
        if (args[1] === outlet) return outletFront(f)
        if (args[1] === pantry) return pantryFront(f)
        if (args[1] === siam || args[1] === bac) return
        if (args[1] === 'ABC' && Math.hypot(f.at(0, 0)[0] + 158.9, f.at(0, 0)[1] + 513.2) < 0.15) return lewersCorner(f)
        if (Object.hasOwn(kioskFronts, args[1])) return kioskFronts[args[1]](f)
        if (args[1] === nail) return macFront(f)
        if (args[1] === sole) return kuhioFront(f)
        if (args[1] === ice || args[1] === 'Skin Factory Tattoo') return
        if (args[1] === nature) return shuttered(f)
        if (args[1] === 'Seaside Bar & Grill') return
        if (args[1] === tapas) return cooperFront(f)
        if (args[1] === zigu) return cafeFront(work.frame(25.2, -378.1, -2.2925))
        if (args[1] === "Crackin' Kitchen") return marineFront(f)
        if (args[1] === 'Honolulu Souvenirs' || args[1] === 'Lei Lei （3rd floor room 303）') return
        if (args[1] === noodle) return rampFront(f)
        if (args[1] === 'Affordable Tours') return centerFront(f)
        if (args[1] === wind) return centerSide(f)
        if (args[1] === 'Activity Hut') return passageFront(f)
        if (args[1] === 'Fun in the Sun') return
        if (args[1] === ihop) return breakfastFront(f)
        if (args[1] === rivals) return loungeFront(f)
        if (args[1] === bario) {
          work.shop(f, args[0], '', -1, args[3])
          return stixFront(work.frame(-128.87, -243.95, 0.8112).sub(0, 0.544))
        }
        if (args[1] === han) return hanFront(f)
        if (args[1] === gyu) {
          work.shop(f, args[0], '', -1, args[3])
          return lewers307(work)
        }
        if (args[1] === honolua) return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === 'Beachcomber') return beachPortal(f)
        if (args[1] === 'Hawaiian Asian Cafe') return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === earls) return earlFront(f)
        if (Object.hasOwn(saratogaViews, args[1])) return saratogaFront(f, args[1])
        if (Object.hasOwn(walkViews, args[1])) return walk280Front(f, args[1])
        if (Object.hasOwn(northViews, args[1])) return northFront(f, args[1])
        if (args[1] === islandBurger) return islandFront(f)
        if (args[1] === burger) return hallFront(f, parasol)
        if (Object.hasOwn(courtSites, args[1])) return courtFront(f, args[1])
        if (Object.hasOwn(westPlans, args[1])) return westFront(f, args[1])
        if (args[1] === lovely) return promenade(f, tees, 8.34)
        if (args[1] === koa) return arcFront(f, hoku)
        if (args[1] === kaiwa) return arcFront(f.sub(4.17, 0), art)
        if (args[1] === 'Royal Hawaiian' && Math.hypot(f.at(0, 0)[0] + 397.14, f.at(0, 0)[1] + 284.8) < 0.15) return
        if (args[1] === tees) return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === 'ABC' && Math.hypot(f.at(0, 0)[0] + 377.8, f.at(0, 0)[1] + 301.98) < 0.15) {
          arcFront(f, poke)
          return promenade(work.frame(-370, -308.32, 0.6833).sub(0, 0.58), abc)
        }
        if (args[1] === chang) return changFront(f.sub(-2.43, 0.484), parasol)
        if (Object.hasOwn(bagPlans, args[1])) return bagFront(work, f, args[1])
        if (Object.hasOwn(lewersPlans, args[1])) return lewersFront(f, args[1])
        if (Object.hasOwn(walkPlans, args[1])) return walkFront(f, args[1])
        if (args[1] === 'GNC') return targetFront(f, false)
        if (args[1] === grind) return grindFront(f)
        if (args[1] === brunch) {
          work.shop(f, args[0], '', -1, args[3])
          return brunchFront(work)
        }
        if (args[1] === uplift) return corner209(f)
        if (args[1] === nene) return cafe209(f)
        if (args[1] === wash) return paradiseFront(f)
        if (args[1] === greek) return garage(f, args[0])
        if (args[1] === ocean) {
          work.shop(f, args[0], '', -1, args[3])
          return oceanFront(work, parasol)
        }
        if (Object.hasOwn(seasideViews, args[1])) return seasideFront(f, args[1])
        if (args[1] === wave) return waveFront(f)
        if (args[1] === hale) return haleFront(f)
        if (args[1] === meet) return hotelFront(f)
        if (args[1] === kahuna) return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === mosa) return mosaFront(f, parasol)
        if (args[1] === cuckoo) return laneFront(f, parasol)
        if (args[1] === hys) return hysFront(f)
        if (args[1] === ululani) return iceFront(f)
        if (args[1] === italy) {
          work.shop(f, args[0], '', -1, args[3])
          return gable(work)
        }
        if (args[1] === harumi) return izakaya(f)
        if (args[1] === noa) return avenueFront(work)
        if (args[1] === collective) return
        if (args[1] === sam) return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === desi) return plazaFront(f)
        if (args[1] === leo) return work.shop(f, args[0], '', -1, args[3])
        if (args[1] === skewer) return royalFront(f)
        if (args[1] === sunGrill) return sunFront(f)
        if (args[1] === suzies) return suziesFront(work, f)
        if (args[1] === 'corner return') return
        if (Object.hasOwn(lunchSites, args[1])) return plateFront(work, args[1], parasol)
        if (args[1] === 'Starbucks') {
          const [x, z] = f.at(0, 0)
          if (Math.hypot(x - 185.2, z + 140.7) < 1) return targetFront(f, true)
          if (Math.hypot(x + 327.98, z + 290.71) < 1) return coffeeFront(f, royalCoffee, parasol)
          if (Math.hypot(x - 473.13, z - 431.84) < 1) {
            coffeeFront(courtFrame(work), beachCoffee, parasol)
            return coffeeFront(f, lobbyCoffee, parasol)
          }
        }
        if (args[1] === beachGrill) return kuhioBeachShop(work)
        const [u, v] = local(...f.at(0, 0))
        if (u > 24 && u < 118 && Math.abs(v + 16.93) < 0.05) return
        storefront(districtWork, f, ...args)
      },
    },
    map,
  )
  district(work)
  retail(work, map)
  const f = strip(0, 0)
  avenues(work)
  fittings(f)
  streetscape(work, map)
  borders(f)
  lobby(strip(85, -64.72))
  towerBase(strip(56.21, -48.19).sub(0, 0, PI / 2))
  gardens(f, map)
  for (const [x, z] of deckLights) {
    f.solid('brass', x, 2.675, z, 0.14, 0.697, 0.14, bronze)
    f.solid('glow', x, 3.086, z, 0.141, 0.155, 0.141, 0xffd083)
    f.box(x, 3.187, z, 0.209, 0.057, 0.209, bronze)
    f.block(x, z, 0.21)
  }
  for (const x of sconces) {
    f.box(x, 6.93, -62.702, 0.19, 0.27, 0.2, bronze)
    f.box(x, 7.06, -62.6, 0.32, 0.135, 0.16, bronze)
    f.solid('glow', x, 7.046, -62.509, 0.246, 0.1, 0.035, 0xffefce)
  }
  furniture(f)
  rails(work.frame(...centre, bearing))
  plantBeds(f, map)
  bar(strip(59.74, -49).sub(0, 0, PI / 2))
  resort(work, map)
  oceanfront(work, map)
  sheratonCourt(work,map)
  royalCenter(work, map)
  royalCourt(work,map)
  const desk = strip(101.26, -45.273).sub(0, 0, -1.304)
  desk.solid('koa', 0, 2.889, 0, 4.23, 1.12, 1.07, wood)
  desk.sign(0, 2.918, 0.547, 2.4, 0.38, 'POOL  DESK', '#325152')
  desk.box(0, 4.88, 0, 5, 0.22, 2.6, cream)
  for (let s of [-1, 1]) desk.pole(s * 1.91, 3.61, 0, 0.105, 2.59, wood)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3; j++)
      desk.solid(pillow, -1.22 + i * 0.31, 3.55 + 0.16 * j, 0.17, 0.28, 0.16, 0.53, i % 3 ? cream : 0x58abad)
  desk.block(0, 0, 1.87)
  for (const x of [81, 88]) {
    f.solid('shell', x, 3.067, -16.06, 0.825, 1.69, 0.825, 0xe5d5b8)
    f.solid('koa', x, 3.978, -16.06, 1.02, 0.16, 1.02, bronze)
    f.solid('glow', x, 4.26, -16.06, 0.337, 0.404, 0.337, 0xffd287)
    f.block(x, -16.06, 0.69)
  }
  for (const [x, z, a] of [
    [77, -60, 0.4],
    [102.5, -41.25, -1],
    [75.6, -40.5, 2.13],
    [82.6, -23, 0.7],
    [64.69, -48.7, 2.69],
    [96, -38, 0.43],
  ])
    map.streetPeople.push([...f.at(x, z), a])
}
