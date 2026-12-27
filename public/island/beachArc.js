// 226 Lewers. Ground-level ordering follows the Beach Walk directory
// and the L106/L109/L112/L118 frontage photos. The upper rooms are
// historic tenants, aligned approximately to the available balcony bays.
export const poke = 'Poké Bar',
  hoku = 'Nā Hōkū Beach Walk',
  art = 'Tabora Gallery',
  lovely = 'Aloha Lovely Nails',
  koa = 'Under the Koa Tree',
  kaiwa = 'Kaiwa teppan & sushi'
export const upstairsWalk = (name) => name === lovely || name === koa || name === kaiwa
export const arcViews = {
  [poke]: {
    entry: ['포케 바 입구', 0, -0.54, 0.104, -0.078],
    case: ['포케 재료와 주문대', -0.76, -2.72, 0.83, -0.197],
    salon: ['좌석과 메뉴판', -0.42, -5.01, -0.627, -0.118],
    glass: ['테라스와 광장', -0.53, -2.46, 2.97, 0.052],
  },
  [hoku]: {
    entry: ['나호쿠 입구', 0, -0.54, -0.174, -0.154],
    case: ['보석 진열장', 0.426, -2.69, -1.18, -0.316],
    salon: ['뒷벽과 목걸이', 0.31, -5.53, 0.239, -0.135],
    glass: ['곡면 창틀', 0.732, -3.06, -2.953, 0.055],
  },
  [art]: {
    entry: ['갤러리 동쪽 입구', 4.17, -0.51, 0.025, -0.057],
    case: ['유리 조각과 전시벽', 3.68, -2.42, -0.653, -0.093],
    salon: ['서쪽 전시실', -3.83, -3.13, -0.354, -0.062],
    glass: ['두 출입구와 광장', 1.03, -3.28, 2.968, 0.056],
  },
}
const R = Math.PI / 2,
  cream = 0xfff2db,
  stone = 0xd9c8aa,
  wood = 0x75472f,
  iron = 0x24232b,
  gold = 0xdcb86a,
  steel = 0xbfc2bb,
  navy = 0x192644,
  orange = 0xdf6023,
  S = [-1, 1]
