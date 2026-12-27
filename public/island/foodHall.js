// International Market Place, level 1, #156. Set the common threshold
// between the two street counters. The stall depths are photo estimates.
export const burger = 'Banzai Burger',
  pina = 'La Piña Cantina'
export const hallWidth = 24.42
const bronze = 0xbe8243,
  wood = 0x915334,
  dark = 0x22252a,
  cream = 0xfff2d5,
  sea = 0x327f82,
  red = 0xd13e32
const sites = [
  [110.54, -230.21],
  [116.79, -224.33],
  [123.03, -218.45],
]
export function hallBay(x, z) {
  return sites.some(([a, b]) => Math.hypot(a - x, b - z) < 0.09)
}
export function hallRows(rows) {
  const result = []
  for (const row of rows) {
    const [x, z, a] = row
    if (hallBay(x, z)) {
      if (x === sites[1][0]) result.push([x, z, a, 25.74, burger, 3, 4.1])
    } else if (row[4] === burger) result.push([...row.slice(0, 4), '', 0, row[6]])
    else result.push(row)
  }
  return result
}
const burgerView = ['반자이 버거 · 원목 카운터', 4.563, -2.167, 0.788, -0.022]
const barView = ['라 피냐 · 타일 바', -4.578, -2.102, -0.802, -0.015]
const pizzaView = ['알로하 피제리아와 공용석', 0.615, -9.385, 0.578, -0.122]
const subView = ['하와이 호기 · 냉장 쇼케이스', -1.04, -10.31, -0.574, -0.146]
export const hallViews = {
  [burger]: {
    entry: ['쿠히오 입구에서 버거 매장', 1.141, -0.76, 1.023, -0.103],
    case: burgerView,
    cantina: barView,
    pizza: pizzaView,
    hoagie: subView,
    glass: ['테라스와 중앙 출입구', 1.73, -4.26, -2.97, -0.062],
  },
  [pina]: {
    entry: ['쿠히오 입구에서 칸티나', -1.141, -0.76, -1.023, -0.103],
    case: barView,
    burger: burgerView,
    hoagie: subView,
    pizza: pizzaView,
    glass: ['칸티나와 보도', -2.149, -4.186, -2.893, -0.063],
  },
}
function marquee(c, w, h) {
  c.fillStyle = '#d75238'
  c.fillRect(0, 0, w * 0.436, h)
  c.fillStyle = '#162435'
  c.font = 'bold 39px Arial'
  c.fillText('KŪHIŌ', w * 0.218, h * 0.5, w * 0.42)
  c.fillStyle = '#f9eee3'
  c.fillRect(w * 0.44, 0, w * 0.168, h)
  c.fillStyle = '#333339'
  c.font = 'bold 28px Arial'
  c.fillText('AVE', w * 0.523, h * 0.5, w * 0.153)
  c.fillStyle = '#fff7db'
  c.font = 'bold 24px Arial'
  c.fillText('F O O D', w * 0.808, h * 0.26)
  c.fillText('H A L L', w * 0.808, h * 0.74)
}
export function hallFront(f, parasol) {
  const panels = []
  // Keep the centre pair open and the cantina serving hatch clear.
  for (const s of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      const x = s * (1.36 + (j + 0.5) * 1.55),
        hatch = s < 0 && j >= 3 && j <= 5
      if (!hatch) panels.push([x, 0, 0.096, 1.476, 3.014])
      else panels.push([x, 1.121, 0.096, 1.476, 0.758])
      if (!hatch || j === 3) f.box(s * (1.36 + j * 1.55), 3.784, 0.811, 0.071, 3.104, 0.119, dark)
    }
    f.box(s * 12.534, 3.809, 0.521, 0.669, 3.31, 0.78, dark)
    f.box(s * 6.77, 4.535, 0.797, 10.859, 0.067, 0.076, dark)
    // Slatted columns with a pair of suspended lights below each canopy.
    for (const x of [4.461, 12.497]) {
      f.box(s * x, 3.808, 0.936, 0.482, 3.269, 0.585, wood)
      for (let j = -2; j <= 2; j++) f.box(s * x + j * 0.092, 3.83, 1.257, 0.059, 3.207, 0.074, bronze)
    }
    for (let j = 0; j < 3; j++) {
      const u = s * (2.412 + 3.911 * j)
      f.solid('glow', u, 5.302, 1.528, 0.176, 0.046, 0.176, cream)
      f.lamp(u, 5.152, 1.528, 4.724)
    }
  }
  // The open cantina hatch has a counter sill and folding leaves.
  f.box(-8.335, 3.199, 0.787, 4.65, 0.117, 0.624, wood)
  for (const x of [-10.542, -6.124]) f.box(x, 3.734, 0.907, 0.084, 2.95, 0.416, dark)
  panels.push([0, 1.153, 0.096, 2.653, 0.735])
  f.box(0, 4.569, 0.825, 2.734, 0.096, 0.083, dark)
  // One portal and one furnishings function for both location shortcuts.
  f.room(
    0,
    3.79,
    0.664,
    hallWidth,
    3.11,
    { variants: [burger, pina], change() {} },
    3,
    panels,
    [0, 1.36, 0.035, 0],
  )
  f.box(0, 5.738, 0.437, 25.749, 0.865, 0.763, 0x574943)
  f.box(0, 5.426, 1.02, 25.721, 0.155, 2.312, wood)
  for (let i = -27; i <= 27; i++) f.box(i * 0.463, 5.316, 1.394, 0.098, 0.102, 1.723, 0x62361f)
  f.box(0, 5.541, 2.226, 5.842, 0.934, 0.142, dark)
  f.sign(0, 5.542, 2.314, 5.809, 0.899, marquee, '#192230', '#fffcd1')
  f.sign(-8.522, 4.958, 0.914, 3.389, 0.536, 'LA PIÑA CANTINA', '#296464', '#ffec8f')
  f.sign(8.414, 4.957, 0.914, 3.451, 0.54, 'BANZAI BURGER', '#80422b', '#ffc686')
  f.box(0, 2.197, 2.277, 25.724, 0.088, 4.631, 0x756962)
  for (let j = 0; j < 6; j++)
    for (let i = -14; i <= 14; i++)
      f.box(
        i * 0.886,
        2.247,
        0.395 + 0.766 * j,
        0.877,
        0.018,
        0.757,
        [0xc4af96, 0xcbbda9, 0xcabcac, 0xac9f93][(i + 21 + j * 7) % 4],
      )
  for (const s of [-1, 1])
    for (const a of [5.83, 10.356]) {
      const u = s * a
      f.solid(parasol, u, 5.006, 2.712, 0.826, 0.781, 0.826, s < 0 ? cream : red, 0, 0, 0, 110)
      f.pole(u, 3.651, 2.712, 0.054, 2.793, dark)
      f.pole(u, 3.011, 2.712, 1.144, 0.065, wood)
      f.block(u, 2.712, 0.513)
      for (const k of [-1, 1]) {
        const x = u + k * 0.793
        f.pole(x, 2.734, 2.712, 0.429, 0.081, s < 0 ? sea : 0xdba423)
        for (const t of [-1, 1])
          for (const b of [-1, 1]) f.pole(x + t * 0.146, 2.488, 2.712 + b * 0.144, 0.031, 0.462, dark)
        for (const t of [-1, 1]) f.pole(x + k * 0.192, 2.966, 2.712 + t * 0.154, 0.036, 0.501, dark)
        f.box(x + k * 0.192, 3.134, 2.712, 0.061, 0.114, 0.361, wood)
        f.block(x, 2.712, 0.249)
      }
    }
}
// Use four bands in the existing per-room atlas, keeping object and texture
// counts independent of the number of sign faces.
export function hallAtlas(ctx) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const signs = [
    ['BANZAI  BURGER', '#733d26', '#ffce90'],
    ['Tequila & Tacos', '#2b7779', '#ffbcdb'],
    ['ALOHA    PIZZERIA', '#85412c', '#ffdca4'],
    ['HAWAI‘I  HOAGIE', '#ffdfa1', '#ac291f'],
  ]
  signs.forEach(([label, bg, color], i) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, i * 64, 512, 64)
    ctx.fillStyle = color
    ctx.font = i === 1 ? 'italic bold 54px Georgia' : 'bold 49px Arial'
    ctx.fillText(label, 256, i * 64 + 32, 485)
  })
}
function counter(f, x, z, index) {
  const { frame, island, till } = f
  const bar = index === 1,
    front = index < 2,
    len = front ? 6.587 : 7.891
  const top = bar ? 0x493739 : 0x75412a
  const g = island(x, z, 0, len, bar ? 0xe4bc9e : wood, top, 1.031)
  if (bar) {
    for (let i = -13; i <= 13; i++)
      for (let j = 0; j < 4; j++)
        g.box(i * 0.239, 0.198 + j * 0.213, 0.389, 0.229, 0.204, 0.035, (i + j) % 2 ? 0xf7bcaf : 0xffded0)
  } else {
    for (let i = 0; i < 6; i++)
      g.put('board', 0, 0.154 + i * 0.148, 0.392, len, 0.14, 0.048, i % 2 ? wood : 0xab6942)
  }
  till(x + len * 0.286, z + 0.062, 1.031)
  for (const side of [-1, 1]) {
    const a = side < 0 ? -1.874 : 2.358
    for (let i = 0; i < 5; i++) {
      g.put(
        'tube',
        a + i * 0.149,
        1.142,
        0.118,
        0.106,
        0.218,
        0.113,
        [0x8b2620, 0xcf9a2d, cream, sea, dark][i],
      )
      g.put('tube', a + i * 0.149, 1.276, 0.118, 0.034, 0.061, 0.039, cream)
    }
  }
  if (front) {
    for (let j = 0; j < 4; j++) {
      const u = -2.46 + j * 0.163
      for (let k = 0; k < 6; k++)
        g.put('cone', u, 1.117 + k * 0.033, -0.148, 0.128, 0.166, 0.128, bar ? cream : red)
    }
  }
  const back = frame(x, z - 2.53)
  back.foot(len, 0.842)
  back.box(0, 0.524, 0, len, 1.044, 0.824, dark)
  back.box(0, 1.984, -0.307, len, 2.224, 0.136, bar ? 0xf6e6cd : 0x41444a)
  back.put('metal', 0, 1.037, 0.039, len, 0.067, 0.866, 0xaaaaa6)
  for (let j = -2; j <= 2; j++) {
    const u = j * 1.214
    back.box(u, 2.218, 0.035, 1.13, 0.746, 0.112, blackboard)
    for (let k = 0; k < 6; k++) {
      back.box(
        u - 0.106,
        2.419 - k * 0.086,
        0.102,
        0.67 + 0.118 * Math.cos(k + j),
        0.015,
        0.012,
        k ? cream : bronze,
      )
      back.box(u + 0.413, 2.419 - k * 0.086, 0.102, 0.084, 0.015, 0.012, cream)
    }
  }
  const canopy = frame(x, z - 0.487)
  canopy.box(0, 2.838, 0, len + 0.231, 0.52, 1.639, bar ? sea : wood)
  canopy.put('stallSign', 0, 2.819, 0.841, 4.153, 0.485, 0.034, [0, 0xff0000, 0x00ff00, 0xffff00][index])
  for (let j = -3; j <= 3; j++) canopy.put('spot', j * 0.836, 2.565, 0.232, 0.148, 0.022, 0.147, cream)
  for (const s of [-1, 1]) {
    const side = frame(x + s * (len / 2 - 0.028), z - 1.293)
    side.foot(0.201, 2.957)
    side.box(0, 1.533, 0, 0.19, 3.069, 2.957, bar ? cream : wood)
  }
  if (index === 0) {
    // Pink surf mural on the return wall and an open griddle.
    const art = frame(x + 3.157, z - 1.258, -Math.PI / 2)
    art.put('waveArt', 0, 1.699, 0, 2.747, 2.587, 0.045, cream)
    for (let j = 0; j < 4; j++)
      back.put('metal', -1.61 + j * 0.71, 1.193, 0.059, 0.546, 0.254, 0.431, 0x78746c)
  } else if (bar) {
    for (let j = 0; j < 16; j++) {
      const u = (j - 7.5) * 0.362
      back.put('tube', u, 1.286, 0.202, 0.129, 0.416, 0.13, [sea, bronze, 0x793e24, 0x374729][j % 4])
      back.put('tube', u, 1.544, 0.202, 0.069, 0.164, 0.069, cream)
    }
    for (let j = -2; j <= 2; j++) {
      g.put('glass', j * 0.37, 1.173, 0.101, 0.164, 0.241, 0.164, 0xb0d8bf)
      g.put('oval', j * 0.37 + 0.066, 1.29, 0.101, 0.062, 0.067, 0.039, 0x94b837)
    }
  } else {
    const display = frame(x - 0.814, z + 0.025)
    display.box(0, 1.089, 0, 3.416, 0.11, 0.678, blackboard)
    display.put('glass', 0, 1.409, 0.297, 3.413, 0.623, 0.021, 0xcce6f1, 0, 0.18)
    display.put('metal', 0, 1.719, -0.059, 3.416, 0.052, 0.588, blackboard)
    display.put('light', 0, 1.686, 0.153, 3.369, 0.029, 0.04, cream)
    for (let i = -3; i <= 3; i++) {
      display.put('tube', i * 0.435, 1.152, 0.019, 0.417, 0.035, 0.418, cream)
      if (index === 2) {
        display.put('tube', i * 0.435, 1.18, 0.019, 0.362, 0.043, 0.361, 0xda923e)
        for (let j = 0; j < 5; j++)
          display.put(
            'tube',
            i * 0.435 + 0.101 * Math.sin(j * 1.257),
            1.209,
            0.019 + 0.101 * Math.cos(j * 1.257),
            0.061,
            0.014,
            0.059,
            red,
          )
      } else {
        display.put('oval', i * 0.435, 1.221, 0.019, 0.365, 0.128, 0.141, 0xe4a34c)
        display.box(i * 0.435, 1.22, 0.078, 0.316, 0.03, 0.056, 0x68924e)
      }
    }
  }
}
const blackboard = 0x202328
export function hallPlan(f) {
  const { box, put, table, lamp, booth, planter, W, h } = f
  counter(f, 8.258, -5.625, 0)
  counter(f, -8.258, -5.625, 1)
  counter(f, 5.37, -15.278, 2)
  counter(f, -5.37, -15.278, 3)
  for (const s of [-1, 1]) {
    for (const z of [-3.179, -6.827, -10.781]) {
      const x = s * 2.869
      table(x, z, wood, s > 0 ? 0xe8a636 : sea, false, 4)
      lamp(x, z, 0.23, 2.327, dark)
    }
    for (let i = 0; i < 2; i++) table(s * (6.44 + i * 3.14), -10.826, wood, sea, true, 4)
    booth(s * (W - 0.405), -11.734, (-s * Math.PI) / 2, 5.27, 0x73402a, 3, dark)
    planter(s * 4.569, -0.866)
    for (const j of [1.64, 11.196]) {
      const u = s * j
      box(u, h - 0.104, -9.084, 0.179, 0.209, 18.138, dark)
      put('metal', u + 0.37, h - 0.187, -9.072, 0.281, 18.06, 0.281, 0x5d6566, 0, Math.PI / 2)
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (5.743 + i * 2.201)
      table(x, -2.009, wood, s > 0 ? 0xd7ab3b : sea, false, 2)
    }
  }
  for (const z of [-1.26, -6.87, -9.391, -12.113, -16.945]) box(0, h - 0.192, z, 24.548, 0.153, 0.13, dark)
  // Retain a clear circulation spine between both sets of stalls.
  for (const s of [-1, 1]) {
    const end = f.frame(s * (W - 0.072), -4.446, (-s * Math.PI) / 2)
    if (s > 0) end.put('waveArt', 0, 1.588, 0, 8.43, 2.823, 0.059, cream)
    else {
      end.box(0, 1.491, 0, 8.423, 2.948, 0.076, sea)
      for (let i = -3; i <= 3; i++) end.put('board', i * 1.122, 1.48, 0.053, 0.081, 2.855, 0.084, wood)
      for (const y of [0.987, 1.365, 1.743]) {
        end.box(0, y, 0.166, 6.883, 0.041, 0.317, wood)
        for (let i = -13; i <= 13; i++) {
          const x = i * 0.243
          end.put('tube', x, y + 0.137, 0.16, 0.092, 0.246, 0.093, [bronze, 0x3f7265, cream][(i + 15) % 3])
          end.put('tube', x, y + 0.289, 0.16, 0.043, 0.077, 0.043, bronze)
        }
      }
      end.foot(7.042, 0.21)
    }
    const wall = f.frame(s * (W - 0.079), -11.824, (-s * Math.PI) / 2)
    wall.put('brick', 0, 1.526, 0, 5.979, 3.03, 0.088, 0x985c47)
    wall.put('stallSign', 0, 1.979, 0.083, 3.16, 0.455, 0.049, s > 0 ? 0x00ff00 : 0xffff00)
    const rear = f.frame(0, -18.73)
    rear.box(s * 0.616, 1.152, 0, 1.205, 2.304, 0.149, wood)
    rear.put('glass', s * 0.601, 1.534, 0.094, 0.317, 0.618, 0.051, 0x657370)
    rear.put('metal', s * 0.115, 1.072, 0.169, 0.032, 0.443, 0.074, bronze)
  }
}
