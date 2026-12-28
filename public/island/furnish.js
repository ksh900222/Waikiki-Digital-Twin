import { hyattMarket } from './hyattCorner.js'
import { loco, maliaSales } from './royal358.js'
import { arcRooms } from './beachArc.js'
import { mahina, kaioluRooms, swimClub } from './kaiolu.js'
import { districtRooms } from './lew408.js'
import { kioskRooms } from './arcadeShops.js'
import { ice, branchRooms } from './kuhio2229.js'
import { courtRoof, zigu } from './cooper.js'
import { lauRoom, lauKeys } from './lauulaDrive.js'
import { passageRoom, passageViews } from './seaside325.js'
import { bario, noodle } from './stix.js'
import { noa } from './royal345.js'
import { royalViews } from './royal353.js'
import { aroma } from './beachcomber.js'
import { bills, inn, landingCeiling } from './walk280.js'
import { northCeiling, northViews } from './beachWalkNorth.js'
import { islandBurger } from './bigIsland.js'
import { laneViews } from './royalLane.js'
import { uplift } from './kaiulani209.js'
import { sunGrill } from './sunGrill.js'
import { furnishGallery, galleryFinishes } from './gallery.js'
import { furnishStore, storeFinishes } from './stores.js'
import { furnishDining, finishes } from './dining.js'
import { cafeInterior, isCafePlan } from './cafes.js'
import { components } from './fixtures.js'

