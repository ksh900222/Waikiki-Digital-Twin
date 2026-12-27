// Beach Walk 280 and 298. Keep historic shop slugs for existing links.
// Ground level only. Width follows the mapped street edges, internal
// clearances are estimated from the shop and staircase photographs.
import { mannequin } from './lewers.js'
export const rock = 'Hard Rock Cafe',
  tommy = 'Tommy Bahamas Restaurant and Bar'
const coffeeWall = 0x362326,
  iron = 0x292629,
  linen = 0xfff4dd,
  oak = 0x965431,
  teak = 0x663520,
  brass = 0xd5a468,
  navy = 0x203653,
  red = 0xb53d32
const hRock = 3.973,
  hTom = 3.715
export function beachRowsNorth(rows) {
  return rows.map((row) => (row[4] === tommy ? [-383.4, -461.8, 1.5809, 19.8, tommy, 0, 4.1] : row))
}
export const northViews = {
  [rock]: {
    entry: ['록숍 입구', 0, -0.738, -0.178, -0.025],
    case: ['티셔츠와 기념품', 0.043, -2.526, -0.772, -0.159],
    wave: ['계단 위 기타 물결', -0.451, -6.85, 0.643, 0.333],
    wall: ['수집품 진열장', -2.582, -9.842, -0.935, -0.097],
    glass: ['접이식 유리문과 보도', -2.631, -3.144, -2.727, -0.031],
  },
  [tommy]: {
    entry: ['비치워크 정문', 0, -0.752, 0.079, -0.041],
    case: ['리조트웨어와 원목 테이블', 0.158, -2.889, -0.623, -0.143],
    stair: ['나선형 계단', 1.669, -5.461, 1.838, 0.081],
    home: ['홈 컬렉션과 향초', 3.724, -9.064, 1.106, -0.213],
    glass: ['쇼윈도와 가로수', -4.146, -2.422, -3.116, -0.059],
  },
}
export const northFinishes = {
  [rock]: [0xcfaa7c, 0x452c25, 0x837468, 0.157, -1],
  [tommy]: [0xf6eedb, 0xf6eacf, 0xd5a975, 0.231, 0],
}
function emblem(c, w, h) {
  c.fillStyle = '#eca737'
  c.beginPath()
  c.ellipse(w / 2, h / 2, w * 0.287, h * 0.484, 0, 0, Math.PI * 2)
  c.fill()
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#872529'
  c.font = 'italic bold 25px Georgia'
  c.save()
  c.translate(w / 2, h * 0.425)
  c.scale(2.48, 0.84)
  c.fillText('Hard Rock', 0, 0, w * 0.374)
  c.restore()
  c.font = 'bold 11px Arial'
  c.fillText('C A F E', w / 2, h * 0.771, w * 0.412)
}
function bahama(c, w, h) {
  c.fillStyle = '#47372d'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'italic bold 34px Georgia'
  c.fillText('Tommy Bahama', w / 2, h * 0.373, w * 0.958)
  c.font = 'bold 10px Arial'
  c.fillText('RESTAURANT  |  ROOF LOUNGE', w / 2, h * 0.845, w * 0.774)
}
export function northFront(f, name) {
  if (name === rock) rockFront(f)
  else tomFront(f)
}
function rockFront(f) {
  const g = f.sub(0, 0.463),
    w = 10.94,
    panes = []
  for (const s of [-1, 1]) {
    panes.push([s * 4.459, -0.341, 0.077, 1.577, 2.948])
    for (const x of [3.523, 5.386]) {
      g.solid('koa', s * x, 4.331, 0.193, 0.276, 4.218, 0.381, oak)
      g.solid('brass', s * x, 2.41, 0.19, 0.281, 0.328, 0.396, iron)
    }
    g.solid('koa', s * 4.459, 2.382, 0.127, 1.793, 0.296, 0.254, oak)
    g.solid('koa', s * 4.459, 5.512, 0.127, 1.79, 0.197, 0.254, oak)
    for (let j = 0; j < 3; j++) g.box(s * (3.33 - j * 0.091), 3.798, 0.126, 0.061, 3.115, 0.348, teak)
    g.solid('koa', s * 5.472, 7.274, 0.212, 0.362, 4.781, 0.432, oak)
  }
  g.room(0, 2.235 + hRock / 2, 0, w, hRock, rock, 4, panes, [0, 3.064, 0.042, 0])
  g.box(0, 5.703, 0.144, w, 0.258, 0.329, teak)
  g.box(0, 6.663, 0.28, 11.55, 0.251, 0.976, iron)
  for (let j = -29; j <= 29; j++) {
    g.box(j * 0.181, 6.171, 0.146, 0.033, 0.756, 0.041, brass)
    g.box(j * 0.181, 7.348, 0.748, 0.041, 1.21, 0.046, iron)
  }
  g.solid('koa', 0, 7.955, 0.748, 11.195, 0.107, 0.132, teak)
  // Open balcony. The survey shell ends below the actual eaves.
  g.solid('koa', 0, 9.594, -3.069, 11.972, 0.272, 9.105, teak)
  g.box(0, 8.05, -7.513, 10.904, 3.183, 0.199, coffeeWall)
  g.solid('koa', 0, 6.624, -3.753, 10.939, 0.253, 7.648, oak)
  for (const x of [-5.33, 5.33]) {
    g.box(x, 8.001, -3.721, 0.185, 3.083, 7.516, coffeeWall)
    g.solid('koa', x, 8.648, 0.48, 0.241, 2.06, 0.286, oak, 0.568)
  }
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.019
    g.plant(x, 7.689, 0.504, 0.537 + 0.118 * Math.sin(i * 1.76), i + 12, true)
    const y = 8.339 + 0.317 * Math.cos(i * 0.784)
    g.box(x, y + 0.527, -1.166, 0.023, 1.092, 0.023, iron)
    g.solid('ball', x, y, -1.166, 0.401, 0.518, 0.162, i % 2 ? red : brass)
    g.solid('ball', x, y + 0.204, -1.166, 0.284, 0.321, 0.15, i % 2 ? red : brass)
    g.box(x, y + 0.513, -1.166, 0.066, 0.788, 0.107, teak)
  }
  for (const x of [-3.88, 0, 3.88]) {
    g.solid('glow', x, 9.406, -1.636, 0.953, 0.069, 0.181, 0xffc682)
    g.lamp(x, 8.917, -1.421, 3.328)
  }
  for (let j = -7; j <= 7; j++) g.solid('koa', j * 0.784, 9.408, 0.473, 0.161, 0.246, 2.195, oak)
  g.sign(0, 7.331, 0.851, 3.53, 2.012, emblem, '#2d2b2a')
  for (const x of [-3.93, 3.93]) {
    g.lamp(x, 5.398, 0.734, 3.735)
    g.solid('glow', x, 5.522, 0.389, 1.107, 0.043, 0.08, 0xffce88)
  }
}
function tomFront(f) {
  const g = f.sub(0, 0.439),
    panes = []
  // Open middle portal, with folded leaves and glazed display bays.
  for (const s of [-1, 1]) {
    for (const x of [3.168, 5.117, 7.066]) {
      panes.push([x * s, -0.127, 0.082, 1.858, 3.111])
      g.solid('koa', x * s, 2.417, 0.111, 1.935, 0.367, 0.219, teak)
    }
    for (const x of [2.194, 4.143, 6.092, 8.041]) g.solid('koa', s * x, 4.092, 0.126, 0.082, hTom, 0.28, teak)
    for (const x of [2.158, 6.071, 9.353]) {
      g.solid('plaster', s * x, 6.891, 0.275, x === 9.353 ? 1.036 : 0.645, 9.384, 0.645, linen)
      g.box(s * x, 2.657, 0.285, x === 9.353 ? 1.078 : 0.697, 0.854, 0.677, iron)
      g.box(s * x, 5.124, 0.734, 0.249, 0.668, 0.286, iron)
      g.solid('glow', s * x, 5.124, 0.776, 0.18, 0.462, 0.24, 0xffdfaf)
      g.lamp(s * x, 5.082, 0.894, 2.114)
    }
  }
  g.room(0, 2.235 + hTom / 2, 0, 17.76, hTom, tommy, 0, panes, [0, 1.825, 0.051, 0])
  g.solid('plaster', 0, 6.719, 0.227, 19.75, 1.521, 0.514, linen)
  g.sign(0, 6.819, 0.509, 3.481, 0.918, bahama, '#fff4dd')
  for (const x of [-7.838, -4.109, 0, 4.109, 7.838]) {
    const span = x === 0 ? 3.773 : 3.297
    g.box(x, 5.994, 0.973, span, 0.099, 1.473, 0x70645d, 0.232)
    g.box(x, 5.794, 1.685, span, 0.204, 0.076, 0x61544e)
    g.box(x, 8.994, 0.145, span, 2.988, 0.153, 0x41312a)
    for (const s of [-1, 1]) g.solid('koa', x + s * span * 0.487, 8.868, 0.324, 0.099, 3.004, 0.177, teak)
    g.solid('koa', x, 10.287, 0.367, span, 0.228, 0.208, teak)
    g.solid('koa', x, 9.574, 0.341, 0.034, 1.201, 0.034, iron)
    g.solid('ball', x, 9.034, 0.361, 0.652, 0.574, 0.427, oak)
    g.solid('glow', x, 8.831, 0.435, 0.453, 0.076, 0.199, 0xffd18c)
    g.box(x, 7.554, 0.484, span, 0.085, 0.231, teak)
    g.box(x, 8.433, 0.557, span, 0.072, 0.093, teak)
    for (let j = -8; j <= 8; j++) g.box(x + (j * span) / 17, 7.979, 0.55, 0.037, 0.869, 0.043, iron)
  }
}
export function northCanvas(c, name) {
  c.fillStyle = name === rock ? '#312320' : '#eeddc7'
  c.fillRect(0, 0, 512, 256)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const labels =
    name === rock
      ? ['Hard Rock', 'ROCK SHOP', 'H O N O L U L U', 'COLLECTIBLES']
      : ['Tommy Bahama', 'ISLAND LIFE', 'HOME', 'SWIM']
  labels.forEach((t, i) => {
    c.font = i ? 'bold 42px Arial' : 'italic bold 57px Georgia'
    c.fillStyle = name === rock ? (i ? '#fdf1e0' : '#ffc35b') : '#65472b'
    c.fillText(t, 256, 32 + 64 * i, 488)
  })
}
function folded(g, tones) {
  g.foot(2.416, 1.179)
  for (const s of [-1, 1]) g.put('board', s * 1.144, 0.422, 0, 0.12, 0.844, 1.139, teak)
  for (const y of [0.183, 0.824]) {
    g.put('board', 0, y, 0, 2.424, 0.073, 1.183, oak)
    for (let j = 0; j < 5; j++)
      for (const s of [-1, 1])
        for (let k = 0; k < (j === 1 ? 5 : 3); k++) {
          g.put(
            'fabric',
            (j - 2) * 0.446 + 0.01 * Math.sin(k),
            y + 0.061 + k * 0.055,
            s * 0.279,
            0.406,
            0.054,
            0.426,
            tones[(j + k + (s + 1)) % tones.length],
            0,
            0,
            k * 0.015,
          )
        }
  }
}
function guitar(g, x, y, z, col) {
  // Two lobes, pick guard, bridge, neck and tuning pegs, face up the stairwell.
  g.put('oval', x, y, z, 0.365, 0.434, 0.091, col)
  g.put('oval', x, y + 0.207, z, 0.296, 0.268, 0.084, col)
  g.put('oval', x + 0.028, y + 0.105, z + 0.038, 0.156, 0.221, 0.022, linen)
  g.box(x, y - 0.023, z + 0.05, 0.157, 0.037, 0.018, iron)
  g.box(x, y + 0.484, z, 0.069, 0.718, 0.06, teak)
  g.box(x, y + 0.847, z, 0.096, 0.161, 0.059, col)
  for (let j = 0; j < 3; j++) g.box(x, y + 0.796 + j * 0.05, z, 0.147, 0.019, 0.024, brass)
  for (const s of [-1, 1]) g.box(x + s * 0.017, y + 0.376, z + 0.054, 0.006, 0.81, 0.006, linen)
}
function rockShop(f) {
  const { frame, h, rail, wall, lights, desk, rack, bounce } = f,
    g = frame()
  const tones = [iron, linen, red, 0x395d70, 0xcca456]
  for (const s of [-1, 1]) {
    lights(s * 3.975, -7.473, 14.114)
    rail(wall(s, -2.78), 3.659)
    rail(wall(s, -6.422), 3.339)
    rack(wall(s, -10.237), 3.755, 5, 'hat')
    for (let j = 0; j < 6; j++)
      g.put('board', s * 4.749, h - 0.125, -1.316 - 2.589 * j, 1.433, 0.247, 0.138, teak)
    for (const x of [1.968, 3.577]) mannequin(frame(s * x, -3.713, -s * 0.157), x > 3 ? linen : iron, navy)
    folded(frame(s * 2.738, -5.534), tones)
  }
  for (const s of [-1, 1]) {
    const display = wall(s, -7.752, 0.263)
    for (let i = -3; i <= 3; i++) {
      const x = i * 1.339
      display.box(x, 2.354, 0.033, 1.205, 0.151, 0.193, teak)
      display.put('islandTee', x, 2.886, 0.066, 0.657, 0.663, 0.163, tones[(i + 3) % 5])
      for (const arm of [-1, 1])
        display.put(
          'fabric',
          x + arm * 0.371,
          3.065,
          0.067,
          0.254,
          0.236,
          0.139,
          tones[(i + 3) % 5],
          arm * 0.296,
        )
    }
  }
  desk(2.415, -1.243, 1.982, iron)
  g.put('stallSign', 2.415, 0.62, -0.813, 1.233, 0.269, 0.02, 0)
  desk(-2.534, -12.764, 3.442, teak)
  g.put('stallSign', -2.434, 2.597, -15.448, 3.509, 0.609, 0.064, 0xff0000)
  g.put('stallSign', -2.434, 2.048, -15.447, 2.55, 0.26, 0.064, 0x00ff00)
  rack(frame(-2.484, -15.147), 4.385, 4, 'gift')
  for (const x of [-4.937, 4.937])
    for (const z of [-3.531, -6.82, -10.187]) {
      const a = frame(x, z, (-Math.sign(x) * Math.PI) / 2)
      a.put('stallSign', 0, 2.586, 0, 2.359, 0.421, 0.083, z < -9 ? 0xffff00 : 0xff0000)
    }
  // Flights stop at the upper-floor boundary. The clearance under the installation stays walkable.
  for (let j = 0; j < 22; j++) {
    const y = 0.176 * (j + 1),
      z = -8.353 - 0.301 * j
    const tread = frame(2.298, z)
    tread.foot(2.17, 0.302)
    tread.put('board', 0, y / 2, 0, 2.17, y, 0.303, teak)
    tread.box(0, y, 0, 2.202, 0.042, 0.328, brass)
    if (j < 22)
      for (const s of [-1, 1]) {
        tread.box(s * 1.053, y + 0.484, 0, 0.043, 0.968, 0.043, iron)
        tread.box(s * 1.053, y + 0.98, 0, 0.078, 0.075, 0.384, oak, 0, 0.529)
      }
  }
  for (let j = 0; j < 8; j++)
    for (let i = -2; i <= 2; i++) {
      const x = 1.703 + i * 0.476 + 0.527 * Math.sin(j * 0.547),
        z = -4.031 - j * 0.8
      const y = 2.554 + 0.302 * Math.sin(0.48 * j + 0.28 * i) + 0.046 * j
      const a = frame(x, z, 0.173 * Math.sin(i + j))
      guitar(a, 0, y, 0, tones[(j * 3 + i + 2) % 5])
      a.box(0, (y + h) / 2, 0, 0.008, h - y, 0.008, iron)
    }
  bounce(1.53, 2.35, -7.856, 3.524)
}
function spiral(frame) {
  const x = 4.821,
    z = -4.024
  frame(x, z).foot(3.789, 3.789)
  const center = frame(x, z)
  center.put('tube', 0, 1.806, 0, 0.31, 3.612, 0.31, oak)
  for (let j = 0; j < 23; j++) {
    const a = -1.914 + j * 0.211,
      y = 0.16 * (j + 1)
    const g = frame(x + Math.sin(a) * 1.017, z + Math.cos(a) * 1.017, a)
    g.put('board', 0, y, 0, 0.423, 0.117, 1.71, teak)
    if (j < 22) {
      g.box(0, y + 0.47, 0.824, 0.044, 0.947, 0.044, iron)
      g.put('board', 0, y + 0.968, 0.822, 0.468, 0.064, 0.076, oak, 0.386)
    }
  }
}
function resort(f) {
  const { frame, wall, rail, h, lights, rack, drum, desk, plant, bounce } = f,
    g = frame()
  const tones = [0xf3b78c, 0xdf8274, navy, 0x287787, linen]
  spiral(frame)
  for (const s of [-1, 1]) {
    for (const x of [2.159, 6.071]) {
      g.box(s * x, h / 2, -0.139, 0.653, h, 0.278, linen)
      frame(s * x, -0.139).foot(0.653, 0.278)
    }
    for (const x of [3.236, 5.014, 7.369])
      mannequin(frame(s * x, -0.771, -s * 0.276), tones[Math.floor(x + 3 * s + 5) % 5], s > 0 ? navy : linen)
    for (const z of [-2.661, -6.857, -11.205]) {
      const display = wall(s, z, 0.344)
      display.put('board', 0, 2.135, 0, 3.721, 0.077, 0.676, oak)
      for (let j = -3; j <= 3; j++)
        for (let k = 0; k < 3; k++)
          display.put(
            'fabric',
            j * 0.449,
            2.217 + k * 0.074,
            0.033,
            0.418,
            0.068,
            0.411,
            tones[(j + 3 + k) % 5],
          )
    }
    for (const z of [-2.661, -6.857, -11.205]) rail(wall(s, z), 3.447)
    for (const x of [1.871, 7.182]) lights(s * x, -7.621, 14.218)
    for (let j = 0; j < 7; j++)
      if (s < 0 || j === 0 || j > 2)
        g.put('board', s * 4.255, h - 0.118, -1.118 - j * 2.227, 8.366, 0.236, 0.207, 0xc99461)
  }
  for (const [x, z] of [
    [-2.671, -4.327],
    [2.173, -10.019],
    [-5.461, -11.13],
  ]) {
    g.put('tube', x, 3.369, z, 0.059, 0.644, 0.059, iron)
    g.put('tube', x, 3.081, z, 0.331, 0.189, 0.331, iron)
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 0.4
      g.put(
        'board',
        x + 0.497 * Math.sin(a),
        3.121,
        z + 0.497 * Math.cos(a),
        0.19,
        0.038,
        0.816,
        teak,
        0.112,
        0,
        a,
      )
    }
  }
  folded(frame(-2.42, -4.843), tones)
  folded(frame(1.844, -7.743), tones)
  folded(frame(-5.312, -9.223, Math.PI / 2), tones)
  for (const z of [-3.161, -6.45, -12.491]) rail(frame(-5.472, z), 3.244)
  for (const z of [-8.133, -11.116]) rail(frame(-1.839, z), 2.788)
  desk(-2.898, -13.909, 4.168, teak)
  g.put('stallSign', -2.891, 2.113, -16.393, 3.896, 0.613, 0.058, 0)
  rack(frame(-6.452, -15.987), 3.714, 4, 'hat')
  // A diagonal wall follows the narrowing Kalakaua end of the footprint.
  const end = frame(6.277, -14.474, -0.249)
  end.foot(4.881, 0.137)
  end.put('board', 0, h / 2, 0, 4.881, h, 0.137, 0x412e24)
  end.put('stallSign', 0, 2.399, 0.133, 2.962, 0.423, 0.064, 0x00ff00)
  for (const x of [2.387, 5.567]) rack(frame(x, -12.982), 2.979, 4, 'gift')
  for (const z of [-8.19, -10.81]) {
    const x = 5.996
    drum(x, z, 0.839, 0.841, teak)
    g.put('tube', x, 0.852, z, 1.702, 0.058, 1.702, linen)
    for (let j = 0; j < 14; j++) {
      const u = x + 0.593 * Math.sin(j * 0.449),
        v = z + 0.593 * Math.cos(j * 0.449)
      g.put('tube', u, 0.983, v, 0.157, 0.209, 0.157, tones[j % 5])
      g.put('tube', u, 1.094, v, 0.153, 0.019, 0.153, brass)
    }
    g.box(x, 2.926, z, 0.023, 1.415, 0.023, iron)
    g.put('cone', x, 2.341, z, 0.481, 0.449, 0.481, brass)
    g.put('spot', x, 2.122, z, 0.314, 0.04, 0.314, linen)
    bounce(x, 1.948, z, 2.591)
  }
  plant(-4.87, 0, -4.688)
  plant(2.453, 0, -3.593)
  g.put('oval', -7.824, 1.363, -14.325, 0.692, 2.719, 0.149, 0x2c8a91, -0.164)
  g.box(-7.824, 1.363, -14.238, 0.038, 2.566, 0.022, linen, -0.164)
}
export const northPlans = { [rock]: rockShop, [tommy]: resort }

