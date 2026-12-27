// 2211 Kuhio. Local +Z points to the sidewalk. The IHOP gable is between
// two facade bays. Landing depths and booth spacing are estimates.
export const ihop = 'IHOP',
  rivals = 'Rivals Waikiki'
export const maliaStairs = {
  [ihop]: { width: 3.84, glassWidth: 16.54, flights: [[0.408, 5]], rise: 5 * 0.153, door: 2.726 },
  [rivals]: { width: 3.984, flights: [[0.56, 6]], rise: 6 * 0.153, door: 3.254 },
}
export const maliaViews = {
  [ihop]: {
    entry: ['파란 차양 아래 계단', 0, -0.32, 0, 0.096],
    case: ['대기실과 안내대', -0.058, -3.26, 0.465, -0.124],
    salon: ['창가 홀과 칸막이', -2.867, -6.098, -0.666, -0.124],
    glass: ['창가 테이블과 거리', -3.618, -5.711, 2.944, -0.109],
  },
  [rivals]: {
    entry: ['거리에서 라운지로', 0, -0.382, 0, 0.136],
    case: ['스크린과 바', -0.214, -6.353, -0.924, 0.052],
    salon: ['안쪽 테이블', 0.318, -12.815, 0.826, -0.059],
    glass: ['유리문과 호텔 통로', 0.24, -4.706, 2.497, -0.062],
  },
}
const cream = 0xf4e4c8,
  brown = 0x753826,
  ink = 0x211e23,
  blue = 0x164784,
  navy = 0x303248,
  red = 0x9a4228,
  oak = 0xc39160,
  steel = 0xb7b2a4
const sides = [-1, 1]
function paving(f, columns) {
  const stone = [0xb3a28f, 0xb9aa98, 0xc5b7a5, 0xbcab95]
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < 6; j++) {
      const x = (i - (columns - 1) / 2) * 0.834
      f.box(x, 2.217, 0.232 + j * 0.561, 0.824, 0.04, 0.553, stone[(i * 3 + j * 5 + i * j) % 4])
    }
  }
}
export function breakfastFront(base) {
  const f = base.sub(4.174, 0.62)
  paving(f, 20)
  f.room(0, 3.817, 0, 16.54, 3.164, ihop, 3, 0, [0, 1.73, 0.065, 0])
  for (const s of sides) {
    f.box(s * 5.105, 2.817, 0.088, 6.353, 1.164, 0.285, cream)
    f.box(s * 5.105, 5.437, 0.47, 6.397, 0.197, 1.532, blue, 0.21)
    f.box(s * 5.105, 5.214, 1.197, 6.397, 0.197, 0.043, blue)
    for (let j = 0; j < 4; j++) {
      const x = s * (1.963 + j * 2.079)
      f.box(x, 4.354, 0.128, 0.079, 2.017, 0.113, ink)
      f.lamp(x, 5.169, 0.876, 2.37)
    }
    f.box(s * 5.455, 2.425, 0.652, 5.467, 0.373, 0.638, cream)
    f.box(s * 5.455, 2.616, 0.652, 5.364, 0.035, 0.536, brown)
    for (let j = 0; j < 13; j++) {
      const x = s * (2.954 + j * 0.412)
      f.plant(x, 2.627, 0.663, 0.361 + 0.22 * Math.sin(j * 5) ** 2, j + 1, true)
      if (j % 2 === 1) f.block(x, 0.643, 0.429)
    }
    const x = s * 1.916
    f.box(x, 3.777, 0.121, 0.425, 3.111, 0.479, 0xcdad85)
    f.box(x, 3.834, 0.374, 0.218, 1.661, 0.045, steel)
    f.solid('glow', x, 3.835, 0.421, 0.077, 0.952, 0.064, 0xffde98)
    f.beam([0, 6.381, 1.078], [s * 2.292, 5.449, 1.078], 0.141, brown)
    f.box(s * 1.124, 5.928, 0.557, 2.482, 0.118, 1.286, brown, 0, -s * 0.394)
  }
  for (let j = -10; j <= 10; j++) {
    const height = 1.016 - 0.084 * Math.abs(j)
    f.box(0.21 * j, 5.365 + height / 2, 0.862, 0.205, height, 0.129, 0xbc6132)
  }
  f.sign(0, 5.829, 1.022, 1.82, 0.522, 'IHOP', '#15548b', '#fff9de', 'bold SIZE Arial', 0.26, 0.74)
  f.sign(0.973, 4.715, 0.139, 0.709, 0.29, 'OPEN', '#2c2551', '#ff5e71', 'bold SIZE Arial')
}
export function loungeFront(base) {
  const f = base.sub(0, 0.49)
  paving(f, 10)
  f.room(0, 3.817, 0, 3.984, 3.164, rivals, 3, 0, [0, 1.73, 0.065, 0])
  for (const s of sides) {
    f.box(s * 3.074, 3.82, 0.063, 2.185, 3.195, 0.344, cream)
    f.box(s * 2.045, 3.807, 0.213, 0.161, 3.207, 0.204, 0x504744)
    const leaf = f.sub(s * 1.811, 0.58, -s * 0.29)
    for (const k of sides) {
      leaf.box(0, 3.438, k * 0.482, 0.045, 2.346, 0.044, steel)
      leaf.box(0, 3.438 + k * 1.147, 0, 0.045, 0.053, 0.964, steel)
    }
    leaf.box(-s * 0.061, 3.466, 0.382, 0.042, 0.484, 0.052, steel)
    f.lamp(s * 1.477, 5.133, 0.268, 2.711)
  }
  f.box(0, 5.817, 0.135, 8.356, 0.956, 0.478, cream)
  f.sign(0, 5.781, 0.403, 2.493, 0.526, 'RIVALS', '#ede2c9', '#272126', 'bold SIZE Georgia')
  const easel = f.sub(1.38, 1.028, -0.263)
  for (const s of sides) easel.box(0, 2.809, s * 0.169, 0.667, 1.151, 0.067, ink, 0, -s * 0.29)
  easel.sign(0, 2.923, 0.345, 0.602, 0.261, 'SPORTS BAR', '#211e20', '#ffe5c2', 'bold SIZE Arial')
  f.block(1.38, 1.028, 0.363)
}

