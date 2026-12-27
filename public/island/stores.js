import { furnishAlo } from './alo.js'
import { furnishRolex } from './rolex.js'
import { furnishGems } from './gems.js'
import { furnishTudor } from './tudor.js'
import { wellnessFinishes, furnishWellness } from './wellness.js'
import { boutiqueFinishes, boutique } from './boutiques.js'

// Surveyed sightlines from the street. Preserve each existing shop aperture.
// Finishes match the room shader order: lining, ceiling, floor, warmth, boards.
const ivory = 0xfff1d9,
  oak = 0xc59661,
  tea = 0x673624,
  black = 0x242123,
  blue = 0x183e70
export const storeFinishes = {
  ...boutiqueFinishes,
  ...wellnessFinishes,
  alo: [0xfffcf7, 0xfffefc, 0xe3ddcf, 0.135, 1],
  'Hawaii’s Gold & Gems': [0xd6b896, 0xfff3d9, 0xb68e68, 0.71, 0],
  ROLEX: [0x443127, 0xfff9f0, 0xe9deca, 0.47, 1],
  TUDOR: [0xdedee2, 0x26232c, 0xb39d8c, 0.26, 0],
  'CHAPEL HATS': [0x94705c, black, 0x815741, 0.75, 1],
  'O’NEILL': [0xd6c3a9, 0x43362e, 0xb89367, 0.68, 1],
  'AKELA JEWELRY': [0xf2dcad, ivory, 0xd6bb94, 0.74, 0],
  'HI PARADISE': [0xf9e8ce, ivory, oak, 0.55, 1],
  'ABC STORES': [0xb98665, ivory, 0xd8c5aa, 0.54, 0],
  SEIKO: [0xefe6d6, 0xfff8ef, 0xdabc98, 0.41, 0],
  'Nā Hōkū': [0xe5bc7f, ivory, 0x473a34, 0.8, 0],
  'Rip Curl': [0x1e7984, black, 0xbfb7ae, 0.29, 0],
  'Best Hawaiian Ukulele': [0xe6dfcd, 0xb7b9bf, 0xd4b990, 0.41, 0],
  'Under the Koa Tree': [ivory, black, 0xae6130, 0.62, 1],
  'Blue Ginger': [0xf4dfc4, ivory, 0x935332, 0.7, 1],
  'Kuhio Gift Outlet': [oak, 0xf7ddaf, 0xb98955, 0.77, 1],
  'Kira x miffy': [0xffe3df, ivory, 0xd5a46a, 0.46, 1],
}
export function furnishStore({ name, returnView, h, spec: { width: w, depth: d } }, f) {
  const { frame, white, ink, gold, till, bounce, rack, rail, showcase, hat, color } = f
  const { box, put } = frame(),
    W = w / 2,
    B = -d,
    R = Math.PI / 2,
    S = [-1, 1]
  const wall = (side, z, offset = 0.34) => frame(side * (W - offset), z, -side * R)
  function slab(g, len, depth, y, shade) {
    g.foot(len, depth)
    g.put('board', 0, y * 0.48, 0, len - 0.08, y * 0.96, depth - 0.08, shade)
    g.box(0, y - 0.023, 0, len, 0.046, depth, shade)
  }
  function desk(x, z, l, c) {
    slab(frame(x, z), l, 0.84, 0.96, c)
    till(x, z, 0.96)
  }
  function lights(x, z, l) {
    box(x, h - 0.06, z, 0.055, 0.12, l, black)
    for (let j = 0; j < 5; j++) {
      const v = z + l * (j - 2) * 0.21
      put('tube', x, h - 0.178, v, 0.116, 0.177, 0.116, black)
      put('spot', x, h - 0.27, v, 0.099, 0.014, 0.099, ivory)
    }
  }
  function drum(x, z, r, y, c) {
    frame(x, z).foot(r * 1.65, r * 1.65)
    put('tube', x, y / 2, z, r * 1.34, y, r * 1.34, c)
    put('tube', x, y - 0.04, z, r * 2, 0.08, r * 2, c)
  }
  function plant(x, y, z) {
    put('cone', x, y + 0.16, z, 0.355, 0.32, 0.355, tea, Math.PI)
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4
      put(
        'oval',
        x + 0.173 * Math.sin(a),
        y + 0.47 + j * 0.018,
        z + 0.173 * Math.cos(a),
        0.115,
        0.596,
        0.074,
        j % 2 ? 0x638336 : 0x365426,
        0.74,
        0,
        a - R,
      )
    }
  }
  if (name === 'Hawaii’s Gold & Gems') return furnishGems({ ...f, W, B, h, returnView, wall, plant })
  if (name === 'alo') return furnishAlo({ ...f, h, plant })
  if (name === 'ROLEX') return furnishRolex({ ...f, W, B, h, plant, wall })
  if (name === 'TUDOR') return furnishTudor({ ...f, W, B, h, slab, plant, wall })
  if (Object.hasOwn(wellnessFinishes, name)) {
    furnishWellness(name, { ...f, W, B, h, slab, desk, lights, plant, wall })
    return
  }
  if (Object.hasOwn(boutiqueFinishes, name)) {
    boutique(name, { ...f, W, B, h, slab, desk, lights, drum, plant, wall })
    return
  }
  const logo = Math.min(2.86, w * 0.52)
  put('logo', 0, 2.34, B + 0.072, logo, 0.42, 0.09, white)
  if (name === 'CHAPEL HATS') {
    for (const s of S) {
      lights(s * 1.14, B / 2, d - 0.7)
      for (let j = 0; j < 3; j++) rack(wall(s, -1.43 - 2.29 * j), 2.24, 5, 'hat')
    }
    desk(0, B + 1.44, 2.6, tea)
    for (const [i, z] of [-1.98, -4.53].entries()) {
      drum(i ? 0.47 : -0.29, z, 0.81, 0.86, 0x875438)
      const x = i ? 0.47 : -0.29
      for (let m = 0; m < 16; m++) {
        const a = (m * Math.PI) / 8
        put(
          'board',
          x + 0.54 * Math.sin(a),
          0.39,
          z + 0.54 * Math.cos(a),
          0.201,
          0.77,
          0.04,
          m % 2 ? tea : 0x795335,
          0,
          0,
          a,
        )
      }
      for (let j = 0; j < 8; j++) {
        const a = (j * 2 * Math.PI) / 7,
          r = j === 7 ? 0 : 0.538
        for (let n = 0; n < (j === 7 ? 10 : 3 + (j % 4)); n++)
          hat(frame(), x + r * Math.sin(a), 0.88 + 0.061 * n, z + r * Math.cos(a), j + i + Math.floor(n / 3))
      }
    }
  } else if (name === 'SEIKO') {
    // Floating cove around the consultation lounge, with rounded corners.
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24
      put(
        'light',
        2.22 * Math.sin(a),
        h - 0.051,
        -6.46 + 3.81 * Math.cos(a),
        0.541,
        0.074,
        0.14,
        white,
        0,
        0,
        Math.atan2(3.81 * Math.sin(a), 2.22 * Math.cos(a)),
      )
    }
    box(0, 1.62, B + 0.009, 2.99, 2.45, 0.03, blue)
    for (const s of S) {
      const g = wall(s, -6.81, 0.31)
      slab(g, 5.93, 0.58, 0.8, 0xd6b88c)
      for (let j = -2; j <= 2; j++) {
        const u = j * 1.12
        g.box(u, 1.65, -0.217, 1.096, 1.47, 0.087, s === 1 && j === 0 ? blue : ivory)
        g.put('light', u, 2.32, -0.124, 1.03, 0.021, 0.109, ivory)
        for (let n = 0; n < 3; n++) {
          g.put('metal', u, 1.22 + 0.419 * n, -0.131, 0.064, 0.257, 0.055, gold)
          g.put('tube', u, 1.22 + 0.419 * n, -0.093, 0.107, 0.029, 0.107, ink, 0, R)
        }
        g.put('glass', u, 1.65, 0.006, 1.09, 1.46, 0.034, white)
      }
    }
    function chair(x, z, a, high, lounge = false) {
      const g = frame(x, z, a),
        y = high ? 0.73 : 0.49,
        c = 0x918b83
      g.foot(0.66, 0.66)
      if (!lounge) {
        for (const s of S) {
          for (const t of S) g.box(0.232 * s, y / 2, 0.212 * t, 0.046, y, 0.046, black, 0, t * 0.075)
          if (high) g.box(0, 0.26, 0.21 * s, 0.48, 0.024, 0.024, gold)
        }
        g.put('oval', 0, y, 0, 0.638, 0.158, 0.591, c)
        g.put('oval', 0, y + 0.171, -0.237, 0.648, 0.437, 0.155, c, 0, -0.22)
        return
      }
      g.put('tube', 0, y * 0.5, 0, 0.102, y, 0.102, black)
      g.put('tube', 0, 0.045, 0, 0.58, 0.07, 0.58, black)
      g.put('oval', 0, y, 0, 0.77, 0.22, 0.69, c)
      for (let j = -2; j <= 2; j++) {
        const t = j * 0.56
        g.put(
          'oval',
          0.319 * Math.sin(t),
          y + 0.22,
          -0.29 * Math.cos(t),
          0.397,
          0.55 - Math.abs(j) * 0.11,
          0.155,
          c,
          0,
          -0.12,
          -t,
        )
      }
    }
    for (const [x, z, a, y] of [
      [-1.99, -6.55, R, 1.12],
      [0, B + 1.36, 0, 0.83],
    ]) {
      const g = frame(x, z, a)
      g.foot(2.96, 0.82)
      g.put('board', 0, y - 0.073, 0, 2.96, 0.146, 0.82, 0xe4c795)
      for (const s of S) {
        for (const t of S) g.put('metal', s * 1.41, y / 2, t * 0.349, 0.065, y, 0.065, 0x916d47)
        chair(
          x + s * 0.69 * Math.cos(a) + 0.813 * Math.sin(a),
          z - s * 0.69 * Math.sin(a) + 0.813 * Math.cos(a),
          a + Math.PI,
          y > 1,
        )
      }
      g.put('glass', 0.26, y + 0.14, 0, 1.53, 0.28, 0.62, white)
    }
    plant(-1.99, 1.12, -5.47)
    for (const s of S) {
      box(-1.99 + s * 0.084, 1.745, -5.47, 0.012, 0.788, 0.012, 0x3e5132, -s * 0.212)
      for (let j = 0; j < 5; j++) {
        const x = -1.99 + s * (0.162 + 0.071 * j),
          y = 2.115 - 0.013 * j * j
        for (let i = 0; i < 5; i++) {
          const a = i * 1.257
          put(
            'oval',
            x + 0.045 * Math.sin(a),
            y + 0.045 * Math.cos(a),
            -5.467,
            0.074,
            0.101,
            0.028,
            j % 2 ? 0xb32878 : 0xe984af,
            -a,
          )
        }
      }
    }
    put('board', -2.379, 1.15, B + 0.053, 1.328, 2.3, 0.095, 0xc6a681)
    box(-1.906, 1.03, B + 0.114, 0.049, 0.276, 0.063, gold)
    put('light', 0, 2.917, B + 0.215, 3.201, 0.018, 0.11, ivory)

    put('tube', 1.381, 0.009, -6.71, 2.78, 0.017, 3.54, 0x686059)
    frame(1.381, -6.71).foot(0.93, 0.93)
    put('tube', 1.381, 0.5, -6.71, 1.02, 0.053, 1.02, ivory)
    for (let j = 0; j < 4; j++)
      put('metal', 1.381, 0.249, -6.71, 0.024, 0.629, 0.024, 0xab9b83, 0.711, 0, j * R)
    for (const s of S) chair(1.381 + s * 0.22, -6.71 + s * 1.17, s === 1 ? 3.48 : 0.24, false, true)
    bounce(0, 2, B + 1, 1.09)
    // The first sales island is an elliptical band of curved vitrines.
    // Keep an open aisle left of the case, as viewed from the entrance.
    const cx = 1.29,
      cz = -2.27
    put('tube', cx, 0.009, cz, 2.981, 0.018, 2.763, 0xb3aea5)
    for (let j = 0; j < 24; j++) {
      const t = (j * Math.PI) / 12
      const g = frame(
        cx + 0.817 * Math.sin(t),
        cz + 0.686 * Math.cos(t),
        Math.atan2(0.686 * Math.sin(t), 0.817 * Math.cos(t)),
      )
      const l = 0.211 + 0.035 * Math.cos(t) ** 2
      g.foot(l, 0.427)
      g.put('metal', 0, 0.051, 0, l, 0.041, 0.133, 0x998f7d)
      if (j % 3 === 0) g.put('metal', 0, 0.336, 0, 0.039, 0.61, 0.069, 0x998f7d)
      g.put('board', 0, 0.682, 0, l, 0.298, 0.404, 0xe3c899)
      g.put('light', 0, 0.844, 0, l, 0.018, 0.356, ivory)
      g.put('glass', 0, 1.007, 0.195, l, 0.325, 0.016, white)
      g.put('glass', 0, 1.173, 0, l, 0.018, 0.412, white)
      g.put('metal', 0, 1.176, 0.198, l, 0.012, 0.018, 0x86afa6)
      g.box(0, 0.944, -0.179, l, 0.217, 0.021, ivory)
      if (j % 2 === 0) {
        g.box(0, 0.905, 0, 0.16, 0.091, 0.19, ivory)
        g.put('metal', 0, 0.968, 0, 0.043, 0.023, 0.147, j % 4 ? ink : gold)
        g.put('tube', 0, 0.985, 0, 0.076, 0.021, 0.076, blue)
      }
    }
    for (const s of S) {
      const g = wall(s, -2.114, 0.349)
      slab(g, 2.32, 0.569, 0.754, 0xdabe95)
      g.put('glass', 0, 0.939, 0, 2.29, 0.371, 0.556, white)
      g.put('light', 0, 0.762, 0, 2.241, 0.015, 0.516, ivory)
      for (let j = -3; j <= 3; j++) {
        g.box(j * 0.294, 0.823, 0, 0.225, 0.106, 0.278, ivory)
        g.put('metal', j * 0.294, 0.887, 0, 0.041, 0.026, 0.181, j % 2 ? gold : ink)
        g.put('tube', j * 0.294, 0.906, 0, 0.068, 0.023, 0.068, blue)
      }
      if (s === -1) {
        g.box(0, 1.438, -0.297, 2.483, 2.875, 0.082, blue)
        g.put('metal', 0, 1.892, -0.229, 1.702, 1.097, 0.08, ink)
        g.box(0, 1.892, -0.174, 1.599, 0.991, 0.036, 0x49629a)
        g.put('tube', 0, 1.892, -0.131, 0.72, 0.051, 0.72, gold, 0, R)
        g.put('tube', 0, 1.892, -0.086, 0.68, 0.047, 0.68, blue, 0, R)
        for (let j = 0; j < 12; j++) {
          const t = (j * Math.PI) / 6
          g.box(0.29 * Math.sin(t), 1.892 + 0.29 * Math.cos(t), -0.05, 0.014, 0.058, 0.012, white, -t)
        }
        g.box(0.084, 1.979, -0.029, 0.013, 0.254, 0.012, white, -0.77)
        g.box(-0.058, 1.945, -0.029, 0.018, 0.162, 0.012, white, 0.84)
      }
    }
    bounce(cx, 1.81, cz, 1.04)
  } else if (name === 'AKELA JEWELRY' || name === 'Nā Hōkū') {
    const small = name === 'AKELA JEWELRY'
    for (const s of S) {
      const g = wall(s, -1.84, 0.421)
      showcase(g, 1.46)
      g.put('glass', 0, 1.67, 0, 1.45, 1.02, 0.53, white)
      g.put('light', 0, 2.18, 0, 1.43, 0.035, 0.44, ivory)
      for (let i = -1; i <= 1; i++) {
        g.put('oval', i * 0.431, 1.412, 0, 0.31, 0.497, 0.17, ivory)
        for (let j = -4; j <= 4; j++)
          g.put('metal', i * 0.431 + 0.029 * j, 1.375 + j * j * 0.011, 0.086, 0.021, 0.035, 0.018, gold)
      }
    }
    if (small) {
      drum(0.26, -3.47, 0.302, 0.31, tea)
      plant(0.26, 0.31, -3.47)
      showcase(wall(-1, -4.99, 0.48), 2.42)
      showcase(frame(0.04, B + 1.22), 2.93)
      for (const s of S) put('light', s * 1.32, h - 0.117, B / 2, 0.046, 0.067, d - 0.8, ivory)
    } else {
      for (const s of S) {
        for (let j = 0; j < 5; j++) {
          const z = -1.72 - j * 1.27
          put('board', s * (W - 0.093), 1.39, z, 0.166, 2.78, 0.107, tea)
          put('oval', s * (W - 0.282), 2.08, z, 0.205, 0.356, 0.205, 0xbc360d)
          put('spot', s * (W - 0.282), 1.94, z, 0.152, 0.085, 0.152, 0xffad43)
        }
        showcase(wall(s, -4.82, 0.83), 4.14)
      }
      if (W < 4) {
        // The L101 jewellery bay has a narrower central aisle.
        for (let j = -2; j <= 2; j++) {
          const a = j * 0.524
          showcase(frame(0.666 + 1.1 * Math.sin(a), -3.931 + 1.1 * Math.cos(a), a), 0.542)
        }
        showcase(frame(-0.82, B + 1.44), 3.44)
        return
      }
      for (let j = -3; j <= 3; j++) {
        const a = j * 0.429
        showcase(frame(1.86 + 1.33 * Math.sin(a), -3.63 + 1.33 * Math.cos(a), a), 0.602)
      }
      showcase(frame(-1.37, B + 1.44), 3.44)
    }
  } else if (name === 'HI PARADISE') {
    for (const s of S) for (let j = 0; j < 2; j++) rack(wall(s, -1.967 - j * 2.39), 2.334, 5, 'bag')
    rack(frame(1.08, -0.424), 1.28, 5, 'bag')
    desk(0.31, B + 1.32, 1.99, oak)
  } else if (name === 'ABC STORES') {
    for (const s of S) {
      rail(wall(s, -1.73, 0.51), 2.77)
      for (let j = 0; j < 2; j++) rack(wall(s, -5.03 - j * 3.26), 3.17, 5, 'market')
      lights(2 * s, -5.3, 9)
      for (const x of [1.16, 3.54])
        for (const t of S) rack(frame(x * s + t * 0.207, -5.96, t * R), 4.65, 4, 'market')
    }
    desk(-0.25, -2.72, 2.17, 0x886545)
    for (let j = -1; j <= 1; j++) rack(frame(j * 3.43, B + 0.32), 3.39, 5, 'market')
    const g = frame(4.45, -1.08)
    slab(g, 1.67, 0.48, 2.07, ivory)
    for (let i = -3; i <= 3; i++)
      for (let j = 0; j < 10; j++) {
        const y = 0.52 + j * 0.146
        g.box(i * 0.212, y, 0.247, 0.145, 0.015, 0.026, black)
        for (const s of S)
          g.put('oval', i * 0.212 + s * 0.048, y, 0.263, 0.085, 0.059, 0.025, j % 3 ? black : 0x425664)
      }
  } else if (name === 'Best Hawaiian Ukulele') {
    function uke(g, x, y, j) {
      const c = [0x964521, 0x49251c, 0xd78233, 0x713321, 0x196984][j % 5]
      for (const [off, width] of [
        [0, 0.235],
        [0.128, 0.177],
      ]) {
        g.put('oval', x, y + off, 0.032, width, width * 0.944, 0.116, ivory)
        g.put('oval', x, y + off, 0.043, width * 0.981, width * 0.93, 0.117, c)
      }
      g.put('tube', x, y + 0.103, 0.104, 0.071, 0.009, 0.071, black, 0, R)
      g.box(x, y + 0.301, 0.087, 0.046, 0.338, 0.044, tea)
      g.box(x, y + 0.505, 0.082, 0.066, 0.107, 0.044, c)
      g.box(x, y - 0.029, 0.102, 0.097, 0.02, 0.017, black)
      for (const s of S) {
        g.box(x + s * 0.01, y + 0.223, 0.115, 0.003, 0.497, 0.005, ivory)
        for (const n of S) g.put('metal', x + s * 0.042, y + 0.503 + n * 0.03, 0.085, 0.027, 0.014, 0.018, gold)
      }
    }
    for (const s of [-1, 0, 1]) {
      const g = s ? wall(s, -4.1, 0.194) : frame(0, B + 0.17)
      for (let i = 0; i < 2; i++) {
        g.put('board', 0, 0.973 + i * 0.88, 0, 6.79, 0.112, 0.062, tea)
        for (let j = 0; j < 18; j++) uke(g, (j - 8.5) * 0.369, 0.667 + i * 0.88, j + i)
      }
    }
    for (const s of S) {
      const g = frame(s * 1.806, -2.72, s * 0.071)
      slab(g, 2.29, 0.814, 0.84, tea)
      for (let j = 0; j < 7; j++) uke(g, (j - 3) * 0.31, 0.966, j * 3)
      lights(s * 1.9, -4, 7)
    }
    desk(0.61, B + 1.75, 2.94, black)
  } else if (name === 'Under the Koa Tree') {
    box(0, h / 2, B + 0.008, w, h, 0.028, black)
    for (const s of S) {
      const g = wall(s, B / 2, 0.099)
      for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * 0.849
        for (let j = 0; j < 3; j++) {
          const y = 0.799 + 0.716 * j + 0.105 * Math.sin(i),
            l = 0.54 + 0.19 * Math.sin(i + j)
          g.box(x, y, 0, l, 0.552, 0.074, j % 2 ? tea : gold)
          g.box(x, y, 0.045, l - 0.053, 0.499, 0.021, ivory)
          g.put('stock', x, y, 0.06, l - 0.142, 0.412, 0.013, color(i + 2 * j + (s + 1)))
        }
      }
      lights(s * 2.77, B / 2, d - 0.74)
      for (let i = 0; i < 4; i++) {
        const m = frame(s * (i % 2 ? 2.67 : 1.49), -1.56 - i * 1.52)
        slab(m, 1.166, 0.566, 0.838, white)
        for (let j = -1; j <= 1; j++) {
          m.box(j * 0.327, 1.073, 0, 0.299, 0.445, 0.055, tea)
          m.put('stock', j * 0.327, 1.073, 0.032, 0.269, 0.413, 0.019, color(4 + i + j))
        }
      }
    }
    desk(-0.61, B + 1.439, 3.49, tea)
  } else if (name === 'Kira x miffy') {
    // Generic soft merchandise in colour groups.
    const pastel = [0xffe1e0, 0xffbf6e, 0xffedbe, 0x99c5ce, 0xf9f4ec]
    function plush(g, x, y, z, i) {
      const c = pastel[i % 5]
      g.put('oval', x, y + 0.13, z, 0.224, 0.269, 0.182, c)
      g.put('oval', x, y + 0.288, z, 0.267, 0.212, 0.201, c)
      for (const s of S) {
        g.put('oval', x + s * 0.08, y + 0.377, z, 0.083, 0.083, 0.082, c)
        g.put('oval', x + s * 0.087, y + 0.035, z + 0.068, 0.097, 0.078, 0.098, c)
      }
    }
    for (const s of S) {
      const g = wall(s, -3.66, 0.417)
      slab(g, 6.52, 0.648, 0.69, white)
      for (let j = 0; j < 3; j++) {
        g.box(0, 0.704 + 0.532 * j, 0, 6.47, 0.04, 0.47, ivory)
        g.put('light', 0, 0.675 + 0.532 * j, 0.186, 6.43, 0.018, 0.038, ivory)
        for (let i = 0; i < 18; i++)
          plush(g, (i - 8.5) * 0.347, 0.724 + 0.532 * j, 0.023, Math.floor(i / 3) + j)
      }
    }
    put('tube', 2.41, 0.012, -1.38, 2.14, 0.02, 2.14, 0x6a8a42)
    for (const [x, z] of [
      [2.41, -1.38],
      [0.26, -3.61],
    ]) {
      drum(x, z, 0.792, 0.57, white)
      for (let i = 0; i < 3; i++) {
        const r = 0.64 - i * 0.159,
          y = 0.57 + i * 0.439
        put('tube', x, y + 0.207, z, r * 1.24, 0.415, r * 1.24, ivory)
        put('tube', x, y + 0.424, z, 2 * r, 0.031, 2 * r, white)
        for (let j = 0; j < 10 - i * 2; j++) {
          const a = (j * Math.PI * 2) / (10 - i * 2)
          plush(frame(), x + r * Math.sin(a), y, z + r * Math.cos(a), j)
        }
      }
    }
    desk(-0.68, B + 1.29, 2.54, white)
  } else {
    const beach = name === 'O’NEILL',
      ginger = name === 'Blue Ginger',
      outlet = name === 'Kuhio Gift Outlet'
    function form(x, z, y, c, dress) {
      const g = frame(x, z)
      if (!y) {
        g.foot(0.63, 0.538)
        g.put('board', 0, 0.069, 0, 0.63, 0.138, 0.538, oak)
        for (const s of S) g.put('oval', s * 0.101, 0.594, 0, 0.168, 0.979, 0.171, ivory)
      } else g.box(0, y + (dress ? 0.611 : 0.734), -0.144, 0.588, 0.057, 0.716, oak)
      g.put('tube', 0, y + 1.671, 0, 0.124, 0.183, 0.121, ivory)
      g.put('oval', 0, y + 1.482, 0, 0.541, 0.35, 0.308, c)
      g.put('stock', 0, y + 1.277, 0, 0.417, 0.471, 0.271, c)
      if (dress) g.put('cone', 0, y + 0.916, 0, 0.66, 0.571, 0.46, c)
      else for (const s of S) g.box(s * 0.122, y + 0.943, 0, 0.236, 0.378, 0.305, c, 0, s * 0.086)
    }
    for (const s of S) {
      lights(s * W * 0.6, B / 2, d - 0.79)
      for (let j = 0; j < 3; j++) {
        const l = (d - 2.24) / 3,
          g = wall(s, -1.38 - (j + 0.5) * l, 0.445)
        if (beach && s < 0) {
          g.foot(l, 0.29)
          for (let i = 0; i < 2; i++) {
            g.put('metal', 0, 0.992 + i, 0, l, 0.044, 0.05, gold)
            for (let k = 0; k < 5; k++) {
              const x = (k - 2) * l * 0.193
              g.box(x, 0.911 + i, 0, 0.305, 0.129, 0.133, ink)
              for (const t of S)
                g.put('stock', x + t * 0.085, 0.657 + i, 0.012, 0.169, 0.455, 0.131, color(k + i))
            }
          }
        } else rail(g, l - 0.068)
      }
    }
    if (outlet) {
      for (let j = -4; j <= 4; j++) if (j !== 0) form(j * 0.751, B + 0.482, 1.238, color(j + 5), true)
      rail(frame(-1.94, -1.778), 2.59)
      rail(frame(1.94, -1.778), 2.59)
      for (let j = 0; j < 5; j++) hat(frame(), 1.19, 1.932 + 0.069 * j, -1.778, j)
    } else {
      for (const s of S) {
        if (ginger && s < 0) {
          rail(frame(-2.12, -4.19, R), 2.59)
          rail(frame(-1.97, -6.9, 0.31), 2.24)
          continue
        }
        const x = ginger ? 2.69 : s * (beach ? 1.22 : 2.33)
        form(x, -1.65, 0, ginger ? 0xcb3f79 : s === 1 ? 0x65abad : black, ginger || (beach && s === 1))
        if (ginger) {
          for (let j = 0; j < 7; j++) box(x + (j - 3) * 0.274, 1.51, -2.042, 0.113, 3.02, 0.16, ivory)
          put('stock', x, 2.429, -1.59, 2.46, 0.622, 0.074, blue)
        }
        const g = frame(s * W * 0.445, -3.66, R)
        slab(g, 2.04, 0.895, 0.804, tea)
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 4 + (i % 3); j++)
            g.put(
              'stock',
              (i - 2) * 0.383,
              0.84 + j * 0.071,
              0,
              0.355,
              0.068,
              0.51,
              color(i + Math.floor(j / 3)),
            )
      }
    }
    if (beach) {
      for (const z of [-2.684, -4.79, -6.886]) {
        put('tube', 0.651, h - 0.221, z, 0.022, 0.442, 0.022, ink)
        for (let j = 0; j < 7; j++)
          put('tube', 0.651, h - 0.526 + 0.054 * j, z, 0.617 - j * j * 0.009, 0.049, 0.617 - j * j * 0.009, oak)
        put('spot', 0.651, h - 0.565, z, 0.434, 0.064, 0.434, ivory)
        bounce(0.651, h - 0.668, z, 0.937)
      }
    }
    if (!outlet)
      for (const s of S) {
        const x = s * (W - 0.995)
        put('board', x, 1.39, B + 0.096, 1.47, 2.78, 0.17, tea)
        form(x, B + 0.364, 0.533, color(s + 3), ginger || outlet)
        if (!beach && !outlet) rail(frame(s * 2.68, B + 2.54, s * 0.19), 1.68)
      }
    if (beach) {
      plant(0.61, 0, -2.26)
      frame(0.61, -2.26).foot(0.4, 0.4)
    }
    if (outlet) for (const s of S) rail(frame(s * 2.184, -4.129, R), 2.11)
    desk(0, B + 1.691, 2.775, tea)
  }
}
