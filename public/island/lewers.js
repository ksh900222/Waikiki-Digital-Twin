// Waikiki Beach Walk, 227 Lewers. Retain the building grid and size the
// openings from the door-to-window ratios in each storefront photograph.
const pale = 0xfffaea,
  wood = 0xd7ac75,
  iron = 0x262527,
  walnut = 0x74412a,
  gold = 0xb68b47,
  half = Math.PI / 2
const lem = 'Lemuria Crystal Shop',
  pull = 'Pull-In',
  carl = 'Carludovica'
export const lewersViews = {
  [lem]: {
    entry: ['수정과 원목 선반', 0, -0.53, -0.18, -0.14],
    case: ['원석 진열장', -0.18, -2.02, -0.91, -0.26],
    cluster: ['수정 결정과 트레이', 0.06, -4.34, 1.22, -0.48],
    glass: ['미닫이 유리와 광장', -0.33, -3.63, 3.05, -0.09],
  },
  [pull]: {
    entry: ['의류 진열 테이블', 0, -0.48, -0.21, -0.22],
    case: ['접어 놓은 셔츠', 0.32, -2.44, -0.81, -0.57],
    rail: ['벽면 바지 걸이', 0.966, -4.56, 1.151, -0.25],
    glass: ['마네킹과 거리', -0.19, -2.18, 3.13, -0.17],
  },
  [carl]: {
    entry: ['모자 매장 통로', 0, -0.52, 0.05, -0.13],
    case: ['파나마 모자와 리본', -0.19, -2.35, 0.97, -0.41],
    lamp: ['붉은 펜던트와 거울', 0.21, -5.04, -1.08, 0.03],
    glass: ['입구와 쇼윈도', -0.08, -3.08, 3.12, -0.083],
  },
}
export const lewersFinishes = {
  [lem]: [0xf3eadc, 0xfffaf2, 0xad9d90, 0.16, 4],
  [pull]: [0xece7dd, 0xfffdf7, 0xc9c0ad, 0.21, 1],
  [carl]: [0xffefd6, 0xfffaf3, 0x995333, 0.31, 4],
}
export function lewersFront(f, name) {
  const hat = name === carl,
    black = name === pull,
    edge = hat ? 1.57 : black ? 2.907 : 1.986,
    end = hat ? 4.595 : 3.94
  const door = hat ? 0.484 : black ? 0.957 : 0.879,
    trim = hat ? 0xfdf6e9 : black ? iron : 0xb5b8b5
  const panes = [-1, 1].map((s) => [(s * (door + edge)) / 2, -0.011, 0.079, edge - door - 0.061, 3.017])
  // PULLIN's central door is folded back in the shop photograph.
  if (!black) for (const s of [-1, 1]) panes.push([(s * door) / 2, -0.403, 0.079, door - 0.034, 2.238])
  panes.push([0, 1.15, 0.079, 2 * door - 0.055, 0.742])
  if (!hat) {
    // The two neighbouring units share the same paved arcade.
    f.box(0, 2.216, 1.773, end * 2, 0.073, 3.546, 0x948a79)
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 11; i++)
        f.box(
          (i - 5) * 0.716,
          2.252,
          0.253 + j * 0.506,
          0.708,
          0.014,
          0.498,
          [0xc6b6a2, 0xbcae9d, 0xd2c3ac][(j * 3 + i + j * i) % 3],
        )
  }
  f.room(0, 3.79, 0.024, edge * 2, 3.11, name, hat ? 1 : 0, panes)
  for (const s of [-1, 1]) {
    const width = end - edge,
      x = (s * (end + edge)) / 2
    f.box(x, 3.922, 0.029, width, 3.531, 0.304, 0xb6a690)
    const count = hat ? 3 : 2
    for (let i = 0; i < count; i++)
      for (let j = 0; j < 6; j++) {
        f.box(
          x + ((i + 0.5) / count - 0.5) * width,
          2.529 + 0.586 * j,
          0.192,
          width / count - 0.014,
          0.574,
          0.075,
          [0xd4c4a9, 0xdacbb2, 0xd2c4b0][(i + j) % 3],
        )
      }
    f.box(x, 2.424, 0.22, width, 0.391, 0.122, 0x674c43)
    for (const u of [edge, door]) f.box(s * u, 3.805, 0.149, 0.069, 3.162, 0.118, trim)
    f.box((s * (door + edge)) / 2, 2.275, 0.15, edge - door, 0.086, 0.134, trim)
    if (!black) f.box(s * (hat ? 0.394 : 0.084), 3.327, 0.224, 0.024, 0.426, 0.047, trim)
    else f.box(s * 0.92, 3.307, 0.267, 0.048, 0.596, 0.049, 0xbcb8ad)
    f.solid('glow', s * 1.212, 5.431, 0.968, 0.146, 0.042, 0.146, pale)
    f.lamp(s * 1.212, 5.25, 0.968, 3.71)
  }
  f.box(0, 4.536, 0.149, edge * 2, 0.087, 0.121, trim)
  f.box(0, 5.576, 0.697, end * 2, 0.214, 2.124, hat ? 0xecebe3 : walnut)
  f.box(0, 5.368, 0.128, edge * 2, 0.113, 0.162, trim)
  if (hat) f.sign(0, 4.962, 0.199, 2.63, 0.369, 'CARLUDOVICA', '#d9d1be', '#31251e', 'SIZE Georgia')
  else if (black) f.sign(0, 4.941, 0.21, 2.012, 0.403, 'P U L L I N', '#171719', '#f8f7ef', 'bold SIZE Arial')
  else f.sign(0, 4.956, 0.209, 3.894, 0.683, 'L E M U R I A', '#282b2b', '#ece3c2', 'SIZE Georgia')
}
function panama(g, x, y, z, tone, band, scale = 1, a = 0) {
  const piece = (shape, h, w, d, c) =>
    g.put(shape, x, y + h * scale, z, w * scale, d * scale, w * 0.91 * scale, c, 0, 0, a)
  piece('panama', 0.088, 0.401, 0.175, tone)
  piece('tube', 0.063, 0.269, 0.047, band)

  g.box(
    x + 0.082 * scale,
    0.059 * scale + y,
    z + 0.094 * scale,
    0.068 * scale,
    0.039 * scale,
    0.028 * scale,
    band,
    0,
    0,
    a,
  )
}
function hats({ frame, desk, wall, lights, W, h, plant, bounce }) {
  const { put, box } = frame()
  for (const s of [-1, 1]) {
    const g = wall(s, -3.368, 0.328)
    g.foot(5.32, 0.61)
    g.put('board', 0, 0.459, 0, 5.317, 0.866, 0.575, walnut)
    for (let j = 0; j < 3; j++) {
      const y = 0.882 + j * 0.409
      g.put('board', 0, y, 0, 5.318, 0.045, 0.592, walnut)
      for (let i = 0; i < 11; i++) {
        const k = i + 3 * j + (s + 1) * 2,
          x = (i - 5) * 0.478
        const tone = [0xe6c596, 0xffedce, 0xbe915f, 0xf6f1de, 0x554d42, 0xefc886, 0xfffbef][k % 7]
        if (k % 3 === 0)
          for (let l = 0; l < 3; l++)
            g.put('tube', x, y + 0.04 + l * 0.032, 0.033, 0.398, 0.028, 0.364, l === 1 ? walnut : tone)
        panama(
          g,
          x,
          y + (k % 3 === 0 ? 0.121 : 0.026),
          0.034,
          tone,
          k % 4 ? iron : walnut,
          0.897 + 0.102 * Math.sin(k),
          k * 0.18,
        )
      }
    }
    const win = frame(s * 1.047, -0.351)
    win.foot(0.846, 0.507)
    for (let j = 0; j < 5; j++) {
      win.box(0, 0.195 + j * 0.411, 0, 0.876, 0.033, 0.469, walnut)
      for (const a of [-1, 1])
        panama(
          win,
          a * 0.208,
          0.218 + j * 0.411,
          0,
          [iron, 0xc65455, wood, pale, 0x495a79][(j + a + 1) % 5],
          a < 0 ? gold : iron,
          0.922,
        )
    }
    const m = frame(s * (W - 0.071), -4.922, -s * half)
    m.put('board', 0, 2.256, 0, 1.47, 0.947, 0.102, iron)
    m.put('glass', 0, 2.256, 0.066, 1.313, 0.793, 0.033, 0xc9c6bb)
    lights(s * 0.723, -3.83, 6.89)
  }
  for (const z of [-4.576, -6.443]) {
    box(-0.665, (2.443 + h) / 2, z, 0.019, h - 2.443, 0.019, iron)
    put('tube', -0.665, 2.315, z, 0.526, 0.359, 0.526, 0xb91119)
    put('spot', -0.665, 2.128, z, 0.504, 0.023, 0.504, 0xffbd70)
    for (let i = 0; i < 4; i++) put('tube', -0.665, 2.215 + i * 0.061, z, 0.532, 0.009, 0.532, 0x8f1d1b)
    bounce(-0.665, 2.06, z, 1.3)
  }
  desk(0.081, -7.121, 2.07, walnut)
  plant(-1.393, 0, -6.543)
}
const stones = [0x906695, 0x8666ae, 0xb79678, 0x79afa8, 0x494759, 0xf2d1d5, 0xd6e3e5, 0xf8eccd, 0x739b72]
function geode(g, x, y, z, seed, r) {
  g.put('rock', x, y + r * 0.32, z, r * 1.68, r * 0.724, r * 1.399, 0x726658)
  if (seed % 5 === 0) {
    g.put('rock', x, y + r * 1.16, z, 1.58 * r, 1.58 * r, 1.58 * r, stones[seed % 9])
    return
  }
  for (let j = 0; j < 7; j++) {
    const a = seed + j * 2.399,
      b = Math.sqrt(j) * r * 0.244
    const size = r * (1.63 - 0.114 * j + 0.233 * Math.sin(seed + j))
    g.put(
      seed % 3 ? 'quartz' : 'gem',
      x + b * Math.sin(a),
      y + 0.48 * r + size * 0.341,
      z + b * Math.cos(a),
      r * 0.61,
      size,
      r * 0.594,
      stones[(seed + (j % 2)) % stones.length],
      0.266 * Math.cos(a),
      -0.26 * Math.sin(a),
      a,
    )
  }
}
function minerals({ frame, desk, wall, W, lights }) {
  for (const s of [-1, 1]) {
    const g = wall(s, -3.459, 0.282)
    g.foot(5.819, 0.512)
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 1.154
      g.put('board', x, 1.298, 0, 0.049, 2.596, 0.489, wood)
    }
    for (let j = 0; j <= 5; j++) {
      const y = 0.126 + j * 0.486
      g.put('board', 0, y, 0, 5.812, 0.044, 0.483, wood)
      if (j === 5) break
      g.put('light', 0, y + 0.445, 0.183, 5.731, 0.014, 0.026, pale)
      for (let i = 0; i < 15; i++) {
        const x = (i - 7) * 0.384,
          seed = i * 7 + j * 5 + s + 2
        if (j === 4 && i % 3 === 1) {
          g.box(x, y + 0.167, 0, 0.237, 0.287, 0.037, pale, 0, -0.124)
          for (let k = -1; k <= 1; k++)
            g.put('loop', x + 0.061 * k, y + 0.206, 0.04, 0.05, 0.123, 0.086, gold)
        } else geode(g, x, y + 0.023, 0.016, seed, 0.126 + 0.056 * Math.cos(seed))
        g.box(x, y + 0.053, 0.221, 0.087, 0.046, 0.009, pale, 0, -0.25)
      }
    }
    const w = frame(s * 1.437, -0.314)
    w.foot(0.822, 0.407)
    w.box(0, 0.267, 0, 0.801, 0.534, 0.409, pale)
    if (s < 0) geode(w, 0, 0.543, 0, s + 9, 0.383)
    else {
      // Paired mineral wings on the right side of the window.
      w.put('metal', 0, 1.031, 0, 0.028, 0.996, 0.028, iron)
      for (const a of [-1, 1]) {
        for (const b of [-1, 1]) {
          const y = b > 0 ? 1.686 : 1.189
          const height = b > 0 ? 0.813 : 0.516
          w.put('rock', a * 0.183, y, 0, 0.318, height, 0.152, 0x505064, -a * b * 0.431)
          for (let i = -3; i <= 3; i++) {
            const v = i * height * 0.092
            w.put(
              'gem',
              a * (0.183 + b * v * 0.428),
              y + v,
              0.074,
              0.216 - i * i * 0.013,
              height * 0.204,
              0.132,
              i % 2 ? 0x8a88b2 : 0x706393,
              -a * b * 0.43,
            )
          }
        }
      }
    }
  }
  const t = frame(0.829, -4.615)
  t.foot(1.043, 1.69)
  t.put('board', 0, 0.443, 0, 1.029, 0.878, 1.665, wood)
  for (let j = -1; j <= 1; j++) {
    t.box(0, 0.897, j * 0.535, 0.929, 0.047, 0.506, pale)
    for (const s of [-1, 1]) t.put('board', 0, 0.934, j * 0.535 + s * 0.245, 0.922, 0.049, 0.019, wood)
    for (let k = -2; k <= 2; k++) {
      if (!j) geode(t, k * 0.17, 0.922, 0, 10 + k, 0.097)
      else
        for (let i = -1; i <= 1; i++)
          t.put(
            j < 0 ? 'rock' : 'quartz',
            k * 0.163,
            0.976,
            0.535 * j + i * 0.126,
            0.093,
            0.075 + 0.042 * Math.cos(k + i),
            0.093,
            stones[(i + k + 4) % 9],
            0.6,
            0.37 * k,
          )
    }
  }
  frame().put('logo', -0.24, 2.128, -8.31, 2.431, 0.411, 0.069, pale)
  desk(-0.24, -7.043, 2.552, pale)
  for (const s of [-1, 1]) lights(s * (W - 0.662), -3.714, 6.76)
}
export function mannequin(g, shirt, denim) {
  g.foot(0.689, 0.53)
  g.box(0, 0.037, 0, 0.63, 0.064, 0.478, iron)
  g.put('oval', 0, 1.706, 0, 0.198, 0.266, 0.211, iron)
  g.put('tube', 0, 1.532, 0, 0.116, 0.143, 0.113, iron)
  g.put('aloha', 0, 1.248, 0, 0.416, 0.559, 0.244, shirt)
  g.put('oval', 0, 1.478, 0, 0.489, 0.136, 0.247, shirt)
  for (const s of [-1, 1]) {
    g.put('fabric', s * 0.107, 0.566, 0, 0.17, 0.859, 0.195, denim, s * 0.037)
    g.put('oval', s * 0.121, 0.11, 0.052, 0.16, 0.129, 0.292, iron)
    g.put('oval', s * 0.261, 1.354, 0, 0.163, 0.316, 0.218, shirt, s * 0.33)
    g.put('oval', s * 0.304, 1.032, 0, 0.094, 0.492, 0.114, iron, s * 0.059)
  }
}
function trousers(g) {
  g.foot(2.671, 0.583)
  for (const s of [-1, 1]) g.box(s * 1.303, 1.044, 0, 0.045, 2.088, 0.041, iron)
  g.put('metal', 0, 2.024, 0, 2.67, 0.044, 0.05, iron)
  for (let i = 0; i < 17; i++) {
    const x = (i - 8) * 0.151,
      y = 1.274 + 0.025 * Math.cos(i)
    const shade = [0xf5f3dc, 0xe4ded4, iron, 0x33323a, 0xaea2a2, 0xdfdecc][Math.floor(i / 3)]
    g.put('loop', x, 1.996, 0, 0.096, 0.148, 0.162, gold, 0, 0, half)
    g.put('metal', x, 1.906, 0, 0.032, 0.028, 0.397, iron)
    for (const s of [-1, 1]) {
      g.put('metal', x, 1.863, 0.168 * s, 0.051, 0.097, 0.039, gold)
      g.put(
        i > 11 ? 'stripe' : 'fabric',
        x + s * 0.019,
        y + 0.056,
        0.103 * s,
        0.109,
        1.002,
        0.21,
        shade,
        0,
        0.026 * s,
        0.154,
      )
    }
    g.put('fabric', x, 1.808, 0, 0.122, 0.092, 0.423, shade, 0, 0, 0.154)
  }
}
function clothing({ frame, desk, wall, lights, rail, slab }) {
  for (const s of [-1, 1]) {
    mannequin(
      frame(s * 1.811, -0.526, s * -0.11),
      s === 1 ? 0xf7f5ec : 0x37758d,
      s === 1 ? 0x3f5979 : 0xb5aaa2,
    )
    rail(wall(s, -2.54), 2.671)
    trousers(wall(s, -5.424))
    lights(s * 1.568, -4.172, 7.576)
  }
  const t = frame(-0.795, -3.516)
  slab(t, 1.713, 1.318, 0.784, iron)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.401,
        z = (j - 1) * 0.399
      for (let k = 0; k < 4; k++)
        t.put(
          'fabric',
          x,
          0.811 + k * 0.046,
          z,
          0.346,
          0.044,
          0.361,
          [iron, pale, 0xb98757, 0x3e6477, 0x83937e][(i + k + 2 * j) % 5],
          0,
          0,
          0.048 * Math.sin(i + j + k),
        )
      t.box(x, 0.971, z + 0.089, 0.074, 0.008, 0.112, pale)
    }
  const { put } = frame()
  put('logo', 0.21, 2.143, -8.905, 2.814, 0.604, 0.062, pale)
  desk(0.342, -7.582, 2.412, iron)
}
export const lewersPlans = { [lem]: minerals, [pull]: clothing, [carl]: hats }