// A recessed stairwell keeps the last treads and handrail clear of the
// suspended ceiling without creating an upper-floor navigation target.
export function northCeiling(room, g) {
  const {
    name,
    h,
    spec: { width, depth },
  } = room
  const [x, z, w, d] = name === rock ? [2.298, -12.469, 2.536, 5.513] : [4.821, -4.024, 4.142, 4.142]
  const X = width / 2 + 0.1,
    finish = northFinishes[name][1]
  function panel(l, r, b, f) {
    g.box((l + r) / 2, h + 0.047, (b + f) / 2, r - l, 0.094, f - b, finish)
  }
  panel(-X, X, -depth - 0.06, z - d / 2)
  panel(-X, X, z + d / 2, 0.05)
  panel(-X, x - w / 2, z - d / 2, z + d / 2)
  panel(x + w / 2, X, z - d / 2, z + d / 2)
  g.put('board', x, h + 2.171, z, w + 0.187, 0.146, d + 0.187, teak)
  for (const s of [-1, 1]) {
    g.box(x + s * (w / 2 + 0.056), h + 1.067, z, 0.112, 2.134, d + 0.212, finish)
    g.box(x, h + 1.067, z + s * (d / 2 + 0.056), w, 2.134, 0.112, finish)
    g.put('board', x + (s * w) / 2, h - 0.045, z, 0.127, 0.204, d + 0.113, oak)
    g.put('board', x, h - 0.045, z + (s * d) / 2, w, 0.204, 0.127, oak)
    g.put('light', x + s * w * 0.43, h + 1.641, z, 0.056, 0.049, d * 0.912, linen)
    for (let j = -6; j <= 6; j++)
      g.box(x + s * (w / 2 - 0.083), h + 0.471, z + (j * d) / 13, 0.03, 0.952, 0.036, iron)
    g.put('board', x + s * (w / 2 - 0.083), h + 0.96, z, 0.069, 0.068, d, oak)
  }
}