function seat(g, length, tone) {
  g.foot(length, 0.634)
  g.box(0, 0.224, 0, length, 0.419, 0.6, brown)
  g.box(0, 0.474, 0, length, 0.127, 0.628, tone)
  g.box(0, 0.762, -0.249, length, 0.613, 0.138, 0x735446, 0, -0.081)
}
function syrups(g) {
  g.box(0, 0.827, 0, 0.289, 0.055, 0.189, ink)
  for (let j = -1; j <= 1; j++) {
    g.put('tube', j * 0.079, 0.916, 0, 0.069, 0.137, 0.079, j === 0 ? brown : 0x613220)
    g.put('tube', j * 0.079, 0.995, 0, 0.078, 0.035, 0.08, [ink, red, 0xdb982a][j + 1])
  }
}
export function breakfast(f) {
  const { box, put, frame, island, till, table, booth, fan, soffit, lamp } = f
  // Lobby seating, two separate counters and a return window.
  seat(frame(2.074, -4.473, -Math.PI / 2), 2.615, red)
  box(2.427, 1.563, -4.434, 0.131, 3.126, 3.348, 0xd4874a)
  box(2.338, 1.102, -4.453, 0.067, 0.114, 3.39, cream)
  island(0.817, -6.036, 0, 2.839, cream, navy, 0.966)
  island(-1.593, -3.957, Math.PI / 2, 1.291, cream, navy, 1.027)
  till(0.131, -5.86, 0.978)
  box(0.872, 1.53, -6.573, 3.144, 3.06, 0.145, navy)
  put('menu', 1.131, 1.856, -6.489, 1.219, 0.631, 0.033, cream)
  const divider = frame(-2.437, -4.851)
  divider.foot(0.126, 1.384)
  divider.box(0, 0.529, 0, 0.125, 1.058, 1.384, cream)
  divider.put('glass', 0, 1.827, 0, 0.039, 1.55, 1.384, steel)
  for (const s of sides) divider.box(0, 1.775, s * 0.691, 0.082, 1.584, 0.095, cream)
  divider.box(0, 2.628, 0, 0.104, 0.088, 1.436, cream)
  // Window banquettes and the three wood bands with framed prints.
  for (const s of sides) {
    booth(s * 5.411, -3.322, Math.PI, 4.993, brown, 3, red)
    booth(s * 7.768, -9.683, (-s * Math.PI) / 2, 7.385, red, 4, brown)
    for (const y of [1.224, 1.825, 2.438]) box(s * 8.161, y, -9.573, 0.105, 0.154, 7.686, oak)
    for (let i = 0; i < 4; i++) {
      const print = frame(s * 8.061, -6.956 - i * 1.771, (-s * Math.PI) / 2)
      print.box(0, 1.84, 0, 0.572, 0.599, 0.12, brown)
      print.box(0, 1.84, 0.072, 0.451, 0.479, 0.034, cream)
      print.put('oval', 0, 1.84, 0.112, 0.264, 0.283, 0.019, i % 2 ? oak : 0x887139)
    }
    for (const z of [-7.025, -10.11, -12.837]) {
      table(s * 4.253, z, oak, brown, false, 4)
      syrups(frame(s * 4.253, z))
    }
  }
  for (const x of [-1.868, 1.868]) {
    booth(x, -10.684, x < 0 ? -Math.PI / 2 : Math.PI / 2, 6.274, red, 3, oak)
    const rail = frame(x - Math.sign(x) * 0.376, -10.684)
    rail.foot(0.094, 6.189)
    rail.box(0, 0.538, 0, 0.089, 1.073, 6.196, cream)
    rail.box(0, 1.591, 0, 0.114, 0.079, 6.199, cream)
    for (let j = 0; j < 31; j++) rail.box(0, 1.312, 3.025 - j * 0.201, 0.037, 0.498, 0.046, cream)
  }
  island(0.022, -14.509, 0, 4.317, oak, navy)
  for (const s of sides) {
    soffit(0, -10.722 + s * 4.044, 14.209, 0.609, cream)
    put('light', 0, 2.832, -10.722 + s * 3.685, 13.696, 0.114, 0.052, 0xffecc4)
    fan(s * 3.943, -9.079, brown)
    lamp(s * 4.19, -12.944, 0.235, 2.294, cream)
  }
}
function tv(g, x, y, z, w, i) {
  const h = w * 0.563
  g.box(x, y, z, w, h, 0.081, ink)
  g.put('stallSign', x, y, z + 0.051, w - 0.047, h - 0.047, 0.018, [0, 0xff0000, 0x00ff00, 0xffff00][i % 4])
}
export function lounge(f) {
  const { box, frame, put, bar, table, bottles, round } = f
  bar(-1.932, -8.853, Math.PI / 2, 9.265, brown, ink, 0x472b24)
  bottles(-3.039, -8.867, Math.PI / 2, 9.032, 3)
  const screens = frame(-2.736, -8.864, Math.PI / 2)
  for (let j = 0; j < 8; j++) tv(screens, (j - 3.5) * 1.132, 2.43, 0.067, 1.108, j)
  for (let j = 0; j < 5; j++) {
    const z = -4.9 - j * 1.784
    table(2.167, z, 0x42302a, ink, true, 2, Math.PI / 2)
  }
  for (const s of sides) {
    box(s * 2.235, 2.946, -9.224, 0.166, 0.248, 11.523, ink)
    put('light', s * 2.222, 2.806, -9.224, 0.049, 0.022, 11.435, 0x5268dd)
    round(1.705 * s, -15.353, 0.496, brown, ink, 3)
  }
  for (let i = -1; i <= 1; i++) tv(frame(), i * 1.59, 2.193, -16.717, 1.516, i + 2)
  for (let j = 0; j < 7; j++) {
    const sign = frame(3.197, -4.78 - j * 1.365, -Math.PI / 2)
    sign.box(0, 1.709, 0, 0.869, 0.698, 0.083, ink)
    sign.box(0, 1.709, 0.05, 0.786, 0.619, 0.043, j % 2 ? navy : 0x793231)
    sign.put('oval', 0, 1.701, 0.083, 0.36, 0.399, 0.027, cream)
  }
}
// Four original score graphics share the existing menu atlas.
export function sportsScreens(c) {
  c.fillStyle = '#23202a'
  c.fillRect(0, 96, 256, 160)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 36px Georgia'
  c.fillStyle = '#f4ebcc'
  c.fillText('RIVALS', 128, 139)
  c.font = 'bold 19px Arial'
  c.fillText('SPORTS BAR', 128, 181)
  c.fillStyle = '#e4ac63'
  c.fillText('W A I K I K I', 128, 215)
  for (let i = 0; i < 4; i++) {
    c.save()
    c.translate(256 + (i % 2) * 128, 96 + Math.floor(i / 2) * 80)
    c.scale(128 / 114, 80 / 64)
    for (let j = 0; j < 10; j++) {
      c.fillStyle = i === 1 ? (j % 2 ? '#4580b0' : '#326e97') : j % 2 ? '#468139' : '#548c3c'
      c.fillRect(j * 11.4, 0, 11.5, 64)
    }
    c.strokeStyle = '#eee4cd'
    c.lineWidth = 0.8
    c.strokeRect(4, 5, 105, 54)
    c.strokeRect(4, 17, 12, 30)
    c.strokeRect(97, 17, 12, 30)
    c.beginPath()
    c.arc(56, 32, 9, 0, 2 * Math.PI)
    c.stroke()
    for (let j = 0; j < 18; j++) {
      c.fillStyle = j % 2 ? '#fffcee' : '#af2528'
      c.fillRect(13 + ((j * 29 + i * 13) % 87), 12 + ((j * 17 + i * 9) % 40), 1.83, 3)
    }
    c.fillStyle = '#131825'
    c.fillRect(4, 2, 61, 8)
    c.fillStyle = '#fcf6dd'
    c.textAlign = 'left'
    c.textBaseline = 'middle'
    c.font = 'bold 6px Arial'
    c.fillText('HNL   ' + i + '  –  ' + (3 - i) + '   OAH', 6, 6, 55)
    c.restore()
  }
}