function balcony(f, x, w) {
  const g = f.sub(x, 0)
  g.box(0, 2.211, 2.13, w, 0.06, 4.45, 0x9c8d7d)
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 8; j++)
      g.box(
        ((i - 5) * w) / 11,
        2.243,
        0.29 + j * 0.53,
        w / 11 - 0.014,
        0.019,
        0.52,
        [0xdbc7ae, 0xbfac96, 0xcdbca8, 0xd9c4ac][(i * j + i + j * 3) % 4],
      )
  g.box(0, 5.658, 0.87, w, 0.219, 2.16, 0xb36b36)
  for (let i = -7; i <= 7; i++) {
    const a = i * 0.069
    const extent = 2.57 + (Math.cos(a) - 1) * w
    g.box(Math.sin(a) * w, 5.625, extent / 2, w * 0.071, 0.167, extent, 0xb66b31)
  }
  g.box(0, 5.35, 0.363, w, 0.67, 0.24, stone)
  g.box(0, 5.373, 0.5, w * 0.56, 0.274, 0.066, wood)
  for (let j = -16; j <= 16; j++)
    g.box(j * w * 0.016, 5.376, 0.545, 0.054, 0.241, 0.027, 0x563123, 0, 0, 0.44)
  for (const s of S) {
    g.box(s * (w / 2 - 0.186), 3.936, 0.256, 0.361, 3.43, 0.913, stone)
    g.box(s * (w / 2 - 0.188), 4.028, 0.737, 0.263, 3.12, 0.054, 0xece0cb)
    g.solid('glow', s * 1.31, 5.52, 1.68, 0.352, 0.044, 0.352, cream)
    g.lamp(s * 1.31, 5.44, 1.68, 4.58)
  }
  for (let i = -7; i <= 7; i++) {
    const angle = 0.069 * i,
      b = g.sub(Math.sin(angle) * w, Math.cos(angle) * w - w + 2.57, angle)
    b.box(0, 5.73, -0.282, w * 0.071, 0.253, 0.61, stone)
    b.pole(0, 6.314, 0, 0.038, 1.01, steel)
    for (let j = 0; j < 6; j++) b.box(0, 5.98 + j * 0.153, 0, w * 0.072, 0.032, 0.058, steel)
  }
}
function upper(f, name, w) {
  const g = f.sub(0, 0.59)
  const h = 2.8,
    y = 7.26
  const panes = []
  for (const s of S) {
    g.box(s * (w / 2 + 0.189), y, 0, 0.38, h, 0.36, stone)
    for (const x of [1, w / 2]) g.box(s * x, y, 0.14, 0.074, h, 0.117, iron)
    panes.push([(s * (w / 2 + 1)) / 2, 0, 0.087, w / 2 - 1.08, 2.72])
  }
  g.room(0, y, 0, w, h, name, 0, panes)
  g.box(0, 5.807, 0.3, w, 0.106, 1.81, stone)
  g.box(0, 8.55, 0.21, w, 0.291, 0.14, wood)
  g.sign(
    0,
    8.439,
    0.32,
    3.244,
    0.445,
    name === kaiwa ? 'KAIWA' : name,
    name === koa ? '#593e2c' : '#242a32',
    '#f8edda',
  )
}
export function arcFront(f, name) {
  const gallery = name === art,
    food = name === poke,
    bays = gallery ? [-4.17, 4.17] : [0]
  const width = food ? 10.06 : 8.34,
    opening = food ? 8.62 : 7.46,
    door = food ? 1.176 : 1.21
  const panes = []
  for (const x of bays) {
    balcony(f, x, width)
    const g = f.sub(x, 0)
    const color = food ? orange : gallery ? iron : navy
    for (const s of S) {
      const c = (s * (door + opening / 2)) / 2,
        span = opening / 2 - door
      const base = food ? 0.94 : gallery ? 0.09 : 0.38
      panes.push([x + c, (base - 0.39) / 2, 0.095, span - 0.13, 3.11 - base - 0.39])
      g.box(c, 2.235 + base / 2, 0.251, span, base, 0.132, food ? stone : color)
      for (const u of [door, opening / 2]) g.box(s * u, 3.79, 0.247, 0.126, 3.11, 0.167, color)
      if (food) {
        g.box(c, 4.49, 0.325, span, 0.193, 0.184, orange)
        g.box(c, 2.496, 0.328, span - 0.21, 0.412, 0.028, iron)
        for (const i of [-1, 1]) {
          const v = c + i * 0.688
          g.pole(v, 2.981, 1.56, 0.727, 0.066, iron)
          g.pole(v, 2.612, 1.56, 0.053, 0.712, steel)
          g.pole(v, 2.276, 1.56, 0.41, 0.049, steel)
          g.block(v, 1.56, 0.374)
          for (const side of S) {
            g.box(v, 2.69, 1.56 + side * 0.552, 0.411, 0.052, 0.374, steel)
            for (const k of S) {
              g.pole(v + k * 0.18, 2.65, 1.56 + side * 0.728, 0.029, 0.822, steel)
              g.pole(v + k * 0.18, 2.464, 1.56 + side * 0.392, 0.029, 0.45, steel)
            }
            g.box(v, 3.034, 1.56 + side * 0.726, 0.386, 0.128, 0.029, steel)
          }
        }
      } else if (!gallery) {
        for (let j = 0; j < 13; j++)
          g.box(
            s * (1.351 + 0.139 * Math.sin((j * Math.PI) / 12)),
            2.358 + j * 0.231,
            0.38,
            0.294,
            0.244,
            0.225,
            0x224571,
          )
      }
      g.box(s * door, 3.476, 0.41, 0.224, 2.482, 0.308, food ? stone : gallery ? 0x454247 : wood)
      g.pole(s * (door - 0.161), 3.373, 0.481, 0.031, 0.432, steel)
    }
    g.box(0, 4.691, 0.376, door * 2 + 0.22, 0.163, 0.421, food ? orange : gallery ? 0x454247 : wood)
    g.box(0, 4.987, 0.293, opening, 0.484, 0.229, color)
    g.sign(
      0,
      4.976,
      0.563,
      food ? 2.47 : gallery ? 3.08 : 2.29,
      0.475,
      food ? 'POKÉ BAR' : gallery ? 'TABORA GALLERY' : 'Nā Hōkū',
      food ? '#442f22' : gallery ? '#1e2525' : '#ead9bd',
      food ? '#ff7729' : gallery ? '#fff4e2' : '#6c4935',
      food ? 'bold SIZE Arial' : 'bold SIZE Georgia',
    )
    panes.push([x, 1.337, 0.095, door * 2 - 0.166, 0.37])
  }
  f.room(0, 3.79, 0.109, opening + (gallery ? 8.34 : 0), 3.11, name, food ? 3 : 2, panes)
  if (food) upper(f, lovely, 8.2)
  if (name === hoku) upper(f, koa, 7.91)
  if (gallery) upper(f.sub(-4.17, 0), kaiwa, 8.2)
}
function pokeRoom({ frame, box, put, till }) {
  const g = frame(1.04, -5.94, -R)
  g.foot(6.28, 1.12)
  g.box(0, 0.475, 0, 6.28, 0.95, 1.12, cream)
  g.put('granite', 0, 0.96, 0, 6.37, 0.073, 1.192, 0xe0d5b6)
  for (let i = 0; i < 39; i++)
    for (let j = 0; j < 5; j++)
      g.box(
        (i - 19) * 0.16,
        0.089 + j * 0.17,
        0.571,
        0.155,
        0.165,
        0.018,
        ((j === 0 || j === 1) && (i + j) % 2 === 0) || (j === 4 && i % 6 === 1) ? 0xb65b38 : 0xf6eee1,
      )
  g.put('glass', 0, 1.298, 0.52, 6.23, 0.63, 0.02, 0xcde6e6)
  g.put('glass', 0, 1.607, 0.247, 6.23, 0.023, 0.577, 0xcde6e6)
  for (let i = -2; i <= 2; i++) {
    g.put('metal', i * 1.544, 1.294, 0.513, 0.036, 0.64, 0.045, steel)
    g.put('metal', i * 1.544, 1.59, 0.261, 0.031, 0.044, 0.533, steel)
  }
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 2; j++) {
      const x = (i - 7) * 0.402,
        z = 0.22 - j * 0.429
      g.put('metal', x, 1.014, z, 0.394, 0.053, 0.416, steel)
      g.box(x, 1.041, z, 0.343, 0.018, 0.365, iron)
      const c = [0xa02424, 0xc74932, 0xf09351, 0xebd29b, 0xacc854, 0x417445, 0x673442, 0x80ae32, 0xffe5bf][
        Math.floor(i / 2 + j) % 9
      ]
      for (let n = 0; n < 20; n++)
        g.box(
          x + ((n % 4) - 1.5) * 0.078,
          1.075 + 0.022 * Math.cos(i + n),
          z + (Math.floor(n / 4) - 2) * 0.068,
          0.075,
          0.071,
          0.068,
          c,
          0.35 * Math.cos(n),
          0.19,
          Math.sin(i * 6 + n),
        )
    }
  const pay = frame(1.91, -2.136)
  pay.foot(2.448, 1.31)
  pay.box(0, 0.49, 0, 2.448, 0.98, 1.31, cream)
  pay.put('granite', 0, 0.994, 0, 2.526, 0.06, 1.382, 0xe3ceab)
  till(1.91, -2.13)
  for (let i = 0; i < 6; i++) pay.put('tube', 0.724, 1.044 + i * 0.039, 0.381, 0.193, 0.045, 0.193, cream)
  const back = frame(3.818, -5.91, -R)
  back.foot(8.1, 0.827)
  back.box(0, 1.54, -0.38, 8.15, 3.08, 0.084, 0x9cbac0)
  back.box(0, 0.522, 0, 8.12, 1.042, 0.76, steel)
  back.put('menu', -0.61, 2.395, 0.069, 4.72, 0.91, 0.063, cream)
  back.put('logo', 2.753, 2.493, 0.081, 1.829, 0.474, 0.059, cream)
  for (let i = 0; i < 9; i++) {
    back.put('tube', i * 0.199 - 1.51, 1.232, 0.16, 0.132, 0.364, 0.132, i % 2 ? 0xb55e2b : 0x694436)
    back.put('cone', i * 0.199 - 1.51, 1.445, 0.16, 0.097, 0.096, 0.097, cream)
  }
  back.box(1.658, 1.098, 0.094, 0.967, 2.195, 0.542, iron)
  back.put('glass', 1.658, 1.098, 0.515, 0.935, 2.16, 0.023, 0xb3cddd)
  for (let j = 0; j < 3; j++) {
    const g = frame(-4.247, -2.334 - j * 2.747, R)
    g.put('board', 0, 1.715, 0, 1.62, 1.154, 0.062, wood)
    g.put(j === 1 ? 'landscape' : 'waveArt', 0, 1.715, 0.045, 1.53, 1.073, 0.033, j ? 0x455339 : 0x1f3e42)
  }
  box(0, 1.521, -10.402, 8.47, 3.042, 0.053, 0xa4bfba)
  box(-1.051, 1.129, -10.357, 1.56, 2.258, 0.067, iron)
  for (let i = 0; i < 7; i++)
    box(-1.727 + i * 0.223, 1.129, -10.307, 0.216, 2.196, 0.041, i % 2 ? 0x483835 : 0x59443a)
  for (let i = 0; i < 6; i++)
    put('tube', 1.728 + i * 0.212, 1.2, -2.661, 0.146, 0.339, 0.145, i % 2 ? 0xf2d495 : 0xb76037)

  for (let j = 0; j < 6; j++) {
    back.put('light', 1.658, 0.27 + j * 0.319, 0.468, 0.878, 0.025, 0.044, 0xc7eaff)
    for (let i = 0; i < 5; i++)
      back.put(
        'tube',
        1.333 + i * 0.164,
        0.402 + j * 0.319,
        0.376,
        0.123,
        0.231,
        0.114,
        [0x8cc2c2, 0xede29b, 0x83af64][(j + i) % 3],
      )
  }
  box(1.657, 2.961, -5.231, 1.86, 0.274, 9.22, cream)
  for (let j = 0; j < 10; j++) {
    put('tube', 0.716, 2.742, -1.37 - j * 0.839, 0.107, 0.16, 0.107, steel)
    put('spot', 0.716, 2.659, -1.37 - j * 0.839, 0.108, 0.017, 0.108, cream)
  }
  for (let j = 0; j < 4; j++) {
    const z = -2.11 - j * 2.181,
      t = frame(-3.21, z)
    t.foot(1.34, 1.869)
    t.put('board', 0, 0.745, 0, 1.188, 0.073, 0.784, 0xac7851)
    t.put('tube', 0, 0.36, 0, 0.084, 0.717, 0.084, iron)
    for (const s of S) {
      t.put('tube', 0, 0.422, s * 0.674, 0.452, 0.086, 0.452, wood)
      for (const k of S) t.box(k * 0.144, 0.205, s * 0.674, 0.058, 0.398, 0.049, iron)
    }
  }
  for (let j = 0; j < 3; j++) {
    const z = -3.78 - j * 2.18
    put('tube', -1.56, 0.489, z, 0.067, 0.978, 0.067, iron)
    put('tube', -1.56, 0.037, z, 0.376, 0.068, 0.376, iron)
    frame(-1.56, z).foot(0.35, 0.35)
    if (j < 2) box(-1.56, 0.93, z - 1.09, 0.021, 0.062, 2.18, iron)
  }
  frame(-1.56, -5.96).foot(0.055, 4.36)
}
function pokePrint(ctx) {
  ctx.save()
  ctx.fillStyle = '#92adb2'
  ctx.fillRect(0, 0, 512, 96)
  ctx.fillStyle = '#fffbe8'
  ctx.font = 'bold 69px Arial'
  ctx.fillText('POKÉ BAR', 256, 49, 478)
  ctx.fillStyle = '#23222d'
  ctx.fillRect(0, 96, 512, 160)
  for (let j = 0; j < 3; j++) {
    const x = 171 * j
    ctx.fillStyle = '#ffedbe'
    ctx.fillRect(x + 3, 100, 164, 152)
    ctx.fillStyle = '#453e66'
    ctx.fillRect(x + 6, 103, 158, 21)
    ctx.fillStyle = '#fff5de'
    ctx.font = 'bold 14px Arial'
    ctx.fillText(['BASE', 'POKÉ', 'TOPPINGS'][j], x + 85, 114)
    for (let k = 0; k < 7; k++) {
      ctx.fillStyle = k % 2 ? '#7c877e' : '#775963'
      ctx.fillRect(x + 14, 132 + 16 * k, 71 + ((j * 27 + k * 11) % 63), 4)
      ctx.fillRect(x + 139, 132 + 16 * k, 16, 4)
      ctx.fillRect(x + 14, 139 + 16 * k, 35 + ((j * 15 + k * 17) % 62), 2)
    }
  }
  ctx.restore()
}
function counter(g, w, n) {
  g.foot(w, 0.748)
  g.put('board', 0, 0.399, 0, w, 0.798, 0.748, 0x4a241a)
  g.box(0, 0.81, 0, w, 0.034, 0.758, cream)
  g.put('glass', 0, 0.99, 0, w, 0.351, 0.756, 0xd8e8f2)
  g.put('light', 0, 1.148, 0.314, w, 0.013, 0.014, 0xfff1c9)
  for (const s of S) g.put('metal', s * (w / 2 - 0.013), 0.975, 0.361, 0.018, 0.352, 0.017, gold)
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5 - n / 2) * w) / n
    g.box(t, 0.409, 0.382, w / n - 0.041, 0.565, 0.025, 0x643325)
    g.box(t, 0.409, 0.401, w / n - 0.087, 0.515, 0.022, 0x4d271d)
    g.box(t, 0.846, 0, w / n - 0.022, 0.032, 0.662, 0xece4d4)
    g.put('oval', t, 0.954, -0.173, 0.239, 0.205, 0.116, 0xfbf3e6)
    g.put('loop', t, 0.989, -0.109, 0.177, 0.173, 0.158, gold)
    g.put('gem', t, 0.921, -0.091, 0.036, 0.054, 0.035, i % 2 ? 0x206386 : 0x148480)
    for (let j = -1; j <= 1; j++) {
      g.box(t + 0.113 * j, 0.883, 0.181, 0.091, 0.047, 0.131, cream)
      g.put('ring', t + 0.113 * j, 0.919, 0.181, 0.052, 0.062, 0.051, gold)
      g.put('gem', t + 0.113 * j, 0.946, 0.181, 0.023, 0.021, 0.025, 0x9aebff)
    }
  }
}
function jewels({ frame, box, put, bounce }) {
  for (const s of S) {
    counter(frame(2.41 * s, -0.513, Math.PI), 2.38, 6)
    counter(frame(3.277 * s, -5.769, -s * R), 6.74, 16)
    for (let j = 0; j < 3; j++) {
      const g = frame(3.642 * s, -3.03 - j * 2.13, -s * R)
      g.box(0, 1.986, 0, 1.541, 1.267, 0.085, wood)
      g.box(0, 1.986, 0.069, 1.456, 1.192, 0.033, 0xf4e8c6)
      g.put('glass', 0, 1.986, 0.296, 1.455, 1.19, 0.024, 0x92aebe)
      for (let k = -1; k <= 1; k++) {
        g.put('oval', k * 0.427, 1.896, 0.164, 0.32, 0.439, 0.114, cream)
        g.put('loop', k * 0.427, 1.935, 0.233, 0.272, 0.294, 0.26, gold)
        g.put('gem', k * 0.427, 1.815, 0.249, 0.038, 0.061, 0.029, 0x46b1cf)
      }
      g.put('light', 0, 2.51, 0.196, 1.359, 0.04, 0.27, cream)
    }
  }
  counter(frame(-1.606, -2.69), 1.828, 4)
  counter(frame(-0.618, -2.94, 0.777), 0.68, 2)
  counter(frame(-0.381, -4.732, R), 3.158, 8)
  counter(frame(-1.517, -6.32, Math.PI), 2.932, 7)
  put('menu', 0, 1.824, -10.144, 6.918, 2.225, 0.08, cream)
  counter(frame(0.04, -9.587), 6.739, 16)
  box(0, 3.076, -5.11, 7.43, 0.066, 10.21, navy)
  for (const s of S) {
    box(s * 2.768, 2.944, -5.053, 1.44, 0.237, 10.1, cream)
    for (let j = 0; j < 8; j++) put('spot', s * 2.78, 2.813, -0.648 - j * 1.196, 0.145, 0.028, 0.145, cream)
  }
  for (const z of [-2.935, -7.62]) {
    box(0, 2.936, z, 4.287, 0.239, 0.69, cream)
    bounce(0, 2.58, z, 1.34)
  }
}
function picture(g, w, h, i, y = 1.592) {
  g.box(0, y, 0, w, h, 0.074, i % 3 ? iron : wood)
  g.box(0, y, 0.043, w - 0.083, h - 0.083, 0.029, gold)
  g.box(0, y, 0.064, w - 0.096, h - 0.096, 0.029, cream)
  g.put(
    'islandCanvas',
    0,
    y,
    0.086,
    w - 0.172,
    h - 0.172,
    0.025,
    [0, 0xff0000, 0x00ff00, 0xffff00, 0x0000ff, 0xff00ff, 0x00ffff, 0xffffff][i % 8],
  )
}
function exhibition({ frame, box, put, bounce }) {
  // Two shop windows, a central pier and a short hanging wall just inside.
  box(0, 1.552, -0.108, 0.91, 3.107, 0.277, stone)
  frame(0, -0.108).foot(0.91, 0.277)
  for (const x of [-4.17, 4.17])
    for (const s of S) {
      box(x + s * 1.21, 1.33, -0.083, 0.168, 2.66, 0.166, iron)
      box(x, 2.593, -0.084, 2.57, 0.132, 0.167, iron)
    }
  for (const s of S) {
    for (let i = 0; i < 4; i++)
      picture(frame(7.798 * s, -1.569 - i * 2.587, -s * R), 1.896, 1.327, i + (s + 1) * 2)
    for (let j = 0; j < 3; j++)
      picture(frame(s * (1.341 + j * 2.475), -11.302), 2.024, 1.551, j + (s + 1) * 2)
    for (let j = 0; j < 2; j++) {
      const g = frame(s * 3.961, -4.923, j * Math.PI)
      if (!j) {
        g.foot(4.671, 0.241)
        g.box(0, 1.344, 0, 4.671, 2.688, 0.241, cream)
      }
      for (let k = 0; k < 2; k++)
        picture(
          frame(s * 3.961 + (k - 0.5) * 2.117, -4.923 + (j ? -0.151 : 0.151), j * Math.PI),
          1.906,
          k ? 1.35 : 1.865,
          (k === 1 ? 5 : 2) + j + (s + 1) * 2,
        )
    }
    for (let j = 0; j < 4; j++) {
      const x = s * (j < 2 ? 2.054 + j * 0.919 : 1.248 + (j - 2) * 4.943),
        z = j < 2 ? -0.788 : -8.266
      const g = frame(x, z)
      g.foot(0.669, 0.648)
      g.box(0, 0.47, 0, 0.646, 0.94, 0.632, cream)
      g.put('light', 0, 0.949, 0, 0.64, 0.023, 0.634, 0xffefa8)
      if (j % 2)
        for (let k = 0; k < 3; k++)
          g.put('loop', 0, 1.264, 0, 0.527, 0.686, 0.379, k === 1 ? gold : 0x267776, k * 0.48, 0, k * 0.81)
      else {
        g.put('oval', 0, 1.212, 0, 0.383, 0.529, 0.348, 0x18618a)
        g.put('glass', 0, 1.227, 0, 0.427, 0.559, 0.382, 0x50b6ba)
      }
    }
    for (const x of [s * 1.146, s * 5.553]) {
      box(x, 3.039, -5.678, 0.058, 0.111, 11.299, iron)
      for (let j = 0; j < 8; j++) {
        const z = -0.752 - j * 1.372
        put('tube', x, 2.895, z, 0.127, 0.23, 0.127, iron)
        put('spot', x, 2.769, z, 0.114, 0.026, 0.114, cream)
      }
    }
    for (const z of [-2.738, -8.418]) bounce(s * 3.975, 2.411, z, 1.41)
  }
}
export const arcRooms = { [art]: exhibition, [hoku]: jewels, [poke]: pokeRoom }
// Original miniature seascapes printed only on framed canvases and the
// jewellery shop's feature wall. Lower half of atlas reserved for contact AO.
export function arcPrint(ctx, name) {
  if (name === poke) return pokePrint(ctx)
  if (name !== hoku && name !== art) return
  ctx.save()
  const mural = name === hoku
  for (let i = 0; i < (mural ? 1 : 8); i++) {
    ctx.save()
    const w = mural ? 512 : 128,
      h = mural ? 160 : 80
    ctx.translate((i % 4) * w, 96 + Math.floor(i / 4) * h)
    ctx.beginPath()
    ctx.rect(0, 0, w, h)
    ctx.clip()
    ctx.scale(w / 128, h / 80)
    const tone = mural ? 0 : i
    let seed = 71 + i
    function random() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let j = 0; j < 80; j++) {
      const light = 1 - Math.abs(j - 43) / 49
      ctx.fillStyle =
        j < 44
          ? 'hsl(' + (tone % 2 ? 200 - tone * 3 : 18 + tone * 3) + ',79%,' + (22 + light * 52) + '%)'
          : 'hsl(' + (185 + tone * 6) + ',66%,' + (15 + light * 30) + '%)'
      ctx.fillRect(0, j, 128, 1.2)
    }
    const sun = 72 + 32 * Math.sin(tone * 7)
    ctx.fillStyle = '#fff9cc'
    ctx.beginPath()
    ctx.arc(sun, 37 - tone * 1.3, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#32313f'
    for (let j = 0; j < 61; j++) {
      const y = 42 - (60 - j) * 0.22 * (1 + 0.54 * Math.sin(0.21 * j + i))
      ctx.fillRect(j, y, 1.3, 45 - y)
    }
    for (let j = 0; j < 170; j++) {
      ctx.fillStyle = j % 3 ? '#ffffff88' : '#ffe8a0'
      ctx.fillRect(random() * 128, 46 + random() * 34, 1 + random() * 3, 0.43)
    }
    if (!mural && i % 3 === 2) {
      for (let j = 0; j < 128; j++)
        for (let k = 0; k < 4; k++) {
          const y =
            45 +
            k * 9 -
            26 * Math.exp(-((j - 76) ** 2) / 612) * Math.sin(1 + k * 0.06) +
            Math.sin(j * 0.09 + k)
          ctx.fillStyle = ['#0e5175', '#12778a', '#228e9c', '#4aacaa'][k]
          ctx.fillRect(j, y, 1.2, 90 - y)
          ctx.fillStyle = '#fff8e2'
          ctx.fillRect(j, y, 1.1, random() * 3)
        }
    }
    if (!mural && i === 3) {
      ctx.fillStyle = '#1d3040'
      ctx.fillRect(0, 0, 128, 80)
      for (let j = 0; j < 280; j++) {
        ctx.save()
        ctx.translate(random() * 128, random() * 80)
        ctx.rotate(random() * 6.28)
        ctx.fillStyle = ['#028795', '#f19537', '#fdc686', '#052838', '#557191'][j % 5]
        ctx.fillRect(0, 0, random() * 26, 1 + random() * 4)
        ctx.restore()
      }
    }
    if (!mural && i === 6) {
      for (let j = 0; j < 128; j++) {
        const y = 34 + 15 * Math.cos(j * 0.09) + 8 * Math.sin(j * 0.13)
        ctx.fillStyle = '#264746'
        ctx.fillRect(j, y, 1.1, 80 - y)
        ctx.fillStyle = '#577452'
        ctx.fillRect(j, y, 1.1, 10 + random() * 4)
        if (j >= 32 && j < 39) {
          ctx.fillStyle = '#dceeee'
          ctx.fillRect(j, y, 1.1, 66 - y + random() * 4)
        }
      }
    }
    if (mural || i % 3 === 1)
      for (const s of S) {
        ctx.fillStyle = '#231827'
        for (let k = 0; k < 15; k++) {
          ctx.save()
          ctx.translate(s < 0 ? 0 : 128, 8)
          ctx.rotate((s < 0 ? 0 : Math.PI) + s * (k * 0.137 - 0.85))
          for (let j = 0; j < 21; j++) ctx.fillRect(j * 2.12, 0.011 * j * j, j * 0.054 + 1, 8 - j * 0.31)
          ctx.restore()
        }
      }
    ctx.restore()
  }
  ctx.restore()
}
