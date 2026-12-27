// Center of Waikiki, 2284 Kalakaua C-130. The former Foot Locker outline
// on the leasing plan (sheet 3) steps left at the back. Dimensions and
// positions between the photographed bays are estimates.
// https://www.thebeallcorporation.com/pdfs/Center-of-Waikiki.pdf
// https://alohasmile-hawaii.com/sports/61289/
export const aloViews = {
  entry: ['유리문과 진열대', 1.71, -0.54, 0, -0.12],
  display: ['세이지 컬렉션', 0.94, -3.38, 0.13, -0.204],
  mirror: ['전신거울과 의류 진열대', 0.28, -4.77, -1.04, -0.09],
  wall: ['벽면 레일과 운동 포스터', 3.03, -4.84, 1.85, 0.015],
  socks: ['캡과 양말 진열대', 1.25, -9.79, 0.33, -0.39],
  studio: ['목재 칸막이와 컬러 컬렉션', 0.7, -14.27, -0.14, -0.164],
  mats: ['요가 매트와 소품', 3.14, -23.95, 1.57, -0.114],
  rear: ['안쪽 확장 구역', 0.32, -28.69, -1.78, -0.112],
  glass: ['쇼윈도와 칼라카우아 거리', 3.41, -3.28, -2.92, -0.128],
}
const ink = 0x202125,
  ivory = 0xf4f1e8,
  sage = 0xa3b293,
  oak = 0xc29e76,
  steel = 0xbfbab0
const sides = [-1, 1],
  R = Math.PI / 2
