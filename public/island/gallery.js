import { plazaFloor, plazaShop } from './plazaShop.js'
import { components } from './fixtures.js'
import { flight } from './galleryLevels.js'

const R = Math.PI / 2,
  S = [-1, 1],
  cream = 0xfff4df,
  brass = 0xc79d58,
  dark = 0x2a2221,
  honey = 0xc58d5b,
  chalk = 0xf7f7fa
export const galleryFinishes = {
  'H&M': [0xebe8e3, 0xfafafa, 0xbfb6a9, 0.21, 4],
  FENDI: [0xeadbc5, 0xfff9f2, 0xd6c8b4, 0.31, 1],
  MONCLER: [0xf4e6ce, 0xae724b, 0xb8ada2, 0.49, 1],
  BALENCIAGA: [0x717078, 0x394147, 0xbfbfc5, 0.06, 1],
}
export function furnishGallery(room, assets) {
  const lower = level(room, assets, false)
  if (!room.spec.split) return lower
  const top = { ...room, lift: room.h + flight.slab }
  const upper = level(top, assets, true)
  room.upperObstacles = top.obstacles
  upper.scene.position.y = top.lift
  upper.scene.visible = false
  lower.scene.add(upper.scene)
  return {
    scene: lower.scene,
    upstairs: upper.scene,
    lighting() {
      lower.lighting()
      upper.lighting()
    },
    dispose() {
      lower.dispose()
      upper.dispose()
    },
  }
}
function level(room, assets, up) {
  const {
    name,
    h,
    spec: { width: w, depth: d, split },
  } = room
  const finish = galleryFinishes[name],
    [wall, ceiling, floor] = finish
  const { frame, finish: build, bounce } = components(room, assets, finish)
  const { put, box } = frame(),
    W = w / 2,
    B = -d
  const { start, end, width, slab } = flight
  const edge = W - width,
    mid = W - width / 2,
    rise = h + slab
  const fendi = name === 'FENDI',
    ski = name === 'MONCLER'
  const side = (s, z, inset = 0.34) => frame(s * (W - inset), z, -s * R)
  function barrier(x, z, l, b, y, H, tone) {
    frame(x, z).foot(l, b)
    box(x, y, z, l, H, b, tone)
  }
  function deck(y, part, tone) {
    if (!split || (up ? y > 0 : y < 0)) {
      put(part, 0, y, B / 2, w + 0.02, slab / 2, d, tone)
      return
    }
    if (name === 'H&M') return plazaFloor(put, w, d, y, part, tone, slab)
    // Three contiguous slabs leave a real opening above the full stair run.
    put(part, -width / 2, y, B / 2, w - width, slab / 2, d, tone)
    put(part, mid, y, -start / 2, width, slab / 2, start, tone)
    put(part, mid, y, (B - end) / 2, width, slab / 2, d - end, tone)
  }
  const pinkCarpet = up && name === 'BALENCIAGA'
  deck(-slab / 4, pinkCarpet ? 'fabric' : 'floor', pinkCarpet ? 0xe00069 : floor)
  deck(h + slab / 4, 'box', ceiling)
  for (const s of S) put('lining', s * (W + 0.035), h / 2, B / 2, 0.07, h + slab, d, wall)
  put('lining', 0, h / 2, B - 0.035, w, h + slab, 0.07, wall)
  if (up) {
    box(0, h / 2, 0.036, w, h, 0.072, dark)
    if (name !== 'H&M') {
      put('menu', mid, 1.587, B + 0.02, 1.58, 0.56, 0.039, cream)
      for (const t of S) box(mid + t * 0.822, 1.587, B + 0.021, 0.024, 0.616, 0.06, fendi ? brass : dark)
      for (const t of S) put('light', mid, 1.587 + t * 0.305, B + 0.051, 1.667, 0.015, 0.03, cream)
    }
    for (const s of [-2, -1, 0, 1, 2])
      put('frost', (s * w) / 5, h / 2, -0.02, w / 5 - 0.084, h - 0.19, 0.025, 0xb4d2e1)
    if (name !== 'H&M') {
      barrier(edge, -(start + end) / 2, 0.115, end - start, 0.58, 1.16, wall)
      barrier(mid, -start, width, 0.11, 0.58, 1.16, wall)
      box(edge, 1.16, -(start + end) / 2, 0.141, 0.06, end - start, dark)
      box(mid, 1.16, -start, width, 0.06, 0.126, dark)
      box(mid, -slab / 2, -start + 0.045, width, slab, 0.09, wall)
    }
  } else if (split && name !== 'H&M') {
    barrier(edge, (B - start) / 2, 0.125, d - start, rise / 2, rise, wall)
    const count = 21,
      tread = (end - start) / count
    for (let i = 0; i < count; i++) {
      const z = -start - (i + 0.5) * tread,
        y = ((i + 1) * rise) / count
      box(mid, y / 2, z, width, y, tread + 0.002, fendi ? 0xd2b89f : 0x707377)
      box(mid, y - 0.013, z, width, 0.026, tread, fendi ? cream : 0xbebec2)
      box(edge + 0.071, h / 2, z, 0.019, h, tread - 0.018, i % 4 === 0 && fendi ? 0x96382d : wall)
      if (i % 3 === 0) put('light', edge + 0.079, y + 0.12, z, 0.018, 0.039, 0.154, cream)
    }
    box(mid, h / 2, (B - end) / 2, width, h, d - end, wall)
    const angle = Math.atan2(rise, end - start)
    for (const s of S)
      put(
        'metal',
        mid + s * (width / 2 - 0.116),
        rise / 2 + 0.91,
        -(start + end) / 2,
        0.046,
        0.049,
        Math.hypot(rise, end - start),
        fendi ? brass : dark,
        0,
        angle,
      )
  }
  function bag(g, x, y, z, i) {
    const shade = (
      fendi ? [dark, 0xa16040, 0x706253, cream, 0x395473] : [dark, 0xde4868, cream, 0xb49475, 0x56bc93]
    )[i % 5]
    const H = 0.177 + 0.034 * (i % 3)
    const length = 0.264 + 0.027 * (i % 4)
    g.put('ring', x, y + H, z, 0.155, 0.161, 0.18, shade)
    g.put('upholstery', x, y + H / 2, z, length, H, 0.129, shade)
    g.box(x, y + H * 0.737, z + 0.063, length * 0.89, H * 0.41, 0.024, shade)
    g.put('metal', x, y + H * 0.5, z + 0.084, 0.048, 0.029, 0.015, fendi ? brass : cream)
  }
  function shelves(g, l, rows, kind) {
    g.foot(l, 0.584)
    g.put('lining', 0, 1.39, -0.24, l, 2.78, 0.063, ski ? 0x473632 : wall)
    if (ski || fendi) g.box(0, 1.391, -0.282, l, 2.782, 0.054, ski ? dark : wall)
    for (const s of S) g.box(s * (l / 2 - 0.03), 1.32, 0, 0.06, 2.64, 0.53, ski ? dark : chalk)
    for (let j = 0; j < rows; j++) {
      const y = 0.264 + (j * 2.24) / rows,
        n = Math.floor(l / (kind === 'glasses' ? 0.357 : 0.592))
      g.box(0, y, 0, l, 0.045, 0.498, ski ? dark : cream)
      g.put('light', 0, y - 0.018, 0.216, l - 0.06, 0.018, 0.025, chalk)
      for (let k = 0; k < n; k++) {
        const x = ((k + 0.5) / n - 0.5) * l
        if (kind === 'glasses') {
          g.put('metal', x, y + 0.067, 0.162, 0.17, 0.012, 0.022, brass)
          for (const s of S)
            g.put('oval', x + s * 0.047, y + 0.061, 0.167, 0.082, 0.062, 0.025, (k + j) % 2 ? dark : 0x635042)
        } else if (kind === 'shoes') {
          g.put('upholstery', x, y + 0.075, 0.062, 0.296, 0.091, 0.129, cream)
          g.put('oval', x + 0.034, y + 0.144, 0.062, 0.243, 0.125, 0.123, (j + k) % 2 ? dark : honey)
        } else bag(g, x, y + 0.022, 0.061, j * 7 + k * 3 + Math.round(l))
      }
    }
  }
  function clothes(g, len, n, padded = false) {
    g.foot(len, 0.68)
    g.put('metal', 0, 2.047, 0, len, 0.035, 0.035, dark)
    for (const s of S) g.put('metal', s * (len / 2 - 0.037), 1.031, 0, 0.038, 2.062, 0.039, dark)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * len
      const c = (
        padded ? [dark, 0xf1b735, cream, 0x935444, 0x3d424b] : [dark, 0x36583b, cream, 0xb2492c, 0x557099]
      )[i % 5]
      g.put('metal', x, 1.962, 0, 0.015, 0.17, 0.018, brass)
      g.put('upholstery', x, 1.381, 0, 0.151, 0.928, 0.465, c, 0, 0, 0.2)
      for (const s of S) g.put('upholstery', x, 1.433, 0.259 * s, 0.152, 0.799, 0.146, c, 0, s * 0.104, 0.2)
      g.box(x + 0.083, 1.35, 0.344, 0.055, 0.05, 0.02, brass)
      if (padded)
        for (let j = 0; j < 6; j++)
          g.put('upholstery', x, 1.012 + j * 0.147, 0, 0.209, 0.152, 0.49, c, 0, 0, 0.2)
    }
  }
  function casework(x, z, len, c) {
    const g = frame(x, z, R)
    g.foot(len, 0.87)
    for (const s of S) {
      g.put('tube', s * (len / 2 - 0.249), 0.13, 0, 0.236, 0.26, 0.231, ski ? dark : brass)
      g.put('board', s * (len / 2 - 0.054), 0.656, 0, 0.108, 0.883, 0.853, c)
      g.put('metal', 0, 1.087, 0.421 * s, len, 0.028, 0.023, c)
    }
    g.put('board', 0, 0.425, 0, len, 0.448, 0.853, c)
    g.put('glass', 0, 0.874, 0, len - 0.173, 0.45, 0.846, chalk)
    g.put('light', 0, 1.054, 0.382, len - 0.21, 0.018, 0.026, cream)
    for (let i = -2; i <= 2; i++) {
      const a = i * len * 0.171
      g.box(a, 0.682, 0, len * 0.156, 0.059, 0.527, i % 2 ? cream : dark)
      for (const t of S) g.put('ring', a, 0.724, 0.118 * t, 0.144, 0.138, 0.247, brass, 0, R)
    }
  }
  function leaves(x, y, z) {
    put('cone', x, y + 0.173, z, 0.324, 0.345, 0.321, 0x26584c)
    for (let j = 0; j < 16; j++) {
      let a = j * 2.4
      const span = 0.153 + 0.09 * Math.cos(a * 4)
      put(
        'oval',
        x + span * Math.sin(a),
        y + 0.587 + 0.08 * Math.sin(3 * a),
        z + span * Math.cos(a),
        0.102,
        0.756,
        0.033,
        j % 2 ? 0x528336 : 0x22613e,
        0,
        0.37 + span,
        a,
      )
    }
  }
  function track(x, z, l) {
    box(x, h - 0.052, z, 0.039, 0.079, l, ski ? dark : chalk)
    for (let j = -3; j <= 3; j++) {
      const v = z + j * l * 0.14
      put('tube', x, h - 0.146, v, 0.106, 0.118, 0.106, cream)
      put('spot', x, h - 0.21, v, 0.093, 0.018, 0.093, chalk)
    }
  }
  if (name === 'H&M') {
    plazaShop({ frame, w, h, d, rise, up, track, bounce })
  } else if (fendi) {
    for (const x of [-3.45, -0.7, 2.1]) track(x, B / 2, d - 0.46)
    if (!up) {
      put('fabric', 0, 0.009, -3.472, 5.47, 0.014, 5.762, 0x786b4b)
      for (const s of S) casework(1.694 * s, -4.601, 4.28, honey)
      for (let i = -7; i <= 7; i++) box(i * 0.171, 0.018, -3.48, 0.016, 0.004, 5.73, 0xe1ba7b)
      for (let j = 0; j < 27; j++) box(0, 0.019, -0.75 - j * 0.21, 2.49, 0.004, 0.015, 0xead6b0)
      shelves(side(-1, -4.33, 0.96), 6.76, 8, 'glasses')
      shelves(side(1, -2.1), 3.486, 4)
      shelves(frame(edge - 0.453, -6.2, -R), 3.918, 4)
      clothes(frame(1.85, -10.7), 2.748, 11)
      clothes(side(-1, -9.1, 0.526), 4.94, 18)
      barrier(1.28, -7.992, 0.789, 0.725, h / 2, h, cream)
      for (const y of [1.441, 2.278]) box(1.28, y, -7.611, 0.614, 0.669, 0.04, 0x557499)
      barrier(-1.54, -9.759, 1.529, 0.861, 0.22, 0.44, cream)
      leaves(-1.54, 0.44, -9.759)
      put('logo', -1.11, 2.259, B + 0.063, 2.22, 0.502, 0.096, chalk)
    } else {
      shelves(side(-1, -4.66), 6.863, 4, 'shoes')
      clothes(frame(-0.39, -1.21), 4.887, 18)
      put('fabric', -0.58, 0.012, -6.65, 6.463, 0.019, 5.82, 0xc3ad91)
      const couch = frame(-0.66, -5.41)
      couch.foot(3.08, 0.977)
      couch.put('upholstery', 0, 0.35, 0, 3.08, 0.403, 0.97, cream)
      for (let i = -1; i <= 1; i++) couch.put('upholstery', i, 0.746, 0.392, 0.973, 0.677, 0.219, cream)
      for (const x of [-2.99, 1.61]) {
        const seat = frame(x, -6.18, x > 0 ? -1 : 1)
        seat.foot(0.798, 0.72)
        seat.put('upholstery', 0, 0.342, 0, 0.782, 0.341, 0.709, cream)
        seat.put('board', 0, 0.623, -0.322, 0.833, 0.641, 0.092, honey)
        for (const t of S) seat.put('board', t * 0.39, 0.381, 0, 0.055, 0.627, 0.685, honey)
      }
      for (const x of [-2.55, 0.41]) {
        const g = frame(x, -7.72)
        g.foot(1.215, 1.215)
        for (let j = -1; j <= 1; j++) g.put('tube', j * 0.239, 0.38, 0, 0.232, 0.76, 0.232, honey)
        g.put('tube', 0, 0.797, 0, 1.39, 0.086, 1.39, honey)
        leaves(x, 0.84, -7.72)
        for (let i = 0; i < 5; i++)
          put(
            'oval',
            x + 0.17 * Math.sin(i * 1.26),
            1.423,
            -7.72 + 0.17 * Math.cos(i * 1.26),
            0.14,
            0.129,
            0.14,
            cream,
          )
      }
      barrier(-2.69, -11.852, 0.111, 3.536, h / 2, h, 0xb79377)
      for (let i = 0; i < 16; i++)
        box(-3.996 + i * 0.094, 1.79, B + 0.092, 0.064, 0.04, 0.041, honey, Math.sin(i * 0.5))
      for (const t of S)
        for (let j = 0; j < 11; j++)
          box(-4.34 + t * 0.327, 1.61 + (j - 5) * 0.09, B + 0.125, 0.753, 0.046, 0.034, honey, t * 0.54)
      const bench = frame(-4.07, B + 0.56)
      bench.foot(1.831, 0.695)
      bench.put('upholstery', 0, 0.326, 0, 1.83, 0.457, 0.684, 0xd5ae79)
      for (const x of S) bench.put('upholstery', x * 0.427, 0.763, -0.186, 0.563, 0.544, 0.167, cream)
      clothes(frame(0.28, B + 0.489), 3.95, 15)
    }
  } else if (ski && up) {
    // Use the same materials upstairs. The exact department locations
    // and the positions of the benches are inferred.
    for (const x of [-4.23, -1.867, 0.426, 2.78, 4.84]) track(x, B / 2, d - 0.6)
    for (let i = 0; i < 16; i++) box(0, h - 0.04, -0.4 - i * 0.8, w, 0.081, 0.065, dark)
    for (const z of [-3.211, -8.369]) shelves(side(-1, z, 0.403), 4.834, 5, 'shoes')
    clothes(frame(-0.763, B + 0.52), 6.011, 19)
    clothes(frame(0.78, -1.241), 6.569, 16, true)
    put('fabric', -0.706, 0.011, -6.398, 6.443, 0.017, 6.111, 0xab9677)
    const bench = frame(-2.171, -6.523, R)
    bench.foot(3.261, 1.01)
    bench.put('upholstery', 0, 0.395, 0, 3.261, 0.362, 1.01, 0xb48356)
    for (const s of S) bench.put('board', s * 1.332, 0.122, 0, 0.265, 0.244, 0.832, dark)
    casework(1.624, -6.209, 3.716, dark)
    leaves(1.624, 1.096, -6.209)
  } else if (ski) {
    // Backlit round-headed bays set between the dark oak display cabinets.
    for (const s of S) {
      for (const z of [-1.85, -4.35, -6.85, -9.15]) {
        // Keep the stair run clear and face its inner wall with display bays.
        const g = side(s, z, s === 1 && z < -3 ? width + 0.524 : s === 1 ? 0.334 : 0.457)
        if (z === -1.85 || z === -6.85) {
          if (s === 1) shelves(g, 2.13, 4)
          else {
            g.foot(1.74, 0.451)
            g.box(0, 1.425, 0, 1.744, 2.704, 0.22, dark)
            g.box(0, 1.425, 0.119, 1.55, 2.51, 0.017, 0x928579)
          }
          continue
        }
        g.box(0, 1.382, -0.371, 2.076, 2.746, 0.069, cream)
        g.put('light', 0, 1.525, -0.322, 1.955, 1.841, 0.016, 0xffe4b5)
        for (const t of S) g.box(t * 1.044, 1.102, 0, 0.063, 2.207, 0.787, dark)
        for (let i = 0; i < 24; i++) {
          const a = ((i + 0.5) * Math.PI) / 24
          g.box(
            1.044 * Math.cos(a),
            2.187 + 0.584 * Math.sin(a),
            0,
            0.071,
            0.144,
            0.794,
            dark,
            Math.atan2(0.584 * Math.cos(a), -1.044 * Math.sin(a)) - R,
          )
        }
        for (const t of S) {
          g.put('board', t * 1.231, 0.523, 0, 0.283, 1.046, 0.626, honey)
          g.box(t * 1.231, 1.046, 0, 0.29, 0.067, 0.638, dark)
          g.box(t * 1.231, 1.95, 0.208, 0.11, 0.723, 0.134, dark)
          g.put('light', t * 1.231, 1.95, 0.281, 0.017, 0.665, 0.023, cream)
        }
        clothes(g, 1.99, 8, true)
        g.box(0, 2.138, 0, 2.015, 0.047, 0.646, dark)
        bag(g, 0.23, 2.164, 0, 0)
        g.box(0, 0.089, 0, 2.017, 0.156, 0.8, cream)
      }
    }
    for (const z of [-2.74, -7.529]) {
      casework(0, z, 3.085, dark)
      leaves(0, 1.096, z)
      box(0, 2.452, z, 0.157, 0.199, 3.465, dark)
      put('light', 0, 2.347, z, 0.113, 0.018, 3.419, cream)
      for (const t of S) box(0, (h + 2.5) / 2, z + t * 1.157, 0.027, h - 2.5, 0.029, dark)
    }
    for (let j = 0; j < 16; j++) {
      const z = -0.394 - j * 0.799,
        gap = z <= -start + 0.04 && z >= -end - 0.04 ? width : 0
      box(-gap / 2, h - 0.061, z, w - gap, 0.106, 0.061, dark)
    }
    for (const x of [-4.05, -2.28, 0, 2.28, 3.48]) {
      box(x, h - 0.079, B / 2, 0.083, 0.146, d, dark)
      put('light', x + 0.066, h - 0.108, B / 2, 0.037, 0.018, d, cream)
    }
    for (const t of S) clothes(frame(t * 2.133 - 0.63, B + 0.557), 3.147, 12, true)
    const stool = frame(-2.14, -4.35, R)
    stool.foot(2.13, 0.529)
    stool.put('upholstery', 0, 0.454, 0, 2.145, 0.245, 0.518, 0xb78553)
    for (const t of S) stool.box(t * 0.854, 0.197, 0, 0.102, 0.392, 0.407, dark)
  } else if (!up) {
    for (const x of [-4.387, -1.346, 1.67]) {
      box(x, h - 0.24, B / 2, 0.195, 0.248, d, 0x5c5e5b)
      put('light', x, h - 0.376, B / 2, 0.123, 0.033, d - 0.13, chalk)
    }
    for (let i = 0; i < 38; i++) {
      const z = -0.2 - i * 0.36
      const gap = z <= -start + 0.05 && z >= -end - 0.05 ? width : 0
      box(-gap / 2, h - 0.046, z, w - gap, 0.092, 0.09, 0x272d32)
    }
    for (const z of [-3.02, -8.16]) shelves(side(-1, z, 0.411), 4.839, 5)
    for (const z of [-3.098, -8.67]) {
      const g = frame(-2.604, z, R)
      shelves(g, 3.02, 5)
      g.box(0, 1.417, -0.342, 3.02, 2.826, 0.139, wall)
    }
    // The lit end-cap turns across the aisle with a narrow opening at left.
    shelves(frame(0.038, -5.884), 2.396, 5)
    box(0.038, 1.483, -6.211, 2.398, 2.966, 0.12, wall)
    box(0.038, 3.21, -5.891, 2.395, 0.661, 0.73, wall)
    for (const z of [-3.1, -7.924]) casework(0.531, z, 2.967, chalk)
    shelves(frame(edge - 0.407, -7.89, -R), 6.765, 5)
    shelves(frame(-0.874, B + 0.394), 8.274, 5)
    shelves(side(1, -2.03), 3.1, 4)
  } else {
    clothes(frame(-0.37, -1.267), 8.38, 28)
    shelves(side(-1, -7.39), 6.27, 5, 'shoes')
    for (const z of [-3.338, -5.569, -7.016]) {
      const g = frame(-0.424, z)
      g.foot(4.94, 1.02)
      g.box(0, 0.85, 0, 4.94, 0.104, 1.02, chalk)
      for (const s of S) g.box(s * 2.39, 0.443, 0, 0.123, 0.886, 1.02, chalk)
      for (let i = -4; i <= 4; i++) {
        const x = i * 0.53
        if (z === -7.016) {
          const tone = [dark, 0xde9f56, cream, 0x4d5266][(i + 4) % 4]
          g.put('oval', x, 0.969, 0.071, 0.262, 0.211, 0.266, tone)
          g.put('oval', x, 0.925, -0.061, 0.252, 0.032, 0.227, tone)
        } else bag(g, x, 0.905, 0, i + 4)
      }
    }
    for (const x of [-4.71, -1.58, 1.55]) track(x, B / 2, d - 0.32)
    clothes(frame(-1, B + 0.563), 6.832, 22)
  }
  for (const z of [-3.06, -8.451]) for (const x of [-1.91, 1.71]) bounce(x, 2.517, z, 0.761)
  return build()
}
