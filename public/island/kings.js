// Hyatt Regency, suite 113. Google Maps, OliOli Hawaii (column 1223392)
// and Aloha State Daily (20 Nov 2025). Sales depth and rear partitions
// are estimates. The legacy 6,071 ft² listing combines three suites.
export const kingsViews = {
  entry: ['해변 쪽 입구', 1.68, -0.52, -0.21, -0.096],
  tables: ['목재 진열대와 셔츠', -2.42, -4.21, -0.08, -0.18],
  swim: ['수영복과 창가', -6.75, -3.37, -1.88, -0.11],
  bags: ['가방과 모자', 6.91, -3.22, 1.32, -0.09],
  asato: ['Asato’s 셔벗 카운터', 4.45, -15.48, 0.29, -0.14],
  till: ['계산대', -3.84, -16.47, -0.13, -0.106],
  mural: ['꽃 장식 벽화와 출입구', -1.38, -2.47, 2.68, 0.016],
  glass: ['쇼윈도와 해변 방향', -3.33, -2.52, 3.03, -0.045],
}
const cream = 0xfffaf0,
  black = 0x262322,
  oak = 0xd4a16a,
  walnut = 0x76442b
const tones = [0x212738, 0xe9e0cd, 0x668777, 0x995244, 0x373235, 0x708caf, 0xf3b986, 0x176f79, 0xd56874]
const half = Math.PI / 2
export function kingsFront(f, w, y, h, top) {
  const panes = [-3.69, -2.57].map((x) => [x, 0, 0.105, 1.104, h])
  f.room(0, y, 0.31, w, h, 'Kings & Queens', 3, panes, [1.73, 2.45, 0.042, 0])
  f.solid('plaster', -1.365, y, 0.41, 1.29, h, 0.2, 0xf0d7b2)
  for (const x of [-3.13, -2.01, -0.72, 4.21]) f.box(x, y, 0.45, 0.046, h, 0.08, x < -1 ? cream : black)
  f.box(0, top - 0.382, 0.39, w, 0.797, 0.42, 0xf1dbb7)
  f.box(1.73, top - 0.415, 0.62, 5.07, 0.644, 0.15, black)
  f.sign(1.73, top - 0.415, 0.701, 3.98, 0.49, 'KINGS & QUEENS', '#262322', '#fffaf0', 'SIZE Georgia')
  for (const x of [0.46, 3.03]) f.box(x, 2.253, 0.905, 1.84, 0.031, 0.88, black)
}
// Original graphic for the flower-crowned profiles beside the entrance.
// Paint only the wall finish, never the view into the store.
export function kingsAtlas(c) {
  c.fillStyle = '#fffaf0'
  c.fillRect(0, 96, 512, 416)
  c.fillStyle = '#c74732'
  c.font = 'italic bold 76px Georgia'
  c.fillText('Asato’s', 328, 155, 336)
  c.font = 'bold 24px Arial'
  c.fillText('H A W A I I   •   S H E R B E T', 328, 218, 325)
  if (!c.bezierCurveTo) return
  c.save()
  c.beginPath()
  c.rect(0, 96, 144, 160)
  c.clip()
  c.translate(0, 96)
  c.scale(144 / 256, 160 / 256)
  c.fillStyle = '#251a18'
  c.fillRect(100, 0, 156, 256)
  const shade = c.createRadialGradient(66, 126, 9, 78, 120, 142)
  shade.addColorStop(0, '#edaa52')
  shade.addColorStop(0.58, '#9b4924')
  shade.addColorStop(1, '#2b1918')
  c.fillStyle = shade
  c.beginPath()
  c.moveTo(69, 43)
  c.bezierCurveTo(67, 110, 3, 126, 38, 132)
  c.bezierCurveTo(71, 135, 33, 154, 64, 166)
  c.bezierCurveTo(74, 204, 85, 195, 125, 190)
  c.lineTo(156, 256)
  c.lineTo(218, 256)
  c.lineTo(170, 42)
  c.fill()
  c.fillStyle = '#2b1815'
  c.beginPath()
  c.moveTo(56, 78)
  c.bezierCurveTo(79, 102, 111, 92, 125, 70)
  c.bezierCurveTo(99, 84, 78, 85, 56, 78)
  c.fill()
  c.fillStyle = '#832719'
  c.beginPath()
  c.moveTo(48, 147)
  c.bezierCurveTo(59, 132, 85, 152, 91, 153)
  c.bezierCurveTo(78, 164, 57, 161, 48, 147)
  c.fill()
  for (const [x, y] of [
    [186, 31],
    [60, 18],
    [123, 41],
  ]) {
    for (let j = 0; j < 5; j++) {
      c.save()
      c.translate(x, y)
      c.rotate(j * 1.257)
      c.beginPath()
      c.ellipse(0, 20, 17, 27, 0, 0, Math.PI * 2)
      c.fillStyle = j % 2 ? '#ebd9be' : '#fff9ed'
      c.fill()
      c.restore()
    }
    c.fillStyle = '#e29620'
    c.beginPath()
    c.arc(x, y, 7, 0, Math.PI * 2)
    c.fill()
  }
  c.restore()
}
export function furnishKings({ frame, W, B, h, hat, till, bounce }) {
  const { put, box } = frame()
  // Street glazing shares its plane with the live exterior capture.
  frame(-1.365, -0.082).foot(1.29, 0.164)
  box(-1.365, h / 2, -0.08, 1.29, h, 0.16, cream)
  put('mural', -1.365, h / 2, -0.165, 1.28, h, 0.012, cream, 0, 0, Math.PI)
  box(-3.13, h / 2, -0.03, 0.042, h, 0.06, cream)
  for (const x of [-7.3, -3.1, 1.74, 5.3, 8.2]) {
    box(x, h - 0.06, B / 2, 0.086, 0.12, -B, cream)
    for (let i = 0; i < 11; i++) {
      const z = -1.06 - 2 * i
      put('tube', x, h - 0.198, z, 0.119, 0.18, 0.119, cream)
      put('spot', x, h - 0.292, z, 0.102, 0.019, 0.102, cream)
    }
  }
  for (let z = -2; z > B; z -= 3.7) {
    box(0, h - 0.091, z, W * 2, 0.18, 0.23, cream)
    put('tube', 0, h - 0.155, z + 0.29, 0.122, W * 2, 0.122, cream, half)
  }
  for (const x of [-0.73, 1.15]) box(x, h - 0.38, -2.08, 0.034, 0.75, 0.034, black)
  put('board', 0.21, h - 0.73, -2.08, 2.83, 0.23, 0.26, walnut)
  put('light', 0.21, h - 0.85, -2.08, 2.64, 0.026, 0.19, cream)
  function bouquet(x, y, z) {
    put('cone', x, y + 0.103, z, 0.239, 0.204, 0.239, 0x43352b, Math.PI)
    for (let i = 0; i < 33; i++) {
      const a = i * 2.4,
        r = 0.06 + 0.029 * (i % 7),
        top = y + 0.63 - r + 0.046 * Math.cos(i)
      const X = x + r * Math.sin(a),
        Z = z + r * Math.cos(a)
      put('frond', X, top - 0.09, Z, 0.174, 0.49, 0.048, i % 2 ? 0x445832 : 0x697732, 0, 2 * r, a)
      if (i % 3 === 0) {
        put('tube', X, top - 0.1, Z, 0.008, 0.51, 0.008, 0x45522f)
        for (let j = 0; j < 4; j++)
          put(
            'oval',
            X + 0.03 * Math.cos(j * half),
            top + 0.14,
            Z + 0.03 * Math.sin(j * half),
            0.061,
            0.095,
            0.055,
            i % 2 ? 0xe45534 : 0xf0ac40,
          )
      }
    }
  }
  function table(x, z, seed, turn = 0, feature = false) {
    const g = frame(x, z, turn)
    g.foot(2.36, 1.06)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) g.box(s * 1.08, 0.435, t * 0.442, 0.066, 0.86, 0.066, feature ? black : oak)
    }
    for (const y of [0.26, 0.86]) {
      g.put('board', 0, y, 0, 2.36, 0.056, 1.06, feature ? walnut : oak)
      for (let j = 0; j < 5; j++) {
        const u = (j - 2) * 0.45
        if (feature && j === 2 && y > 0.3) continue
        if (j === 4 && y < 0.3) {
          hat(g, u, y + 0.05, 0.21, seed)
          continue
        }
        for (const t of [-1, 1]) {
          const tone = tones[(seed + j + (t + 1) + (y < 0.3 ? 3 : 0)) % tones.length]
          for (let i = 0; i < 3 + (j % 3); i++)
            g.put(
              i === 2 + (j % 3) ? 'upholstery' : 'fabric',
              u + 0.011 * Math.sin(i * 7 + j),
              y + 0.057 + i * 0.056,
              t * 0.24,
              0.378,
              0.055,
              0.366,
              tone,
              0,
              0,
              0.039 * Math.sin(i * 17 + j),
            )
          g.box(u + 0.059, y + 0.112, t * 0.427, 0.05, 0.031, 0.006, cream)
          const top = y + 0.086 + (2 + (j % 3)) * 0.056
          g.put('tube', u, top, t * 0.13, 0.12, 0.009, 0.053, tone === black ? cream : 0x423e36)
          if (j % 2 === 0) g.put('aloha', u, top, t * 0.31, 0.268, 0.005, 0.165, tone)
        }
      }
    }
    if (feature) bouquet(x, 0.884, z)
  }
  table(0.21, -2.08, 0, 0, true)
  for (const [i, x] of [-6.49, -3.65, 0.4, 5.34].entries()) {
    table(x, -6.45, i + 1, i === 1 ? -0.17 : 0)
    table(x, -12.42, i + 4, 0)
  }
  function rail(x, z, a, seed) {
    const g = frame(x, z, a)
    g.foot(1.84, 0.64)
    for (const s of [-1, 1]) {
      g.box(s * 0.88, 0.82, 0, 0.036, 1.62, 0.036, black)
      g.box(s * 0.88, 0.08, 0, 0.062, 0.047, 0.62, black)
    }
    g.put('metal', 0, 1.62, 0, 1.84, 0.032, 0.038, black)
    for (let j = 0; j < 12; j++) {
      const u = (j - 5.5) * 0.139,
        tone = tones[(seed + Math.floor(j / 3)) % tones.length]
      g.box(u, 1.562, 0, 0.018, 0.131, 0.018, black)
      for (const s of [-1, 1]) {
        g.put('board', u, 1.47, s * 0.122, 0.045, 0.037, 0.264, oak, 0, s * 0.36)
        g.put('fabric', u, 1.29, s * 0.237, 0.106, 0.249, 0.163, tone, 0, s * 0.38)
      }
      g.put('drape', u, 1.063, 0, 0.108, 0.736 + 0.028 * Math.cos(j), 0.417, tone)
    }
  }
  rail(-6.21, -1.61, half, 6)
  rail(-5.48, -0.4, 0, 1)
  rail(4.93, -2.64, half, 2)
  for (const [i, x] of [-6.74, -3.4, 0.27, 5.94].entries()) {
    rail(x, -9.37, half, i + 2)
    rail(x, -15.54, 0, i + 4)
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) rail(s * (W - 0.48), -6.48 - j * 2.14, half, j + 2)
    const g = frame(s * (W - 0.34), -2.54, -s * half)
    g.foot(4.68, 0.62)
    for (let k = 0; k < 4; k++) {
      const y = 0.47 + 0.497 * k
      g.put('metal', 0, y + 0.209, 0, 4.65, 0.031, 0.038, black)
      for (let i = 0; i < 12; i++) {
        const u = (i - 5.5) * 0.375,
          tone = tones[(i + k * 2) % tones.length]
        if (s < 0) {
          g.box(u, y + 0.154, 0, 0.289, 0.022, 0.039, oak)
          if (k % 2 === 0) {
            g.put('printSkirt', u, y + 0.043, 0, 0.302, 0.151, 0.101, tone, Math.PI)
            g.box(u, y + 0.113, 0, 0.339, 0.026, 0.106, tone)
          } else {
            g.box(u, y - 0.03, 0, 0.328, 0.035, 0.066, tone)
            for (const t of [-1, 1]) {
              g.put('printSkirt', u + t * 0.081, y + 0.034, 0.023, 0.152, 0.119, 0.118, tone, t * 0.176)
              g.box(u + t * 0.098, y + 0.12, 0, 0.012, 0.11, 0.014, tone, -t * 0.38)
            }
          }
        } else {
          g.put('loop', u, y + 0.102, 0, 0.175, 0.222, 0.038, black)
          g.put('upholstery', u, y - 0.032, 0, 0.324, 0.293, 0.135, tone)
          g.box(u, y, 0.069, 0.088, 0.035, 0.007, cream)
        }
      }
    }
  }
  // Recess the back of house behind the two distinct service areas.
  frame(0, -21.56).foot(18.8, 2.08)
  box(0, h / 2, -21.56, 18.8, h, 2.08, cream)
  for (const x of [-1.91, 2.43]) {
    frame(x, -10.84).foot(0.72, 0.78)
    box(x, h / 2, -10.91, 0.64, h, 0.64, cream)
    for (let j = 0; j < 5; j++) {
      put('board', x, 0.54 + j * 0.38, -10.48, 0.71, 0.044, 0.272, oak)
      hat(frame(), x, 0.58 + j * 0.38, -10.48, j)
    }
  }
  put('logo', -4.39, 2.11, -20.44, 3.23, 0.616, 0.089, cream)
  frame(-4.39, -18.63).foot(4.21, 0.84)
  put('board', -4.39, 0.5, -18.63, 4.21, 1, 0.84, walnut)
  till(-3.66, -18.63)
  frame(5.55, -18.75).foot(5.49, 1.21)
  box(5.55, 0.482, -18.75, 5.49, 0.964, 1.21, cream)
  for (let i = 0; i < 5; i++) {
    const x = 3.36 + i * 1.093
    box(x, 0.49, -18.139, 1.024, 0.822, 0.019, 0xc9c1af)
    for (let j = 0; j < 12; j++) box(x - 0.45 + j * 0.082, 0.49, -18.125, 0.027, 0.81, 0.021, cream)
  }
  box(5.55, 0.993, -18.75, 5.56, 0.075, 1.29, cream)
  till(3.45, -18.62, 1.03)
  bouquet(4.1, 1.03, -18.43)
  for (let i = 0; i < 6; i++) {
    const x = 4.85 + (i % 3) * 1.07,
      z = -18.44 - Math.floor(i / 3) * 0.564
    put('metal', x, 1.04, z, 0.98, 0.024, 0.501, 0x797e7d)
    put('metal', x, 1.061, z, 0.19, 0.043, 0.046, black)
  }
  put('menu', 5.45, 2.04, -20.44, 2.74, 0.914, 0.065, cream)
  for (const x of [-4.38, 5.45]) bounce(x, 2.5, -18.71, 0.67)
  bounce(0.21, 2.28, -2.08, 0.88)
}
