import { kitchen, kitchenAngle } from './inland.js'
import { PI, cos, sin } from './geometry.js'

// Timber shop fronts sit below a continuous, layered shingle roof.
export function noodleHouse(work, map) {
  const f = work.frame(...kitchen(0, 0), kitchenAngle)
  const { box, sign, pole, solid, beam } = f
  const cedar = 0x865033,
    cream = 0xffefc9,
    dark = 0x302925
  // A continuous frame conceals the generic hotel bays behind this low block.
  box(0, 9.62, 0.29, 24.76, 7.95, 0.71, 0xddd6c8)
  for (let row = 0; row < 2; row++) {
    const y = 7.86 + row * 3.43
    box(0, y, 0.67, 24.48, 2.61, 0.09, 0x333d3f)
    for (let k = -15; k <= 15; k++) {
      const x = k * 0.781
      if ((k * 7 + row) % 4 === 0) box(x, y + 0.37, 0.723, 0.74, 1.8, 0.037, 0x938f83)
      box(x + 0.39, y, 0.755, 0.063, 2.65, 0.093, 0xe4ddc7)
    }
    box(0, y + 0.4, 0.762, 24.45, 0.061, 0.102, 0xd1c7b8)
    box(0, y + 1.38, 0.76, 24.67, 0.18, 0.39, cream)
  }
  for (const x of [-12.18, -6.4, 0, 6.4, 12.18]) box(x, 9.66, 0.844, 0.25, 7.58, 0.48, 0xece1d2)
  box(0, 4.93, 1.26, 24.9, 0.21, 2.53, 0x452719)
  box(0, 5.17, 1.59, 24.98, 0.16, 2.85, 0x594940, 0.64)
  for (let i = 0; i < 11; i++) {
    const y = 4.48 + i * 0.159,
      v = 2.74 - i * 0.209
    box(0, y, v, 24.98, 0.081, 0.375, [0x5f514a, 0x75615a, 0x695854][i % 3], 0.51)
    for (let j = 0; j < 33; j++)
      box(
        -12.34 + j * 0.75 + 0.29 * (i % 2),
        y + 0.044,
        v + 0.037,
        0.013,
        0.014,
        0.325,
        0x362c29,
        0.51,
        0,
        0,
        31,
      )
  }
  box(0, 4.49, 2.76, 25, 0.194, 0.145, 0x385643)
  box(0, 4.386, 2.65, 25, 0.063, 0.26, 0xb0a18b)
  box(0, 4.69, 1.54, 24.8, 0.094, 2.2, 0xefe3cc)
  for (let i = -8; i <= 8; i++) {
    pole(i * 1.42, 4.62, 1.73, 0.174, 0.051, 0xfff2d0)
    if (i % 2 === 0) f.lamp(i * 1.42, 4.59, 1.73, 4.8)
  }
  for (const [u, title, tile, col] of [
    [-8.24, 'SATO SEAFOOD', 3, '#173c45'],
    [8.24, 'KONO’S NORTHSHORE', 3, '#762c26'],
  ]) {
    if (f.projected) {
      // The recessed sales windows only occupy the centre of each bay.
      const seafood = u < 0,
        width = seafood ? 4.12 : 4.42
      const wing = (8.21 - width) / 2,
        jamb = seafood ? 0.96 : 1.11
      const glass = [-1, 1].map((side) => [(side * (width / 2 + jamb)) / 2, 0, 0.08, width / 2 - jamb, 2.42])
      f.room(u, 3.45, 0.68, width, 2.42, title, tile, glass, [0, jamb, 0.037, 0])
      for (const s of [-1, 1]) {
        box(u + (s * (width + wing)) / 2, 3.45, 0.654, wing, 2.42, 0.222, seafood ? 0xccc4ad : 0xe7dfcd)
        box(u + s * jamb, 3.45, 0.769, 0.074, 2.42, 0.093, dark)
        box(u + (s * width) / 2, 3.45, 0.769, 0.089, 2.42, 0.109, dark)
        // Folded doors stand perpendicular to the fixed glazed sidelights.
        // Leave the clear opening free for pedestrians and reflected light.
        if (!seafood) {
          for (const y of [2.283, 4.616]) box(u + s * jamb, y, 1.208, 0.056, 0.077, 0.925, dark)
          box(u + s * jamb, 3.45, 1.663, 0.059, 2.42, 0.067, dark)
          box(u + s * jamb, 3.166, 1.21, 0.058, 0.051, 0.908, dark)
          f.sub(u + s * jamb, 1.209, (s * PI) / 2).pane(0, 3.45, 0, 0.841, 2.258)
        }
      }
      if (seafood) {
        sign(u, 4.507, 0.826, 2.19, 0.298, title, '#f8f5ea', '#16364c', 'bold SIZE Arial')
      } else {
        // Clad the projecting gable above the folded entrance.
        for (let j = 0; j < 14; j++) box(u, 4.644 + j * 0.108, 2.86, 4.89 - j * 0.347, 0.106, 0.122, 0xd8c9ac)
        for (const side of [-1, 1]) {
          box(u + side * 1.238, 5.368, 2.92, 2.989, 0.129, 0.247, 0x423a34, 0, -side * 0.554)
          box(u + side * 1.203, 5.304, 3.046, 2.813, 0.067, 0.028, cream, 0, -side * 0.554)
        }
        box(u, 5.106, 2.947, 2.094, 0.545, 0.111, 0x242328)
        sign(u, 5.106, 3.012, 2.014, 0.474, 'KONO’S', '#28252a', '#f6f6f3', 'bold SIZE Arial')
        for (let j = -8; j <= 8; j++)
          f.solid('orb', u + j * 0.255, 4.316 - 0.074 * cos(j * 0.38), 1.5, 0.074, 0.095, 0.074, 0x47bffd)
        const board = f.sub(u - jamb - 0.024, 1.206, PI / 2)
        board.box(0, 3.75, 0, 0.83, 0.902, 0.034, cream)
        for (let i = 0; i < 3; i++) {
          board.sign(
            0,
            4.113 - i * 0.278,
            0.02,
            0.76,
            0.068,
            ['BREAKFAST', 'KALUA PORK', 'MILKSHAKES'][i],
            '#fff8da',
            '#362522',
            'bold SIZE Arial',
          )
          for (let j = 0; j < 4; j++) {
            board.box(
              j * 0.19 - 0.285,
              3.998 - i * 0.278,
              0.025,
              0.144,
              0.098,
              0.012,
              [0xaa6631, 0x826041, 0xb58f60, 0xc37829][j],
            )
          }
        }
      }
      continue
    }
    f.display(u, 3.45, 0.68, 8.21, 2.42, tile, title)
    sign(u, 4.248, 0.76, 3.9, 0.47, title, col, '#fff0d0')
    for (let j = -2; j <= 2; j++) box(u + 1.99 * j, 3.42, 0.768, 0.149, 2.44, 0.194, cedar)
    box(u, 2.43, 0.72, 8.15, 0.39, 0.28, cedar)
  }
  box(0, 3.4, 0.53, 8.14, 2.5, 0.3, 0x33211b)
  for (const u of [-4, -2, 0, 2, 4]) {
    box(u, 3.43, 0.77, 0.157, 2.52, 0.26, cedar)
    box(u, 2.4, 0.795, 0.195, 0.36, 0.27, 0x49322c)
  }
  for (let j = 0; j < 7; j++) box(1, 2.41 + j * 0.117, 0.718, 5.95, 0.104, 0.117, 0xbf935d)
  box(1, 3.26, 0.74, 5.94, 0.102, 0.16, cream)
  box(1, 4.3, 0.733, 5.94, 0.18, 0.141, 0xbb956e)
  for (let i = 0; i < 18; i++) {
    const x = -1.76 + i * 0.321
    pole(x, 3.43, 0.739, 0.245, 0.125, dark)
    pole(x, 3.504, 0.74, 0.252, 0.036, cream)
    solid('orb', x, 3.557, 0.732, 0.192, 0.098, 0.16, i % 3 ? 0xd68f43 : cream)
  }
  for (const x of [-1.38, 0.59, 2.59]) {
    pole(x, 4.23, 0.81, 0.024, 0.495, dark)
    pole(x, 3.96, 0.83, 0.31, 0.19, 0xe3b98b)
    pole(x, 3.86, 0.83, 0.282, 0.054, cream)
  }
  f.pane(1, 3.78, 0.876, 5.83, 1.69)
  for (let i = 0; i < 3; i++) box(-3.65 + i * 0.61, 4.15, 0.944, 0.57, 0.56, 0.04, 0xf7ecd6)
  const board = f.sub(-2.92, 1.04, 0.04)
  board.box(0, 3.66, 0, 1.37, 1.22, 0.083, cedar)
  board.box(0, 3.66, 0.052, 1.3, 1.16, 0.05, cream)
  for (const [height, w, h, text] of [
    [3.987, 1, 0.208, 'MARUGAME'],
    [3.72, 1.21, 0.34, 'UDON'],
    [3.414, 1.17, 0.151, 'TEMPURA   MUSUBI'],
  ])
    board.sign(0, height, 0.086, w, h, text, '#ffefc9', '#292321', '900 SIZE Arial')
  // Brass queue posts, a sagging belt and a freestanding menu.
  for (let i = 0; i < 8; i++) {
    const u = -7.41 + i * 1.47
    pole(u, 2.71, 2.29, 0.055, 0.954, 0x514f46)
    pole(u, 2.263, 2.29, 0.303, 0.049, dark)
    solid('ball', u, 3.194, 2.29, 0.098, 0.098, 0.098, 0xafa796)
    f.block(u, 2.29, 0.218)
    if (i === 7 || i === 3) continue
    for (const s of [0, 1])
      beam(
        [u + 0.735 * s, 3.13 - 0.095 * s, 2.29],
        [u + 0.735 * (s + 1), 3.035 + 0.095 * s, 2.29],
        0.043,
        0x252523,
        'box',
      )
  }
  const menu = f.sub(-4.65, 1.93, -0.91)
  menu.box(0, 2.97, 0, 0.763, 1.284, 0.054, dark)
  menu.box(0, 2.943, 0.032, 0.708, 1.068, 0.026, cream)
  menu.sign(0, 3.526, 0.05, 0.728, 0.129, 'UDON   •   TEMPURA', '#302925')
  for (let row = 0; row < 5; row++)
    for (let col = -1; col <= 1; col++) {
      menu.solid('pole', col * 0.221, 3.342 - row * 0.198, 0.06, 0.161, 0.022, 0.161, 0x382d2a, PI / 2)
      menu.solid(
        'pole',
        col * 0.221,
        3.342 - row * 0.198,
        0.076,
        0.13,
        0.019,
        0.13,
        [0xa45422, 0xe4a051, 0xdcca94][(row + col + 1) % 3],
        PI / 2,
      )
    }
  for (const d of [-1, 1]) menu.box(d * 0.339, 2.28, 0, 0.05, 0.081, 0.62, dark)
  menu.block(0, 0, 0.42)
  for (const x of [-11.44, -10.8, -9.3, -8.76, -7.85, 7.71, 8.35, 9.12, 9.69]) {
    f.plant(x, 2.231, 4.96, 0.595 + 0.17 * cos(x * 3), x, true)
    f.plant(x + 0.142, 2.237, 4.78, 0.343, x)
    f.shade(x, 4.89, 1.02, 0.58)
  }
  // People in the line are placed independently of the walking lane.
  for (let i = 0; i < 7; i++) {
    const [x, z] = f.at(-3.84 + i * 0.931, 1.58 + 0.176 * sin(i * 7))
    map.queue.push([x, z, kitchenAngle - PI / 2 - 0.32 * cos(i * 9)])
  }
  for (let j = 0; j < 6; j++) {
    const x = -5.8 + j * 0.59
    box(x, 2.94, 4.96, 0.566, 1.34, 0.65, 0x25473d)
    box(x, 3.62, 4.96, 0.601, 0.119, 0.72, 0x323b35)
    box(x, 3, 4.603, 0.44, 0.868, 0.045, 0x82aea3)
    pole(x, 2.94, 4.566, 0.026, 1.18, 0x566f5e)
    f.block(x, 4.96, 0.413)
  }
  for (const x of [-9.48, 8.9]) map.streetTrees.push([...f.at(x, 4.89), false, 8.25])
  for (let j = -12; j <= 12; j++) f.block(j, 0.554, 0.636)
  f.shade(-1, 1, 6, 0.69)
}