const palette = [
  0xe7c888, 0x247a82, 0xabc5db, 0xc24738, 0x1e2834, 0xd694a4, 0xeaab36, 0xf1ebcd, 0x49664b, 0x993f49,
  0x438aae, 0x393232,
]
export function furnish(room, assets) {
  const {
    w: opening,
    name,
    spec: { type, width: w, entry, depth: d, accent, floor, id, layout, dark },
  } = room
  const rise = room.spec.stairs?.rise ?? 0
  const h = room.h + rise
  if (galleryFinishes[name]) return furnishGallery(room,assets)
  const paletteRoom = finishes[name] ?? storeFinishes[name]
  const { frame, finish, ink, white, gold, wood, sides, bounce } = components(room, assets, paletteRoom)
  if (name === mahina) {
    swimClub({ frame, bounce, ...frame() })
    return finish()
  }
  if (Object.hasOwn(lauKeys, name)) {
    lauRoom(room, { frame })
    return finish()
  }
  if (Object.hasOwn(passageViews, name)) {
    passageRoom({ frame })
    return finish()
  }
  const { put, box } = frame()
  const till = (x, z, y = 1) => {
    box(x, y + 0.134, z, 0.066, 0.27, 0.094, ink)
    box(x, y + 0.31, z, 0.413, 0.286, 0.059, ink, 0, -0.18)
    box(x, y + 0.312, z + 0.034, 0.374, 0.245, 0.008, 0x425863, 0, -0.18)
    box(x, y + 0.052, z, 0.26, 0.08, 0.138, ink)
  }
  if (name === bario || name === noodle || Object.hasOwn(royalViews, name) || room.spec.deck || name === sunGrill || Object.hasOwn(laneViews, name)) {
    furnishDining(room, {frame,white,ink,gold,wood,till,bounce})
    return finish()
  }
  const W = w / 2,
    wall = paletteRoom?.[0] ?? (dark ? 0x95644a : 0xf2e9d8)
  const color = (k) => palette[(k * 7 + id) % palette.length]
  const back = -d + 0.04,
    cap = Math.min(h - 0.18, 2.31)
  const corner = type === 'corner'
  const food = ['coffee', 'bar', 'dining', 'grill', 'juice', 'gelato', 'sushi'].includes(type)
  const watch = ['watch', 'jewel'].includes(type)
  const clothes = ['dress', 'surf'].includes(type)
  const hotel = type === 'lobby' || type === 'service'
  const sidesOnly = w < 3.8
  const side = layout === 'left' ? -1 : 1
  const store = type === 'market'
  const socks = type === 'sock'
  const circular = type === 'hat'
  const bright = 0xffe9c0
  put('floor', 0, -0.04, -d / 2, w + 0.2, 0.08, d + 0.1, paletteRoom?.[2] ?? floor)
  const roof = name === 'Queensbreak Restaurant'
  const covered = name === aroma ? room.spec.stairs.door : d
  if (name === zigu) courtRoof({box, put})
  else if (roof) {
    put('sky', 0, h + 0.04, -d / 2, w + 0.2, 0.08, d + 0.1, white)
    box(0, h - 0.019, -d + 1.814, w, 0.078, 3.628, white)
  } else if (name === aroma) {
    box(0, h + 0.042, -covered / 2, w, 0.084, covered, white)
    put('sky', 0, h + 0.042, -(d + covered) / 2, w, 0.084, d - covered, white)
  } else if (Object.hasOwn(northViews, name)) northCeiling(room, frame())
  else if (name === inn || name === bills) landingCeiling(frame(), h)
  else box(0, h + 0.042, -d / 2, w + 0.2, 0.084, d + 0.1, paletteRoom?.[1] ?? (dark ? 0x5b4235 : white))
  const line = paletteRoom ? (...args) => put('lining', ...args) : box
  line(0, h * 0.5, -d - 0.04, w + 0.2, h + 0.03, 0.08, wall)
  for (const s of sides) {
    // The double-sided display closes this side of the room.
    if (s === -1 && name === noa) continue
    if (s === 1 && (name === hyattMarket || name === loco || name === ice || name === 'Hawaii’s Gold & Gems' || name === uplift || name === islandBurger)) continue
    line(s * (W + 0.044), h * 0.5, -d / 2, 0.088, h + 0.05, d + 0.2, wall)
    box(s * (W - 0.024), 0.092, -d / 2, 0.048, 0.184, d, ink)
    box(s * (W - 0.132), h - 0.142, -covered / 2, 0.264, 0.284, covered, paletteRoom?.[1] ?? (socks || dark ? accent : white))
    put('light', s * (W - 0.186), h - 0.286, -covered / 2, 0.028, 0.01, covered, bright)
    for (let z = -1; z > -covered; z -= 2) {
      if (name === zigu && s < 0 && z > -14.65) continue
      const x = s * W * 0.58
      if (store || corner) {
        put('light', x, h - 0.033, z, 0.22, 0.055, 1.47, white)
      } else {
        put('tube', x, h - 0.015, z, 0.207, 0.03, 0.207, dark ? ink : wood)
        put('spot', x, h - 0.033, z, 0.123, 0.012, 0.123, bright)
      }
    }
  }
  if (rise) box(entry, room.h + rise / 2, 0.034, opening, rise, 0.068, wall)
  // Front reveals use the same metric aperture as the street view.
  for (const s of sides) {
    const span = (w - opening) / 2 - s * entry
    if (span > 0.001) box(entry + s * (opening + span) * 0.5, h * 0.5, 0.034, span, h + 0.03, 0.068, wall)
    box(entry + s * opening * 0.5, h * 0.5, 0.012, 0.072, h, 0.074, ink)
  }
  if (name === loco) {
    maliaSales({ frame, put, box, till, bounce })
    return finish()
  }
  if (Object.hasOwn(arcRooms, name)) {
    arcRooms[name]({ frame, put, box, till, bounce })
    return finish()
  }
  if (Object.hasOwn(kaioluRooms, name)) {
    kaioluRooms[name]({ frame, put, box, till, bounce })
    return finish()
  }
  if (Object.hasOwn(districtRooms, name)) {
    districtRooms[name]({frame, put, box, till, bounce})
    return finish()
  }
  if (Object.hasOwn(kioskRooms, name)) {
    kioskRooms[name]({ frame, put, box, bounce, till })
    return finish()
  }
  if (Object.hasOwn(branchRooms, name)) {
    branchRooms[name]({ frame, put, box, bounce })
    return finish()
  }
  if (storeFinishes[name]) {
    furnishStore(room, { frame, white, ink, gold, wood, till, bounce, rack, rail, showcase, hat, color })
    return finish()
  }
  if (furnishDining(room, { frame, white, ink, gold, wood, till, bounce })) return finish()
  if (isCafePlan(name)) {
    cafeInterior(room, { frame, wood, white, ink, gold, till, seat, cafe, pendant, rack })
    return finish()
  }
  const logoW = Math.min(4.1, w * 0.64)
  const signY = Math.min(h - 0.33, food ? 2.42 : 2.1)
  put('logo', 0, signY, back + 0.068, logoW, Math.min(0.52, logoW * 0.21), 0.11, white)
  box(0, 0.934, back, w, 1.846, 0.079, dark ? wood : wall)
  for (let j = 0; j < Math.floor(w / 0.24); j++) {
    const x = -W + 0.12 + j * 0.24
    if (Math.abs(x) < logoW * 0.51 && signY < 2.12) continue
    put('board', x, 0.9, back + 0.06, 0.117, 1.8, 0.078, dark ? 0x583625 : 0xdcbc90)
  }
  function pendant(x, z) {
    const y = Math.min(2.3, h - 0.34)
    put('tube', x, (y + h) * 0.5, z, 0.018, h - y, 0.018, ink)
    put('oval', x, y - 0.035, z, 0.25, 0.26, 0.25, 0xffdeb0)
    put('cone', x, y, z, 0.41, 0.25, 0.41, dark ? 0x8d472d : gold)
    put('light', x, y - 0.129, z, 0.216, 0.047, 0.216, bright)
  }
  function seat(x, z, s) {
    const b = frame(x, z)
    b.foot(0.46, 0.46)
    for (const i of sides) for (const j of sides) b.box(0.194 * i, 0.23, 0.192 * j, 0.037, 0.46, 0.037, ink)
    b.box(0, 0.466, 0, 0.485, 0.074, 0.476, wood)
    b.box(0, 0.521, 0, 0.461, 0.054, 0.444, accent)
    for (const i of sides) b.box(0.194 * i, 0.71, 0.202 * s, 0.036, 0.453, 0.046, ink)
    for (let j = 0; j < 3; j++) b.box(0, 0.71 + j * 0.091, 0.224 * s, 0.429, 0.069, 0.048, wood)
  }
  function cafe(x, z, round) {
    const g = frame(x, z)
    g.foot(0.77, 0.72)
    put('tube', x, 0.397, z, 0.098, 0.79, 0.098, ink)
    put('tube', x, 0.042, z, 0.437, 0.084, 0.437, ink)
    put(round ? 'tube' : 'board', x, 0.787, z, 0.85, 0.068, 0.81, 0xbb794d)
    for (const s of sides) {
      seat(x, z + s * 0.668, s)
      put('tube', x, 0.837, z + 0.196 * s, 0.238, 0.031, 0.238, white)
      put('cone', x + 0.222 * s, 0.89, z + 0.193 * s, 0.097, 0.14, 0.097, white)
      put('tube', x + 0.222 * s, 0.962, z + 0.193 * s, 0.062, 0.005, 0.062, 0x563322)
    }
    pendant(x, z)
  }
  function register(x, z, width) {
    frame(x, z).foot(width, 0.73)
    put('board', x, 0.49, z, width, 0.93, 0.72, dark ? 0x694334 : wood)
    box(x, 0.08, z, width + 0.01, 0.126, 0.736, ink)
    box(x, 0.994, z, width + 0.061, 0.089, 0.827, white)
    put('light', x, 0.927, z + 0.376, width - 0.05, 0.031, 0.018, bright)
    till(x + 0.22 * width, z, 1.046)
  }
  function rack(g, len, rows, kind = type) {
    const peg = kind === 'sock' || kind === 'card'
    const heights = rows === 2 ? (peg ? 0.47 : 0.79) : Math.min(0.436, (cap - 0.33) / rows)
    const count = Math.max(
      1,
      Math.floor(
        len /
          (peg
            ? 0.172
            : kind === 'hat'
              ? 0.445
              : kind === 'shoe'
                ? 0.344
                : kind === 'market'
                  ? 0.208
                  : kind === 'bar'
                    ? 0.184
                    : 0.317),
      ),
    )
    const col = corner ? 0x946845 : kind === 'hat' ? 0x352624 : peg ? 0xece9de : 0xefe8d9
    g.foot(len, 0.398)
    g.box(0, 0.114, 0, len, 0.227, 0.405, col)
    if (peg) g.box(0, 0.266, 0, len, 0.054, 0.428, col)
    g.box(0, (rows * heights + 0.23) / 2, -0.188, len, rows * heights + 0.23, 0.046, peg ? 0xdbcfc2 : wall)
    for (const s of sides)
      g.box(s * (len / 2 - 0.023), (rows * heights + 0.23) / 2, 0, 0.042, rows * heights + 0.23, 0.406, col)
    for (let k = 0; k <= rows; k++) {
      const y = 0.25 + k * heights
      if (!peg || k === rows) g.box(0, y, 0, len, 0.034, 0.407, col)
      if (corner) {
        g.box(0, y, 0.208, len, 0.047, 0.019, ink)
        for (let j = 0; j < count; j += 2)
          g.box(len * ((j + 0.5) / count - 0.5), y, 0.219, 0.131, 0.042, 0.006, white)
      }
      if (k === rows) {
        g.put('light', 0, y - 0.023, 0.18, len, 0.013, 0.028, bright)
        break
      }
      for (let j = 0; j < count; j++) {
        const x = len * ((j + 0.5) / count - 0.5)
        const v = j + k * 5,
          c = color(v + Math.floor((j * k) / 3)),
          a = kind === 'bag' ? [0x3b2420, 0xaf8147, 0x231f20, 0x882e32][v % 4] : c
        if (peg) {
          if (rows > 3 && k === 0) continue
          g.put('stock', x, y + 0.208, -0.013, 0.139, 0.312, 0.145, kind === 'sock' ? a : white)
          g.box(x, y + 0.337, 0.07, 0.133, 0.047, 0.019, kind === 'sock' ? white : 0xe4b473)
          if (kind === 'sock') {
            g.box(x + 0.014, y + 0.081, 0.013, 0.165, 0.098, 0.133, a)
            g.box(x, y + 0.082, 0.066, 0.134, 0.036, 0.014, color(v + 5))
          } else
            for (const s of sides) {
              g.put('oval', x + 0.032 * s, y + 0.242, 0.073, 0.016, 0.049, 0.019, gold)
              g.put('oval', x + 0.032 * s, y + 0.195, 0.08, 0.049, 0.064, 0.02, a)
            }
        } else if (kind === 'hat') {
          hat(g, x, y + 0.048, 0, v)
        } else if (kind === 'shoe') {
          g.put('oval', x, y + 0.092, 0, 0.281, 0.118, 0.177, a)
          g.put('oval', x - 0.051, y + 0.137, 0, 0.163, 0.05, 0.118, ink)
          g.put('oval', x, y + 0.055, 0, 0.284, 0.055, 0.177, a)
          g.box(x - 0.041, y + 0.129, 0.079, 0.149, 0.028, 0.012, white, 0.145)
        } else if (kind === 'bag' || kind === 'gift') {
          g.box(x, y + 0.146, 0.062, 0.25, 0.227, 0.154, a)
          g.put('metal', x, y + 0.168, 0.147, 0.056, 0.031, 0.012, gold)
          for (const s of sides) g.box(x + s * 0.057, y + 0.291, 0.054, 0.022, 0.099, 0.025, a)
          g.box(x, y + 0.341, 0.054, 0.137, 0.018, 0.025, a)
        } else if (kind === 'toy') {
          g.put('oval', x, y + 0.17, 0.05, 0.265, 0.251, 0.199, a)
          for (const s of sides) {
            g.put('oval', x + s * 0.089, y + 0.286, 0.054, 0.078, 0.125, 0.076, a)
            g.put('oval', x + s * 0.05, y + 0.179, 0.139, 0.024, 0.032, 0.024, ink)
          }
        } else if (kind === 'bar' || (kind === 'market' && k === 3)) {
          g.put('tube', x, y + 0.14, 0.086, 0.119, 0.231, 0.119, a)
          g.put('tube', x, y + 0.285, 0.086, 0.05, 0.08, 0.05, ink)
          g.put('tube', x, y + 0.146, 0.086, 0.124, 0.082, 0.124, white)
        } else {
          const ht = 0.205 + 0.03 * (v % 4)
          g.put(
            'stock',
            x,
            y + 0.025 + ht * 0.5,
            0.045,
            (len / count) * 0.89,
            ht,
            0.229,
            kind === 'sweet' ? 0x33614c : a,
          )
          g.box(x, y + 0.13, 0.163, (len / count) * 0.69, 0.073, 0.009, 0xffe4b8)
          g.box(x, y + 0.165, 0.169, (len / count) * 0.58, 0.019, 0.006, accent)
        }
      }
    }
  }
  function hat(g, x, y, z, k) {
    const tone = [0xd7b783, 0x372d2f, 0xffefd6, 0xb58356, 0x45485c, 0x886275][k % 6]
    g.put('tube', x, y, z, 0.395, 0.032, 0.352, tone)
    g.put('cone', x, y + 0.078, z, 0.266, 0.15, 0.259, tone)
    g.put('tube', x, y + 0.041, z, 0.262, 0.042, 0.256, k % 2 ? gold : ink)
  }
  function rail(g, len) {
    g.foot(len, 0.507)
    for (const s of sides) g.box(s * (len / 2 - 0.062), 0.948, 0, 0.04, 1.894, 0.053, ink)
    g.put('metal', 0, 1.87, 0, len, 0.041, 0.049, gold)
    g.put('board', 0, 0.116, 0, len, 0.105, 0.524, wood)
    const count = Math.max(1, Math.floor(len / 0.155))
    for (let i = 0; i < count; i++) {
      const x = len * ((i + 0.5) / count - 0.5),
        a = color(Math.floor(i / 3))
      const ht = (type === 'dress' ? 1.02 : 0.66) + Math.sin(i * 1.75) * 0.052
      g.box(x, 1.777, 0, 0.017, 0.189, 0.019, gold)
      g.box(x, 1.727, 0, 0.084, 0.058, 0.298, wood)
      g.put('oval', x, 1.637, 0, 0.16, 0.202, 0.514, a, 0, 0, 0.29)
      g.put(
        type === 'surf' || corner || i % 5 === 1 ? 'stock' : 'box',
        x,
        1.57 - ht / 2,
        0,
        0.124,
        ht,
        0.444,
        a,
        0,
        0,
        0.29,
      )
      for (const s of sides) {
        g.box(x + s * 0.075, 1.529, s * 0.252, 0.126, 0.22, 0.143, a, 0, -s * 0.31, 0.29)
        g.box(x + s * 0.066, 1.597 - ht, s * 0.201, 0.104, 0.044, 0.051, white)
      }
    }
  }
  function showcase(g, len) {
    g.foot(len, 0.589)
    g.put('board', 0, 0.363, 0, len, 0.707, 0.58, type === 'jewel' ? 0x805031 : ink)
    g.box(0, 0.727, 0, len, 0.072, 0.585, white)
    g.put('glass', 0, 0.962, 0, len, 0.397, 0.588, white)
    for (const s of sides) {
      g.put('metal', 0, 1.147, s * 0.293, len, 0.028, 0.034, gold)
      for (const t of sides) g.put('metal', (t * len) / 2, 0.942, s * 0.284, 0.025, 0.408, 0.025, gold)
    }
    g.put('light', 0, 1.128, 0.27, len, 0.014, 0.02, white)
    const count = Math.max(1, Math.floor(len / 0.34))
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) / count - 0.5) * len
      g.put('oval', x, 0.909, 0, 0.229, 0.298, 0.16, j % 2 ? ink : 0xffdfb1)
      if (type === 'watch') {
        g.put('metal', x, 0.915, 0.083, 0.064, 0.224, 0.023, gold)
        g.put('tube', x, 0.913, 0.104, 0.093, 0.032, 0.093, ink, 0, Math.PI / 2)
      } else
        for (let i = -3; i <= 3; i++)
          g.put('oval', x + 0.026 * i, 0.87 + i * i * 0.012, 0.082, 0.026, 0.034, 0.023, gold)
    }
  }
  const counterZ = -d + 1.57
  if (name === 'KITH') {
    // Honolulu gallery: two open-ended curved vitrines around a stone spine.
    // Segment frames keep the shelf, planting bed and collision mask aligned.
    const mid = -5.7, stone = 0xd8c6ae, seatColor = 0x608880
    frame(0, mid).foot(1.18, 5.38)
    box(0, h / 2, mid, 0.48, h, 4.41, stone)
    box(0, 0.235, mid, 1.18, 0.47, 4.21, seatColor)
    put('board', 0, h - 0.032, mid, 4.12, 0.064, 4.43, 0xcf966b)
    for (const s of sides) {
      put('tube', 0, 0.235, mid + s * 2.105, 1.18, 0.47, 1.18, seatColor)
      put('tube', 0, h / 2, mid + s * 2.205, 0.48, h, 0.48, stone)
      put('tube', s * 2.06, h - 0.032, mid, 4.43, 0.064, 4.43, 0xcf966b)
      box(s * 2.07, h - 0.081, mid, 0.078, 0.037, 3.5, ink)
      for (let j = 0; j < 14; j++) {
        const a = s * Math.PI * (j + 0.5) / 14
        const g = frame(s * 2.06 + Math.sin(a) * 2.22, mid + Math.cos(a) * 2.22, a)
        g.foot(0.51, 0.53)
        g.put('metal', 0, 0.142, 0, 0.56, 0.284, 0.52, 0xbfb29a)
        g.box(0, 0.284, 0, 0.55, 0.018, 0.455, 0x493826)
        for (let i = -2; i <= 2; i++)
          g.put('oval', i * 0.079, 0.51 - 0.04 * Math.abs(i), 0.084 * Math.sin(i + j), 0.125, 0.57, 0.113,
            [0x2e602a, 0x65912c, 0x224e25][(j + i + 2) % 3], -i * 0.43)
        g.put('glass', 0, h / 2 + 0.145, 0, 0.50, h - 0.29, 0.01, white)
        if (j % 3 === 0) g.box(0, h / 2, 0, 0.012, h, 0.016, ink)
        g.box(0, h - 0.081, -0.47, 0.40, 0.037, 0.078, ink)
        g.put('spot', 0, h - 0.105, -0.47, 0.061, 0.026, 0.061, white)
        for (let i = 0; i < 4; i++) {
          const y = 0.86 + i * 0.37
          const tone = [white, ink, 0xb9a38a, 0x456376, 0xa45d49][(j + 3 * i) % 5]
          g.put('glass', 0, y, 0, 0.54, 0.022, 0.34, white)
          g.box(0, y, 0.17, 0.54, 0.013, 0.011, 0x7cb7ad)
          g.put('oval', 0, y + 0.037, 0, 0.321, 0.059, 0.15, white)
          g.put('oval', 0, y + 0.076, 0, 0.31, 0.092, 0.144, tone)
          g.put('oval', -0.081, y + 0.12, 0, 0.144, 0.094, 0.139, tone)
        }
      }
      const edge = s * (W - 0.43)
      put('board', s * (W - 0.09), h / 2, mid, 0.174, h, 9.8, 0xbe8d61)
      for (const z of [-3.25, -7.96]) {
        rail(frame(edge, z, s * Math.PI / 2), 4.22)
        put('light', edge, 2.066, z, 0.37, 0.024, 4.22, bright)
      }
      rack(frame(s * 3.2, back + 0.36), 3.35, 5, 'shoe')
    }
  } else if (corner) {
    // Warm perimeter, fluorescent coolers on the left and black track lights.
    // The back room narrows behind the pool-side treatment suite (unit 23).
    const g = frame(17.16, -11.95, Math.atan2(23, 6))
    g.box(0, h / 2, 0.11, 23.85, h, 0.132, 0xe9d6a2)
    for (let j = -9; j <= 9; j++) g.box(j * 1.22, h / 2, -0.017, 0.055, h, 0.11, ink)
    box(-14.02, h / 2, -6.7, 0.135, h, 13.45, 0xefdcab)
    box(-3.88, h / 2, -13.42, 20.32, h, 0.179, 0xe8cf90)
    box(6.285, h / 2, -18.45, 0.166, h, 10.19, 0xf1dfaa)
    for (let z = -1; z > -d; z -= 2) {
      const from = z < -13 ? 6.42 : -13.9,
        to = 13.83 - (z * 6) / 23
      box((from + to) / 2, h - 0.114, z, to - from, 0.055, 0.052, ink)
      for (let x = from + 0.8; x < to; x += 1.37) {
        put('tube', x, h - 0.229, z, 0.118, 0.208, 0.118, ink)
        put('spot', x, h - 0.338, z, 0.098, 0.012, 0.098, bright)
      }
    }
    for (let x = -11; x < 14; x += 3.21) {
      const kind =
        x < -8 ? 'bar' : x < -5 ? 'market' : x < -0.6 ? 'bar' : x < 3 ? 'market' : x < 7 ? 'toy' : 'bag'
      for (const s of sides) rack(frame(x + 0.216 * s, -6.79, (s * Math.PI) / 2), 4.8, 4, kind)
      rack(frame(x, -4.158), 0.88, 4, kind)

      put('logo', x, 2.185, -4.16, 0.963, 0.189, 0.122, white)
    }
    for (let j = 0; j < 8; j++) {
      const z = -1.14 - j * 1.484
      box(-13.383, 1.216, z, 1.07, 2.428, 1.45, ink)
      rack(frame(-12.703, z, Math.PI / 2), 1.415, 5, 'bar')
      put('glass', -12.481, 1.255, z, 0.032, 2.217, 1.381, white)
      put('light', -12.465, 1.248, z - 0.627, 0.021, 2.174, 0.022, white)
      put('metal', -12.399, 1.266, z + 0.477, 0.063, 0.711, 0.057, ink)
    }
    for (let j = 0; j < 5; j++) {
      rack(frame(-11.89 + j * 3.81, -13.092), 3.725, 5, j % 2 ? 'bag' : 'market')
      rack(frame(-12.17 + j * 2.1, -0.89), 2.08, 5, 'bar')
      rack(frame(4.172 + j * 2.07, -0.89), 2.04, 4, j < 2 ? 'card' : 'gift')
    }
    for (let j = 0; j < 3; j++) {
      const x = 8.68 + j * 3.344
      rail(frame(x, -16.39, Math.PI / 2), 4.751)
      rack(frame(x, -22.934), 3.11, 5, 'hat')
    }
    register(-5, -2.647, 4.17)
    register(11.101, -11.56, 4.565)
  } else if (food || hotel || type === 'salon') {
    register(0, counterZ, w * 0.69)
    if (food) put('menu', 0, 1.642, back + 0.193, Math.min(3.54, w * 0.73), 0.713, 0.079, white)
    if (type === 'gelato' || type === 'coffee' || type === 'sushi' || type === 'bar') {
      const len = Math.max(1, d - 3.23)
      const x = side * (W - Math.min(1.29, w * 0.24))
      const z = -len / 2 - 1.27
      const g = frame(x, z, (-side * Math.PI) / 2)
      g.foot(len, 0.76)
      g.put('board', 0, 0.48, 0, len, 0.91, 0.74, type === 'gelato' ? white : wood)
      g.box(0, 0.956, 0, len, 0.039, 0.76, ink)
      g.put('light', 0, 0.881, 0.373, len, 0.024, 0.016, bright)
      if (type === 'gelato' || type === 'coffee') {
        const count = Math.floor(len / 0.33)
        g.put('glass', 0, 1.186, 0, len, 0.399, 0.765, white)
        g.put('metal', 0, 1.38, 0.378, len, 0.041, 0.04, gold)
        for (let k = 0; k < count; k++)
          for (const s of sides) {
            const u = len * ((k + 0.5) / count - 0.5)
            g.put('metal', u, 0.994, 0.168 * s, 0.297, 0.055, 0.299, white)
            g.put(
              'oval',
              u,
              1.025,
              0.168 * s,
              0.278,
              0.128,
              0.281,
              type === 'gelato'
                ? [0xedc180, 0xffe8d3, 0xe39095, 0x955537, 0x9cba86][(k + s + 2) % 5]
                : 0xc78039,
            )
          }
      } else {
        for (let k = 0; k < len - 1; k += 0.82) {
          seat(x - side * 0.791, -k - 1.81, 1)
          put('tube', x, 1, -k - 1.81, 0.287, 0.04, 0.287, white)
        }
        rack(frame(side * (W - 0.24), z, (-side * Math.PI) / 2), len, 4, 'bar')
      }
      for (let p = 0; p < len; p += 1.55) pendant(x, -p - 1.66)
      if (type === 'gelato') {
        const bench = frame(-side * (W - 0.28), z)
        bench.foot(0.5, len)
        bench.put('board', 0, 0.242, 0, 0.5, 0.477, len, wood)
        bench.box(0, 0.531, 0, 0.512, 0.113, len, white)
        bench.box(-side * 0.219, 0.816, 0, 0.09, 0.56, len, white)
      } else if (w > 4.45) for (let p = -2; p > counterZ + 1.22; p -= 2.34) cafe(-side * (W - 1), p, true)
    } else if (type === 'salon') {
      for (const s of sides)
        for (let z = -2; z > counterZ + 1.47; z -= 2.38) {
          const g = frame(s * (W - 0.716), z)
          g.foot(1.278, 1.94)
          g.box(0, 0.35, 0, 0.87, 0.69, 1.92, wood)
          g.box(0, 0.747, 0, 0.912, 0.153, 1.94, white)
          g.put('oval', 0, 0.84, -0.647, 0.697, 0.161, 0.424, white)
          g.box(0, 1.14, -1.069, 1.31, 2.28, 0.054, 0xe2ccab)
        }
    } else if (type !== 'juice') {
      for (const s of sides)
        for (let z = -2; z > counterZ + 1.34; z -= 2.36) {
          if (s < 0 && sidesOnly) continue
          cafe(s * (W - 0.866), z, hotel || id % 2 === 0)
        }
    }
  } else {
    register(0, counterZ, Math.min(w * 0.66, 4.5))
    const sections = Math.max(1, Math.floor((d - 1.56) / 2.35))
    const span = (d - 1.68) / sections
    for (const s of sides) {
      for (let j = 0; j < sections; j++) {
        const z = -0.645 - (j + 0.5) * span
        const g = frame(s * (W - 0.275), z, (-s * Math.PI) / 2)
        if (clothes && j % 3 !== 2) rail(g, span - 0.083)
        else if (watch) {
          showcase(g, span - 0.098)
          g.box(0, 1.766, -0.214, span - 0.231, 0.922, 0.056, 0x63492f)
          g.box(0, 1.766, -0.172, span - 0.286, 0.875, 0.035, 0x372f29)
          g.put('light', 0, 2.109, -0.088, span - 0.291, 0.035, 0.085, bright)
          for (const y of [1.38, 1.74]) {
            g.put('metal', 0, y, -0.065, span - 0.27, 0.036, 0.266, gold)
            for (let i = -2; i <= 2; i++) {
              g.put('oval', (i * span) / 6, y + 0.166, -0.065, 0.173, 0.281, 0.142, white)
              g.put('metal', (i * span) / 6, y + 0.155, 0.014, 0.043, 0.066, 0.014, gold)
            }
          }
        } else if (type === 'laundry') {
          g.foot(span, 0.95)
          for (let i = 0; i < 3; i++)
            for (let k = 0; k < 2; k++) {
              const u = ((i - 1) * span) / 3
              g.box(u, 0.47 + k * 0.937, 0, span / 3 - 0.034, 0.918, 0.94, white)
              g.put('tube', u, 0.416 + k * 0.937, 0.483, 0.54, 0.078, 0.54, ink, 0, Math.PI / 2)
              g.box(u, 0.779 + k * 0.937, 0.48, 0.349, 0.088, 0.05, accent)
            }
        } else if (type === 'music') {
          for (let j = 0; j < 5; j++) {
            const u = span * (j - 2) * 0.2
            g.put('oval', u, 1.08, 0.05, 0.31, 0.35, 0.116, wood)
            g.put('oval', u, 1.28, 0.05, 0.24, 0.26, 0.114, wood)
            g.box(u, 1.6, 0.051, 0.053, 0.49, 0.065, ink)
            g.put('tube', u, 1.21, 0.118, 0.086, 0.01, 0.086, ink, 0, Math.PI / 2)
          }
        } else
          rack(g, span - 0.02, h < 2.42 ? 4 : 5, clothes ? 'gift' : name === 'Kawaii Kawaii' ? 'card' : type)
      }
    }
    if (circular) {
      for (let z = -2; z > counterZ + 1; z -= 2.15) {
        const g = frame(0.21, z)
        g.foot(0.976, 0.976)
        for (const [y, size] of [
          [0.109, 0.696],
          [0.784, 1.15],
          [1.11, 0.627],
        ])
          g.put('tube', 0, y, 0, size, 0.088, size, ink)
        g.put('tube', 0, 0.571, 0, 0.158, 1.094, 0.158, wood)
        for (let i = 0; i < 5; i++) hat(g, 0.367 * Math.cos(i * 1.257), 0.864, 0.367 * Math.sin(i * 1.257), i)
        hat(g, 0, 1.193, 0, 5)
      }
    } else if (!sidesOnly) {
      const pair = w >= 5.9 && (layout === 'pair' || store)
      const len = Math.min(d - 4.3, store ? 5.72 : socks ? 2.28 : 3.21)
      const offset = pair ? w * 0.205 : layout === 'island' ? 0 : side * (W - 1.419)
      const z = -len * 0.5 - (socks ? 2.39 : 1.495)
      for (const x of pair ? [-offset, offset] : [offset]) {
        const g = frame(x, z, Math.PI / 2)
        if (watch) showcase(g, len)
        else if (clothes) rail(g, len)
        else {
          for (const s of sides)
            rack(frame(x + 0.193 * s, z, (s * Math.PI) / 2), len, store ? 4 : socks ? 2 : 3)
          rack(frame(x, z + len / 2 + 0.205), 0.834, store ? 4 : socks ? 2 : 3)
        }
      }
    }
  }
  if (type === 'surf' && name !== 'O’NEILL' && name !== 'Hawaiian Casuals') {
    for (let j = 0; j < 2; j++) {
      const x = -W + 0.45 + j * 0.46
      put('oval', x, 1.107, -0.486, 0.463, 2.178, 0.151, color(j + 2), -0.082)
      box(x, 1.116, -0.409, 0.041, 2, 0.014, white, -0.082)
      frame(x, -0.49).foot(0.441, 0.171)
    }
  }
  if (type === 'juice' || type === 'coffee') {
    const x = -w * 0.258
    box(x, 1.235, counterZ, 0.735, 0.395, 0.489, ink)
    put('metal', x, 1.456, counterZ, 0.757, 0.062, 0.511, 0xb6babc)
    for (const s of sides) {
      put('tube', x + s * 0.179, 1.591, counterZ, 0.167, 0.222, 0.167, ink)
      put('tube', x + s * 0.179, 1.719, counterZ, 0.192, 0.034, 0.189, wood)
      put('tube', x + s * 0.15, 1.113, counterZ + 0.272, 0.125, 0.137, 0.119, white)
    }
    for (let j = 0; j < 6; j++) {
      const u = (j - 2.5) * 0.234
      put(
        'cone',
        u,
        1.186,
        counterZ + 0.286,
        0.191,
        0.285,
        0.168,
        [0xe49c2b, 0xa5b958, 0xa24359][j % 3],
        Math.PI,
      )
      put('tube', u, 1.324, counterZ + 0.286, 0.18, 0.019, 0.18, white)
      put('tube', u, 1.393, counterZ + 0.286, 0.014, 0.148, 0.014, ink, 0.13)
    }
    if (type === 'juice')
      for (const s of sides) {
        const g = frame(s * (W - 0.256), -d * 0.41, (-s * Math.PI) / 2)
        rack(g, d * 0.53, 4, 'bar')
      }
  }
  if (name === 'Häagen-Dazs') {
    for (let j = 0; j < 4; j++) {
      const z = -1.57 - j * (d - 2.58) * 0.25
      put('board', side * (W - 0.107), 1.954, z, 0.215, 0.803, 0.976, wood)
      for (let k = 0; k < 8; k++)
        box(side * (W - 0.225), 1.71 + 0.069 * k, z, 0.035, 0.022, 0.75 - 0.36 * Math.abs(Math.sin(k)), white)
    }
  }
  if (socks) {
    for (const z of [-d + 2.4, -d + 1.18]) {
      box(0, h - 0.133, z, w, 0.265, 0.346, accent)
      for (let j = -3; j <= 3; j++) put('spot', (j * w) / 8, h - 0.271, z, 0.088, 0.015, 0.088, bright)
    }
    for (const s of sides)
      for (let z = -0.42; z > -d; z -= 0.63)
        put('spot', s * (W - 0.15), h - 0.291, z, 0.079, 0.016, 0.079, bright)
    rack(frame(0, back + 0.52), w * 0.63, 4, 'sock')
  }
  if (name === 'AKELA JEWELRY') {
    box(0, 0.013, -0.494, 1.7, 0.021, 0.795, ink)
    frame(0, -2.71).foot(0.48, 0.48)
    put('cone', 0, 0.283, -2.71, 0.505, 0.552, 0.505, 0x433c37, Math.PI)
    for (let j = 0; j < 17; j++) {
      const a = j * 2.4
      put(
        'oval',
        0.212 * Math.sin(a),
        0.799 + 0.14 * Math.cos(j),
        -2.71 + 0.227 * Math.cos(a),
        0.174,
        0.649,
        0.098,
        j % 2 ? 0x477044 : 0x315632,
        0.89,
        0,
        a,
      )
    }
    for (let z = -0.48; z > -d; z -= 0.48)
      for (const s of sides) put('spot', s * (W - 0.56), h - 0.07, z, 0.083, 0.115, 0.083, bright)
  }
  if (name === 'O’NEILL' || name === 'Hawaiian Casuals' || name === 'Angels by the Sea') {
    const x = W * 0.553
    const z = -0.779
    frame(x, z).foot(0.85, 0.747)
    put('board', x, 0.109, z, 0.845, 0.207, 0.739, wood)
    put('tube', x, 0.557, z, 0.047, 0.722, 0.047, ink)
    put('oval', x, 1.409, z, 0.364, 0.697, 0.22, white)
    put('stock', x, 1.019, z, 0.326, 0.322, 0.223, 0xd17652)
    put('tube', x, 1.792, z, 0.121, 0.109, 0.121, 0xb19064)
    hat(frame(x, z), 0, 1.882, 0, 2)
    pendant(x - 0.264, z - 0.05)
  }
  if (name === 'Häagen-Dazs') {
    box(-W + 0.028, 1.32, -d * 0.47, 0.058, 2.64, d * 0.84, 0xc39673)
    put('tube', -W + 0.083, 1.795, -3.21, 0.849, 0.034, 0.849, bright, Math.PI / 2)
    put('tube', -W + 0.107, 1.795, -3.21, 0.79, 0.033, 0.79, 0xc39673, Math.PI / 2)
    for (let z = -1.7; z > -d + 2.3; z -= 1.54) {
      put('tube', -0.04, 0.465, z, 0.048, 0.931, 0.048, ink)
      put('tube', -0.04, 0.035, z, 0.303, 0.07, 0.303, ink)
      put('oval', -0.04, 0.941, z, 0.084, 0.082, 0.084, gold)
      if (z < -2) box(-0.04, 0.858, z + 0.772, 0.023, 0.084, 1.536, ink)
      frame(-0.04, z).foot(0.18, 0.18)
    }
  }
  return finish()
}