export function aloFront(f, w, y, h, top) {
  const panes = []
  for (const s of sides) {
    const pier = (w - 6.42) / 2
    f.solid('plaster', (s * (w - pier)) / 2, y, 0.319, pier, h, 0.46, ivory)
    for (let i = 0; i < 3; i++) {
      const x = s * (1.16 + i * 0.82)
      panes.push([x, 0, 0.109, 0.808, h])
      f.box(x + s * 0.41, y, 0.44, 0.044, h, 0.063, steel)
      for (const t of sides) f.box(x, y + t * (h / 2 - 0.078), 0.442, 0.819, 0.155, 0.07, steel)
    }
    f.box(s * 0.75, y, 0.46, 0.05, h, 0.137, steel)
    const leaf = f.sub(s * 0.75, 0.472, -s * 1.27)
    leaf.pane(s * 0.375, y, 0, 0.75, h - 0.094)
    for (const t of sides) leaf.box(s * 0.375, y + t * (h / 2 - 0.054), 0, 0.75, 0.109, 0.047, steel)
    leaf.box(s * 0.734, y, 0, 0.034, h, 0.038, steel)
    leaf.solid('brass', s * 0.634, y - 0.25, 0.034, 0.026, 0.65, 0.034, steel)
  }
  f.room(0, y, 0.31, 6.42, h, 'alo', 0, panes, [0, 0.75, 0.027, 0])
  f.box(0, top - 0.385, 0.381, w, 0.812, 0.456, ivory)
  f.box(0, top - 0.739, 0.72, 6.82, 0.075, 0.854, ink)
  f.sign(0, top - 0.344, 0.626, 1.16, 0.604, 'alo', '#f4f1e8', '#202125', 'bold SIZE Arial')
  for (const s of sides)
    for (let j = 0; j < 3; j++) f.box(s * 0.897, top - 0.267 - j * 0.104, 0.632, 0.512, 0.034, 0.058, steel)
}
export function furnishAlo({ frame, h, plant, till, bounce }) {
  const { put, box } = frame()
  const tones = [ivory, sage, 0x554639, ink, 0xe0decb, 0x58756b, 0x1b8d91, 0xfb7739, 0x347abc]
  // Rear return on the left. Keep its full footprint out of the walking mesh.
  frame(-4.11, -12.93).foot(3.42, 25.86)
  box(-4.11, h / 2, -12.93, 3.42, h, 25.86, ivory)
  for (let j = 0; j < 16; j++)
    for (const x of [-0.62, 2.38]) {
      const z = -0.82 - 2 * j
      box(x, h - 0.009, z, 0.196, 0.022, 0.094, ink)
      for (const s of sides) put('spot', x + s * 0.048, h - 0.025, z, 0.063, 0.026, 0.063, ivory)
    }
  function stacks(g, x, z, y, c, count = 4) {
    for (let i = 0; i < count; i++) {
      g.put('fabric', x, y + 0.032 + i * 0.059, z, 0.364, 0.06, 0.29, c, 0, 0, 0.025 * Math.sin(i * 13 + x))
      g.box(x - 0.096, y + 0.036 + i * 0.059, z + 0.147, 0.043, 0.015, 0.006, ivory)
    }
  }
  function podium(x, z, len, depth, y, index) {
    const g = frame(x, z)
    g.foot(len, depth)
    g.put('board', 0, y / 2, 0, len, y, depth, oak)
    for (let j = 0; j < 3; j++)
      for (const s of sides)
        stacks(g, (j - 1) * len * 0.295, s * depth * 0.245, y, tones[(index + j) % tones.length], 3 + j)
  }
  function figure(x, z, top, bottom, short) {
    const g = frame(x, z)
    g.foot(0.57, 0.52)
    g.box(0, 0.026, 0, 0.57, 0.052, 0.52, ink)
    for (const s of sides) {
      g.put('oval', s * 0.119, 0.108, 0.034, 0.115, 0.127, 0.262, ink)
      g.put('tube', s * 0.11, 0.54, 0, 0.117, 0.847, 0.132, ink)
      g.put('fabric', s * 0.102, short ? 0.873 : 0.589, 0, 0.182, short ? 0.35 : 0.901, 0.21, bottom)
      g.put('upholstery', s * 0.244, 1.383, 0, 0.133, 0.325, 0.19, top, s * 0.14)
      g.put('oval', s * 0.274, 1.088, 0.016, 0.095, 0.464, 0.103, ink, s * 0.056)
    }
    g.put('upholstery', 0, 1.278, 0, 0.432, 0.522, 0.247, top)
    g.put('oval', 0, 1.494, 0, 0.532, 0.196, 0.255, top)
    g.put('tube', 0, 1.613, 0, 0.131, 0.16, 0.131, ink)
    g.put('oval', 0, 1.794, 0, 0.199, 0.285, 0.228, ink)
    g.box(0.125, 1.42, 0.128, 0.046, 0.021, 0.007, ivory)
  }
  figure(-0.33, -1.04, ivory, ink, false)
  figure(3.93, -1.08, ink, ink, true)
  figure(1.12, -6.56, sage, sage, true)
  figure(1.81, -6.56, sage, ivory, false)
  podium(1.92, -7.64, 2.59, 1.39, 0.714, 0)
  podium(3.02, -6.39, 1.41, 1.088, 0.442, 1)
  // Continuous light slots and black uprights frame the rail bays.
  function rail(x, z, a, idx) {
    const g = frame(x, z, a)
    g.foot(3.24, 0.698)
    g.put('board', 0, 0.073, 0, 3.24, 0.146, 0.67, oak)
    g.put('board', 0, 2.02, -0.059, 3.23, 0.067, 0.56, oak)
    g.put('light', 0, 1.979, -0.21, 3.181, 0.021, 0.046, ivory)
    for (const s of sides) g.put('metal', s * 1.602, 1.484, 0.069, 0.032, 2.946, 0.034, ink)
    g.put('metal', 0, 1.833, 0.082, 3.22, 0.035, 0.035, ink)
    for (let j = 0; j < 26; j++) {
      const u = (j - 12.5) * 0.115,
        c = tones[(idx + Math.floor(j / 5)) % tones.length]
      const len = j % 8 < 4 ? 0.74 : 1.05
      g.put('metal', u, 1.748, 0.087, 0.018, 0.175, 0.018, ink)
      g.put('fabric', u, 1.658 - len / 2, 0.076, 0.082, len, 0.391, c, 0, 0.021 * Math.cos(j))
      g.put('fabric', u, 1.498, 0.282, 0.103, 0.317, 0.098, c, 0, -0.104)
      g.put('metal', u, 1.67, 0.074, 0.031, 0.043, 0.473, ink)
    }
  }
  for (const s of sides)
    for (let i = 0; i < 8; i++) {
      if ((s < 0 && [1, 5, 7].includes(i)) || (s > 0 && i === 6)) continue
      rail(1.71 + s * 3.742, -2.415 - i * 3.556, -s * R, i < 3 ? i : 3 + (i % 4))
    }
  // Framed monochrome exercise studies constructed from articulated shapes.
  for (const s of sides) {
    const g = frame(5.694, -6 + s * 0.816, -R)
    g.box(0, 2.493, 0, 1.48, 0.802, 0.047, ink)
    g.box(0, 2.493, 0.026, 1.423, 0.742, 0.013, 0xb4b1aa)
    g.put('oval', 0.29, 2.317, 0.044, 0.106, 0.121, 0.019, ink)
    for (const [x, y, l, a] of [
      [0.116, 2.39, 0.317, -0.99],
      [-0.187, 2.54, 0.46, 1.173],
      [-0.042, 2.681, 0.373, -s * 0.231],
      [0.274, 2.429, 0.308, 1.047],
    ])
      g.put('oval', x, y, 0.045, 0.081, l, 0.017, 0x484747, a)
  }
  // Mirror size and elevation match the reflected camera in wallMirror.
  frame(-2.256, -5.971).foot(0.204, 2.757)
  box(-2.256, 1.419, -5.971, 0.156, 2.781, 2.757, ink)
  box(-2.169, 1.419, -5.971, 0.018, 2.71, 2.69, 0xa5acaf)
  const cap = frame(1.89, -11.59)
  cap.foot(1.63, 0.707)
  cap.box(0, 0.55, 0, 1.63, 1.1, 0.699, ink)
  for (let j = -2; j <= 2; j++) {
    const c = tones[j + 2]
    cap.put('oval', j * 0.301, 1.155, 0.162, 0.253, 0.216, 0.261, c)
    cap.put('oval', j * 0.301, 1.13, 0.312, 0.23, 0.028, 0.218, c)
    for (let i = 0; i < 3; i++) {
      cap.put('fabric', j * 0.301, 0.244 + i * 0.306, 0.39, 0.203, 0.245, 0.103, c)
      cap.box(j * 0.301, 0.329 + i * 0.306, 0.45, 0.211, 0.094, 0.023, ivory)
      cap.box(j * 0.301, 0.329 + i * 0.306, 0.463, 0.042, 0.014, 0.004, ink)
    }
  }
  for (const [x, z, i] of [
    [-0.12, -16.66, 5],
    [3.55, -17.48, 7],
    [1.69, -19.82, 1],
    [-0.42, -23.78, 6],
    [2.88, -27.27, 4],
  ])
    podium(x, z, 1.64, 1.305, 0.799, i)
  const screen = frame(-0.295, -21.85)
  screen.foot(3.77, 0.21)
  for (let i = -14; i <= 14; i++) {
    const u = i * 0.129
    screen.put('board', u, 1.506, 0, 0.054, 2.991, 0.085, oak)
    screen.put('board', u, 2.796 - Math.abs(u) * 0.55, 0.065, 0.042, 1.062, 0.047, oak, Math.sign(i) * 0.626)
  }
  const mat = frame(5.427, -23.95, -R)
  mat.foot(3.2, 0.743)
  for (let j = 0; j < 4; j++) {
    mat.put('board', 0, 0.565 + j * 0.566, 0, 3.186, 0.042, 0.732, oak)
    mat.put('light', 0, 0.538 + j * 0.566, -0.216, 3.133, 0.014, 0.035, ivory)
    if (j < 3)
      for (let k = -1; k <= 1; k++)
        for (let m = 0; m < 2; m++) {
          const y = 0.679 + j * 0.566 + m * 0.19
          mat.put('tube', k * 0.89, y, 0, 0.186, 0.721, 0.186, tones[(j + k + 4) % 5], R)
          mat.put('tube', k * 0.89, y, 0, 0.193, 0.144, 0.193, ivory, R)
        }
  }
  for (const z of [-22.63, -25.29]) plant(5.421, 2.291, z)
  for (const z of [-1.825, -8.66, -13.18, -25.53]) plant(-1.588, 0, z)
  for (const x of [-3.92, -0.26, 3.4]) rail(x, -31.563, 0, 1)
  rail(-5.42, -28.39, R, 0)
  const desk = frame(-2.667, -29.906)
  desk.foot(3.155, 0.836)
  desk.put('board', 0, 0.495, 0, 3.155, 0.99, 0.836, oak)
  till(-2.199, -29.91, 0.99)
  for (const [x, z] of [
    [1.5, -6.83],
    [1.92, -11.7],
    [3.49, -17.58],
    [5.03, -24],
  ])
    bounce(x, 2.95, z, 1.63)
}
