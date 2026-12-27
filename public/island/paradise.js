// 150 Kaiulani. Matching planters, columns and mullions in the 2018
// laundry photos and the yogurt shop photos suggest a shared bay.
// Interior depth and equipment spacing are estimates, not lease drawings.
export const wash = 'iDo Laundry',
  greek = 'Aloha Greek'
const cream = 0xf7f5e9,
  dark = 0x28252b,
  steel = 0xbbbdbf,
  lemon = 0xffe571,
  half = Math.PI / 2
export const washViews = {
  entry: ['세탁실 입구', 0, -0.55, 0, -0.16],
  case: ['세제 판매기와 동전 교환기', 0.21, -4.94, 0, -0.21],
  washer: ['세탁기와 동전 투입구', 0.17, -2.16, -1.41, -0.46],
  glass: ['유리문과 보도', 0.42, -3.7, 3.25, -0.08],
}
export const greekViews = {
  entry: ['입구와 창가 좌석', 0, -0.52, 0.02, -0.12],
  machine: ['요거트 디스펜서', 0.51, -4.44, -1.43, 0.018],
  case: ['과일 토핑 바', 0.13, -2.89, 1.04, -0.52],
  glass: ['창가와 거리', 0.42, -3.7, 3.25, -0.08],
}
export function paradiseLabels(c, name) {
  const old = name === wash
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = old ? '#fffcf1' : '#ffe571'
  c.fillRect(0, 0, 512, 96)
  c.fillStyle = old ? '#106797' : '#287675'
  c.font = 'bold 62px Arial'
  c.fillText(old ? 'SOAP' : 'ALOHA  GREEK', 256, 48, 470)
  c.fillStyle = old ? '#174975' : '#fffaf1'
  c.fillRect(0, 96, 512, 160)
  c.fillStyle = old ? '#fff' : '#2a605d'
  c.font = 'bold 38px Arial'
  c.fillText(old ? 'CHANGE' : 'FROZEN GREEK YOGURT', 256, 143, 470)
  c.font = '26px Arial'
  c.fillText(old ? '$1   $5   $10   $20' : 'YOGURT   •   FRUIT   •   TOPPINGS', 256, 204, 470)
}
export function garage(f, w) {
  // The ramp is a shallow relief at the edge of the building.
  f.box(0, 4.24, 0.1, w, 4.08, 0.18, cream)
  f.box(2.04, 3.38, 0.21, 5.92, 2.29, 0.04, 0x292731)
  for (let i = 0; i < 6; i++)
    f.box(2.04, 4.42 - i * 0.119, 0.24 + i * 0.009, 5.9 - i * 0.47, 0.12, 0.02, 0x615e61 - i * 0x080808)
  f.box(2.04, 2.265, 1.08, 5.91, 0.06, 1.8, 0x954f4b)
  for (const x of [-4.73, -1.25]) f.pole(x, 3.84, 1.47, 0.38, 3.2, cream)
  f.box(-3, 5.65, 1.02, 4.05, 1.03, 2, cream)
}
export function paradiseFront(f) {
  f.box(0, 2.216, 2.06, 9.06, 0.093, 4, 0x9d9389)
  for (let i = -5; i <= 5; i++) f.box(i * 0.8, 2.264, 2.06, 0.011, 0.004, 4, 0x625954)
  const signs = [
    [
      (c, w, h) => {
        c.font = 'bold 29px Arial'
        c.fillText('ALOHA     GREEK', w / 2, h * 0.37, 248)
        c.font = 'bold 13px Arial'
        c.fillText('F R O Z E N     Y O G U R T', w / 2, h * 0.8, 206)
        for (let i = 0; i < 4; i++) {
          c.fillStyle = ['#b94574', '#d2759b', '#ffa752', '#238b62'][i]
          c.fillRect(w / 2 - 11 + i * 2, 27 - i * 6, 21 - i * 4, 5)
        }
      },
      '#ffe574',
      '#185b67',
      'bold SIZE Arial',
    ],
    ['COIN LAUNDRY', '#fffcef', '#262626', 'bold SIZE Arial'],
  ]
  const switchSign = f.variantSign(0, 4.88, 0.434, 2.33, 0.36, signs)
  const swatches = [
    ['', '#ffe574', '#fff', 'SIZE Arial'],
    ['', '#fffcef', '#fff', 'SIZE Arial'],
  ]
  const sides = [-1, 1].map((s) => f.variantSign(1.6 * s, 3.72, 0.425, 0.95, 2.93, swatches))
  f.room(
    0,
    3.79,
    0.39,
    2.26,
    3.11,
    {
      variants: [greek, wash],
      change(i) {
        switchSign(i)
        for (const set of sides) set(i)
      },
    },
    3,
    [[-0.53, -0.347, 0.082, 1.14, 2.33]],
    [0.55, 0.55, 0.04, 0],
  )
  f.box(0, 5.69, 1.36, 9.06, 1.22, 2.62, cream)
  f.box(0, 4.94, 0.418, 2.27, 0.52, 0.023, cream)
  for (const s of [-1, 1]) {
    const x = s * 1.78
    f.box(s * 1.66, 3.72, 0.22, 1.07, 2.96, 0.4, cream)
    f.pole(x, 3.67, 1.63, 0.37, 2.94, cream)
    f.box(x, 2.416, 1.62, 0.75, 0.36, 2.45, cream)
    f.pole(x, 2.414, 2.83, 0.77, 0.36, cream)
    f.box(x, 2.602, 1.65, 0.59, 0.018, 2.37, 0x48362f)
    for (let k = 0; k < 5; k++) f.plant(x, 2.611, 0.72 + k * 0.49, 0.68, k + 11, true)
  }
  for (const x of [-1.114, 0.145, 1.114]) f.box(x, 3.47, 0.493, 0.045, 2.42, 0.052, dark)
  f.box(0, 4.665, 0.49, 2.25, 0.061, 0.05, dark)
  f.box(-0.49, 3.28, 0.49, 1.25, 0.052, 0.05, dark)
  const leaf = f.sub(1.08, 0.5, 1.34)
  for (const x of [-0.89, 0]) leaf.box(x, 3.45, 0, 0.038, 2.35, 0.04, dark)
  for (const y of [2.3, 3.28, 4.62]) leaf.box(-0.44, y, 0, 0.9, 0.046, 0.044, dark)
  leaf.pane(-0.44, 3.45, 0, 0.85, 2.27)
  f.box(-3.35, 3.65, 0.14, 2.36, 2.9, 0.22, 0x342f39)
  f.box(3.35, 3.66, 0.15, 2.37, 2.93, 0.23, 0x201f29)
  f.sign(3.38, 4.952, 0.325, 1.96, 0.231, 'HOTEL PARKING EXIT', '#fffcef', '#22222a', 'bold SIZE Arial')
  f.box(4.15, 2.81, 0.77, 0.73, 1.13, 1.02, 0x4577a3)
  f.box(4.15, 3.89, 0.77, 0.73, 1.05, 1.02, 0x283b48)
  for (const x of [3.8, 4.15, 4.51]) f.box(x, 3.9, 1.3, 0.036, 1.14, 0.04, cream)
  f.box(4.15, 4.465, 0.77, 0.75, 0.12, 1.09, cream)
  f.box(3.71, 2.76, 1.52, 0.21, 1.04, 0.23, 0xeebe31)
  f.box(2.99, 3.24, 1.52, 1.48, 0.09, 0.076, cream)
  for (let i = 0; i < 4; i++) f.box(2.4 + i * 0.33, 3.24, 1.563, 0.15, 0.09, 0.01, 0xd74630)
}
function lights({ put, h }) {
  for (const x of [-0.88, 0.88]) {
    put('metal', x, h - 0.054, -3.78, 0.044, 0.05, 6.7, steel)
    for (let i = 0; i < 6; i++) put('spot', x, h - 0.123, -1 - i * 1.12, 0.127, 0.14, 0.127, 0xfff9ef)
  }
}
export function laundry(f) {
  lights({ ...f.frame(), h: f.h })
  for (const s of [-1, 1])
    for (let j = 0; j < 6; j++) {
      const g = f.frame(s * 1.64, -1.62 - j * 0.82, -s * half)
      const { box, put } = g
      g.foot(0.8, 0.95)
      box(0, 0.51, 0, 0.791, 1, 0.91, cream)
      if (s < 0) {
        box(0, 1.03, 0, 0.78, 0.053, 0.91, cream)
        box(0, 1.062, 0.044, 0.54, 0.018, 0.58, steel)
        box(0, 1.078, 0.044, 0.51, 0.019, 0.55, cream)
        box(0, 1.193, -0.346, 0.78, 0.269, 0.183, cream)
        box(0, 1.217, -0.242, 0.715, 0.17, 0.02, dark)
        for (const x of [-0.23, -0.06, 0.22])
          put('tube', x, 1.219, -0.193, 0.081, 0.078, 0.081, steel, 0, half)
        put('metal', 0.318, 1.151, 0.1, 0.126, 0.166, 0.53, steel)
        for (let k = 0; k < 6; k++) box(0.27 + k * 0.019, 1.233, 0.365, 0.009, 0.01, 0.18, dark)
      } else {
        box(0, 1.52, 0, 0.791, 1, 0.91, cream)
        for (const y of [0.54, 1.54]) {
          box(0, y, 0.46, 0.64, 0.648, 0.046, steel)
          box(0, y, 0.49, 0.614, 0.609, 0.042, cream)
          box(0, y - 0.045, 0.518, 0.494, 0.279, 0.011, dark)
          put('oval', 0, y + 0.06, 0.52, 0.511, 0.344, 0.014, dark)
          if ((j + Math.floor(y)) % 3) {
            for (let i = 0; i < 4; i++)
              put(
                'oval',
                -0.152 + i * 0.098,
                y - 0.094 + 0.028 * Math.sin(j + i),
                0.529,
                0.145,
                0.131,
                0.01,
                [0x9e9374, 0x7a726b, 0x53586a, 0x93845b][i],
                i,
              )
          }
          put('glass', 0, y, 0.542, 0.54, 0.475, 0.012, 0x737879)
          box(0.292, y, 0.537, 0.036, 0.25, 0.042, dark)
          put('metal', 0, y - 0.389, 0.476, 0.55, 0.106, 0.068, steel)
          box(-0.117, y - 0.39, 0.516, 0.213, 0.06, 0.01, dark)
        }
      }
    }
  for (const s of [-1, 1]) {
    const g = f.frame(0.59 * s, -7.05, 0)
    g.foot(0.95, 0.67)
    g.box(0, 1.03, 0, 0.91, 2.05, 0.627, cream)
    g.put(s < 0 ? 'logo' : 'menu', 0, 1.747, 0.321, 0.85, 0.287, 0.018, cream)
    for (let i = -1; i < 2; i++) {
      g.box(i * 0.267, 1.23, 0.322, 0.196, 0.246, 0.03, s < 0 ? 0xf5a836 : dark)
      g.put('metal', i * 0.267, 0.888, 0.361, 0.204, 0.104, 0.123, steel)
      g.box(i * 0.267, 0.909, 0.43, 0.127, 0.017, 0.022, dark)
    }
    g.box(0, 0.58, 0.319, 0.76, 0.19, 0.021, dark)
  }
}
export function yogurt(f) {
  const { h, box, put, frame } = f
  lights(f)
  box(2.1, h / 2, -3.75, 0.1, h, 7.46, 0xf3bcbf)
  box(0, h / 2, -7.407, 4.28, h, 0.08, lemon)
  put('menu', 0.62, 2.1, -7.345, 2.31, 0.84, 0.036, cream)
  const wall = frame(-1.77, -4.63, half)
  wall.foot(4.57, 0.73)
  wall.box(0, h / 2, 0, 4.57, h, 0.73, lemon)
  wall.put('logo', 0, 2.31, 0.38, 2.23, 0.394, 0.036, cream)
  wall.box(0, 0.407, 0.385, 4.55, 0.807, 0.034, 0x173d32)
  for (let i = 0; i < 30; i++)
    wall.put(
      'oval',
      -2.1 + i * 0.145,
      0.39 + 0.142 * Math.sin(i),
      0.414,
      0.26,
      0.542,
      0.019,
      i % 2 ? 0x62833d : 0x33602f,
      0.83 * Math.cos(i),
    )
  for (const x of [-1.16, 0, 1.16]) {
    wall.box(x, 1.41, 0.389, 1.034, 1.104, 0.07, cream)
    wall.put('metal', x, 1.41, 0.431, 0.926, 1.015, 0.047, steel)
    wall.box(x, 1.614, 0.508, 0.79, 0.374, 0.139, dark)
    wall.put('metal', x, 0.978, 0.567, 0.84, 0.065, 0.293, steel)
    for (const dx of [-0.217, 0, 0.217]) {
      wall.put('tube', x + dx, 1.373, 0.601, 0.065, 0.168, 0.065, steel)
      wall.put('tube', x + dx, 1.648, 0.697, 0.043, 0.274, 0.043, dark, 0, 0.35)
      wall.put('oval', x + dx, 1.801, 0.744, 0.074, 0.087, 0.074, dark)
    }
  }
  const bar = frame(1.45, -4.12, -half)
  bar.foot(5.31, 1.134)
  bar.box(0, 0.474, 0, 5.31, 0.94, 1.13, 0xc9b6ae)
  for (let i = 0; i < 46; i++) bar.box(-2.59 + i * 0.115, 0.472, 0.572, 0.014, 0.92, 0.015, 0xaa9286)
  bar.put('metal', 0, 0.977, 0, 5.38, 0.064, 1.19, steel)
  for (const x of [-2.62, -0.85, 0.92, 2.62]) bar.put('metal', x, 1.28, 0.42, 0.029, 0.566, 0.029, steel)
  bar.put('glass', 0, 1.39, 0.426, 5.31, 0.35, 0.013, cream)
  bar.put('glass', 0, 1.564, 0.193, 5.31, 0.014, 0.487, cream)
  for (let i = 0; i < 12; i++) {
    const x = -2.31 + i * 0.36
    for (const z of [-0.195, 0.194]) {
      bar.put('metal', x, 1.028, z, 0.34, 0.046, 0.363, steel)
      bar.box(x, 1.054, z, 0.302, 0.01, 0.324, 0x352e31)
      const fruit = [0xc22a2b, 0x302145, 0xffc445, 0xbce271, 0xe78b34, 0x784332][(i + (z > 0 ? 0 : 3)) % 6]
      for (let k = 0; k < 12; k++)
        bar.put(
          'oval',
          x + ((k % 4) - 1.5) * 0.071,
          1.084 + 0.017 * Math.sin(i + k),
          z + (Math.floor(k / 4) - 1) * 0.093,
          0.08,
          0.069,
          0.104,
          fruit,
          k,
        )
      bar.put('metal', x + 0.049, 1.151, z + 0.104, 0.029, 0.027, 0.234, dark, 0, -0.41, 0.41)
    }
  }
  const table = frame(-1.069, -0.517, 0)
  table.foot(1.51, 0.85)
  table.box(0, 1.022, 0, 1.463, 0.054, 0.596, cream)
  for (const x of [-0.681, 0.681])
    for (const z of [-0.254, 0.254]) table.box(x, 0.502, z, 0.04, 1, 0.04, dark)
  for (const x of [-0.36, 0.36]) {
    table.box(x, 0.684, 0.01, 0.382, 0.057, 0.37, dark)
    for (const a of [-0.16, 0.16])
      for (const z of [-0.15, 0.15]) table.box(x + a, 0.33, z, 0.029, 0.661, 0.029, dark)
  }
}
