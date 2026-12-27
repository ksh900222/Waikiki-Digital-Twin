// Kuhio Avenue, looking in from +Z. The two Ohia listings share an
// address; their shared doorway preserves the historical change of tenant.
export const wave = "Tsunami's Waikiki",
  kahuna = 'Big Kahuna',
  meet = "Tiki's Meeting Spot",
  hale = 'Hale Nui Tattoo Co.'
export const kuhioBarViews = {
  [wave]: {
    entry: ['쿠히오 거리 입구', 0.62, -0.57, 0.07, -0.043],
    case: ['오른쪽 바와 탭', 0.47, -4.92, 1.19, -0.068],
    salon: ['안쪽 부스와 스크린', 0.45, -8.05, -0.813, -0.034],
    glass: ['간판과 보도', 0.14, -2.734, -2.719, -0.035],
  },
  [kahuna]: {
    entry: ['입구 계단과 참', 0, -0.281, 0, 0.123],
    case: ['목재 바와 의자', 0.184, -5.354, -0.584, -0.057],
    salon: ['안쪽 바에서 본 홀', -0.25, -10.106, 2.854, -0.073],
    glass: ['계단 위 유리문', 0.45, -4.153, 2.591, -0.062],
  },
  [meet]: {
    entry: ['호텔 앞 데크', 0, -0.355, 0, 0.114],
    case: ['바 카운터', -0.147, -6.372, -0.984, -0.062],
    salon: ['벽화와 좌석', 0.062, -10.148, 0.782, -0.1],
    glass: ['쿠히오 거리 쪽 창', -0.33, -4.371, -2.549, -0.042],
  },
  [hale]: {
    entry: ['137호 리셉션', 0.05, -0.528, -0.069, -0.083],
    case: ['네온과 접수대', 1.416, -1.66, 0.972, -0.09],
    salon: ['작업대와 벽면 그림', 0.232, -3.197, -0.721, -0.159],
    glass: ['출입문과 석재 통로', 0.078, -3.838, 2.894, -0.052],
  },
}
const ink = 0x242023,
  navy = 0x252345,
  wood = 0x925029,
  koa = 0x573121,
  cream = 0xf3dfbe,
  blue = 0x19548a,
  gold = 0xffbc51,
  teal = 0x276880,
  steel = 0xaca59e,
  red = 0xa73929
const sides = [-1, 1]
function threshold(f, name, edges, door, h, tone, sill) {
  const panes = [],
    y = 2.235 + h / 2
  for (const [i, x] of edges.entries()) {
    f.box(x, y, 0.084, 0.081, h, 0.119, tone)
    if (!i) continue
    const a = edges[i - 1],
      u = (a + x) / 2,
      w = x - a - 0.083,
      base = i === door ? 2.285 : sill
    if (i !== door) {
      f.box(u, 2.235 + base / 2, 0.068, w, base, 0.187, tone)
      panes.push([u, (base + 2.25 - h) / 2, 0.085, w, 2.25 - base])
    }
    f.box(u, 4.52, 0.083, w, 0.067, 0.136, tone)
    panes.push([u, 1.152, 0.085, w, h - 2.334])
  }
  const a = edges[door - 1],
    b = edges[door]
  f.room(0, y, 0, edges.at(-1) * 2, h, name, 3, panes, [(a + b) / 2, (b - a) / 2, 0.043, 0])
}
export function waveFront(base) {
  const f = base.sub(0, 0.44)
  threshold(f, wave, [-4.51, -3.206, -1.921, -0.199, 1.707, 2.784, 4.51], 4, 2.947, koa, 0.757)
  for (const s of sides) {
    f.box(5.311 * s, 3.874, 0.021, 1.594, 3.324, 0.177, cream)
    f.box(s * 2.612, 3.654, 0.716, 0.333, 2.873, 0.357, navy)
    f.solid('ball', s * 2.612, 4.221, 0.904, 0.218, 0.707, 0.082, wood)
    f.beam([0, 6.747, 1.041], [s * 3.782, 4.962, 1.041], 0.117, blue)
    f.box(s * 1.853, 5.858, 0.497, 4.149, 0.095, 1.644, navy, 0, -s * 0.442)
    for (let j = 0; j < 22; j++)
      f.box(s * (1.823 + j * 0.124), 2.621, 0.174, 0.109, 0.737, 0.068, j % 3 ? wood : koa)
  }
  for (let j = 0; j < 15; j++) f.box(0, 5.099 + j * 0.105, 0.827, 7.095 - j * 0.47, 0.111, 0.136, 0xc98a56)
  f.solid('ball', 0, 5.761, 0.945, 2.166, 1.197, 0.132, navy)
  f.sign(0, 5.767, 1.022, 1.988, 0.596, 'TSUNAMI’S', '#262347', '#fff7df', 'italic bold SIZE Arial')
  f.sign(0, 5.381, 1.022, 0.713, 0.194, 'WAIKIKI', '#262347', '#6fe4e9', 'bold SIZE Arial')
  f.box(0, 5.032, 0.997, 7.571, 0.094, 0.123, cream)
  for (const s of sides) f.lamp(s * 0.294, 6.245, 1.124, 2.921)
  f.box(-1.794, 2.982, 0.619, 0.616, 1.481, 0.54, 0x616069)
  f.box(-1.794, 3.346, 0.902, 0.449, 0.367, 0.055, ink)
  f.sign(-1.794, 3.574, 0.938, 0.428, 0.116, 'ATM', '#273247', '#f2f7ed')
  f.block(-1.794, 0.639, 0.327)
  for (const x of [-0.785, -0.314]) f.box(x, 2.683, 0.924, 0.055, 0.914, 0.049, koa, -0.136)
  f.box(-0.55, 2.776, 0.981, 0.579, 0.681, 0.052, ink, -0.136)
  f.sign(-0.55, 2.845, 1.031, 0.456, 0.182, 'Aloha', '#252423', '#efdfbc', 'italic SIZE Georgia')
  f.block(-0.55, 0.968, 0.27)
}
function stone(f, u) {
  f.box(u, 3.887, 0.116, 1.714, 3.378, 0.373, 0xb69476)
  for (let j = 0; j < 18; j++)
    for (let i = -1; i <= 1; i++) {
      const w = i === 0 ? 0.588 : 0.558,
        shift = j % 2 ? 0.102 : -0.095
      f.box(
        u + i * 0.564 + shift * (1 - Math.abs(i) * 0.5),
        2.331 + j * 0.184,
        0.318,
        w - i * shift - 0.012,
        0.176,
        0.072 + 0.028 * Math.sin(i * 5 + j),
        [0xab8e76, 0xc3ab91, 0x847366, 0xc7b8a0][(i + 3 * j + 3) % 4],
      )
    }
}
export function haleFront(base) {
  const f = base.sub(0, 0.492)
  for (const s of sides) stone(f, s * 3.626)
  threshold(f, hale, [-2.74, -1.31, -0.823, 0.823, 1.35, 2.74], 3, 3.036, ink, 0.093)
  f.box(0, 5.759, 1.326, 9.108, 0.949, 3.454, 0xe6dbca)
  f.box(0, 5.139, 0.226, 5.52, 0.317, 0.207, ink)
  f.sign(0, 5.139, 0.35, 1.223, 0.218, '137', '#25211f', '#f2e5cd', 'bold SIZE Arial')
  for (const s of sides) {
    f.box(1.08 * s, 3.367, 0.198, 0.055, 0.561, 0.085, steel)
    f.lamp(2.152 * s, 5.244, 1.644, 2.578)
  }
  for (let j = 0; j < 6; j++)
    f.sign(
      -2.047,
      4.409 - j * 0.319,
      0.18,
      0.206,
      0.302,
      'TATTOO'[j],
      '#262126',
      '#ff535d',
      'bold SIZE Georgia',
    )
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 4; j++) {
      const g = f.sub((i - 5) * 0.771 + 0.15 * (j % 2), j * 0.571 + 0.277, 0.049 * Math.sin(i * 7 + j))
      g.box(0, 2.228, 0, 0.753, 0.035, 0.551, [0x928371, 0xb19a7d, 0xa59179, 0x907966][(i * 7 + j) % 4])
    }
}
// One street step, a landing and three risers to the restaurant. The
// proposed 2026 tenancy drawing is only a guide to the host building.
export const ohiaStairs = {
  flights: [
    [0.379, 1],
    [1.716, 3],
  ],
  rise: 4 * 0.153,
  door: 3.217,
  width: 4.316,
  ohia: true,
}
function idol(g) {
  g.pole(0, 3.937, 0, 0.634, 2.59, koa)
  for (const [y, w, h] of [
    [3.335, 0.767, 0.384],
    [3.811, 0.531, 0.529],
    [4.631, 0.914, 1.096],
  ])
    g.solid('ball', 0, y, 0.143, w, h, 0.631, wood)
  for (const s of sides) {
    g.solid('ball', s * 0.201, 4.641, 0.413, 0.298, 0.161, 0.077, ink, 0, s * 0.258)
    g.solid('glow', s * 0.21, 4.639, 0.455, 0.077, 0.034, 0.03, 0xd44713)
    g.beam([s * 0.348, 4.959, 0.343], [0, 4.714, 0.473], 0.091, koa)
    g.solid('ball', s * 0.325, 3.995, 0.193, 0.185, 0.522, 0.281, koa, 0, s * 0.346)
    for (let i = 0; i < 4; i++)
      g.beam([s * (0.055 + 0.071 * i), 4.813, 0.428], [s * (0.097 + 0.105 * i), 5.239, 0.317], 0.034, wood)
  }
  g.solid('ball', 0, 4.523, 0.493, 0.244, 0.199, 0.131, koa)
  g.solid('ball', 0, 4.353, 0.427, 0.578, 0.175, 0.053, ink)
  for (let i = -3; i <= 3; i++)
    g.box(i * 0.068, 4.343 + 0.045 * Math.cos(i * 0.72), 0.462, 0.056, 0.069, 0.018, cream)
}
export function hotelFront(base) {
  const f = base.sub(0, 0.529)
  const change = f.variantSign(0, 5.72, 0.846, 4.97, 0.529, [
    ['Tiki’s Meeting Spot', '#482724', '#88d7ff', 'bold SIZE Georgia'],
    ['DA BIG KAHUNA', '#743a21', '#ffda53', 'bold SIZE Arial'],
  ])
  f.room(0, 3.818, 0, 4.316, 3.166, { variants: [meet, kahuna], change }, 3, 0)
  f.box(0, 5.808, 0.084, 12.228, 1.005, 1.27, 0xb89755)
  f.box(0, 5.734, 0.659, 5.357, 0.648, 0.335, koa)
  f.box(0, 6.265, 0.93, 11.986, 0.196, 2.097, cream)
  for (const s of sides) {
    f.box(s * 4.112, 3.795, 0.006, 3.946, 3.188, 0.28, 0xc09b51)
    f.box(s * 4.394, 4.161, 0.208, 3.168, 1.912, 0.143, 0x342729)
    for (let i = -2; i <= 2; i++) f.box(s * 4.394 + i * 0.733, 4.165, 0.314, 0.066, 1.928, 0.087, koa)
    f.box(s * 4.224, 3.057, 0.435, 3.38, 0.128, 0.713, wood)
    idol(f.sub(s * 2.401, 0.288))
    f.box(s * 2.979, 2.512, 0.678, 1.771, 0.54, 1.268, koa)
    for (let j = 0; j < 7; j++)
      f.plant(
        s * (2.271 + j * 0.238),
        2.772,
        0.74 + 0.312 * Math.cos(j * 3),
        0.715 + 0.854 * Math.sin(j * 7) ** 2,
        j + 1,
        true,
      )
    f.block(s * 2.861, 0.804, 0.779)
    f.lamp(s * 2.381, 5.283, 0.789, 3.069)
  }
  for (let j = 0; j < 42; j++) {
    const x = (j - 20.5) * 0.114
    f.solid(
      'glow',
      x,
      5.307 + 0.072 * Math.sin(j * 0.836),
      0.845,
      0.125,
      0.033,
      0.032,
      gold,
      0,
      0.432 * Math.cos(j * 0.836),
    )
  }
}
export function barAtlas(c, name) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  if (name === hale) {
    c.fillStyle = '#513e34'
    c.fillRect(0, 0, 512, 128)
    c.fillStyle = '#ffc9be'
    c.font = 'italic bold 58px Georgia'
    c.fillText('Hale Nui', 256, 35, 481)
    c.font = 'bold 53px Arial'
    c.fillText('Tattoo Co.', 256, 97, 476)
    // Eight original ink designs on paper. Leave the lower atlas reserved
    // for the contact shadows of each physical furniture footprint.
    for (let i = 0; i < 8; i++) {
      const x = 32 + i * 64
      c.fillStyle = i % 3 ? '#f0dfc3' : '#c2aa85'
      c.fillRect(x - 32, 128, 64, 128)
      c.strokeStyle = '#272222'
      c.lineWidth = 1.4
      for (let j = 0; j < 10; j++) {
        const a = (j * 0.2 + i * 0.062) * Math.PI
        c.beginPath()
        c.moveTo(x, 192)
        c.bezierCurveTo(x + 24 * Math.sin(a), 137 + i * 3, x + 32 * Math.cos(a), 243 - i * 3, x, 192)
        c.stroke()
      }
      c.fillStyle = i % 2 ? '#962722' : '#21606a'
      c.beginPath()
      c.arc(x, 192, 7, 0, Math.PI * 2)
      c.fill()
      c.font = '10px serif'
      c.fillStyle = '#312621'
      c.fillText('✦   ✦   ✦', x, 242, 53)
    }
    return
  }
  const text =
    name === wave
      ? ['TSUNAMI’S', 'WAIKIKI', 'ALOHA', 'DRAFT']
      : name === meet
        ? ['Tiki’s Meeting Spot', 'OPEN', 'MAI TAI', 'ALOHA']
        : ['DA BIG KAHUNA', 'GRILL', 'WAIKIKI', 'BAR']
  text.forEach((t, i) => {
    c.fillStyle = i === 0 ? '#392421' : '#171726'
    c.fillRect(0, i * 64, 512, 64)
    c.font = 'bold 55px Georgia'
    c.fillStyle = i % 2 ? '#ffce68' : '#6bcafe'
    c.fillText(t, 256, 32 + i * 64, 483)
  })
}
function screen(g, x, y, z) {
  g.box(x, y, z, 1.132, 0.682, 0.089, ink)
  g.box(x, y, z + 0.047, 1.055, 0.608, 0.016, 0x284769)
  g.put('light', x, y - 0.239, z + 0.06, 1.021, 0.051, 0.014, 0x63abd9)
  for (let i = 0; i < 8; i++)
    g.box(
      x - 0.45 + i * 0.129,
      y - 0.083 + 0.031 * i,
      z + 0.065,
      0.14,
      0.238,
      0.014,
      i % 3 ? 0x6ab399 : 0xb7d8d3,
      0.19,
    )
}
export function waveRoom(f) {
  const { bar, bottles, booth, put, box, frame, lamp, fan, taps, table } = f
  bottles(4.251, -6.931, -Math.PI / 2, 9.36)
  bar(2.786, -6.936, -Math.PI / 2, 8.99, ink, koa, wood)
  booth(-4.047, -6.728, Math.PI / 2, 9.575, 0x7c3023, 5, koa)
  for (const z of [-3.15, -6.87, -10.33]) {
    screen(frame(3.833, z, -Math.PI / 2), 0, 2.164, 0)
    taps(2.992, z, -Math.PI / 2)
    lamp(2.126, z, 0.181, 2.398, gold)
    fan(-0.67, z, koa)
  }
  for (let i = 0; i < 7; i++) {
    box(0, 2.782, -1.141 - i * 1.958, 8.853, 0.127, 0.129, koa)
    put('light', -3.158, 2.692, -1.141 - i * 1.958, 0.129, 0.039, 0.119, gold)
  }
  for (const s of sides) box(2.026 * s, 2.836, -7.018, 0.195, 0.152, 13.853, wood)
  for (const z of [-3.799, -7.562, -11.358]) table(-1.176, z, wood, ink, true, 3)
  f.island(0.291, -13.304, 0, 6.743, koa, ink)
  bottles(0, -14.246, 0, 6.18, 4)
  put('stallSign', 0.094, 2.478, -13.867, 2.373, 0.443, 0.023, 0)
  put('stallSign', -2.614, 1.892, -0.211, 1.129, 0.371, 0.022, 0xff0000, 0, 0, Math.PI)
}
function garland(g, len, y, z) {
  const n = Math.ceil(len / 0.089)
  for (let j = 0; j < n; j++) {
    const u = ((j + 0.5) * len) / n - len / 2
    g.put(
      'light',
      u,
      y + 0.079 * Math.cos(4 * u),
      z,
      len / n + 0.012,
      0.026,
      0.023,
      gold,
      -0.311 * Math.sin(4 * u),
    )
  }
}
export function ohiaRoom(f) {
  const { name, bar, box, frame, bottles, put, table, fan, planter, round, lamp } = f
  const modern = name === meet
  const seat = modern ? teal : koa
  bar(-2.792, -8.415, Math.PI / 2, 8.106, seat, koa, wood)
  bottles(-4.343, -8.393, Math.PI / 2, 7.881)
  for (const z of [-5.964, -9.871]) {
    screen(frame(-3.985, z, Math.PI / 2), 0, 2.147, 0)
    f.taps(-2.966, z, Math.PI / 2)
    fan(0.02, z, ink)
  }
  const rail = frame(-3.466, -8.402, Math.PI / 2)
  rail.box(0, 2.682, 0, 8.344, 0.411, 0.638, koa)
  garland(rail, 8.11, 2.607, 0.375)
  for (let j = 0; j < 55; j++)
    rail.put(
      'frond',
      -4.066 + j * 0.149,
      2.473 + 0.073 * Math.cos(4 * j),
      0.35,
      0.159,
      0.473,
      0.049,
      j % 2 ? 0x8b7a46 : 0x73502b,
      0.219 * Math.cos(j),
    )
  for (const [j, z] of [-5.45, -8.137, -10.824].entries()) {
    const u = modern ? 1.938 : 2.286
    table(u, z, wood, seat, true, 4)
    lamp(u, z, 0.267, 2.189, modern ? 0xc68797 : gold)
    if (modern)
      for (const s of sides) {
        const chair = frame(u + 0.706 * s, z, (Math.PI / 2) * s)
        chair.put('oval', 0, 0.749, 0.238, 0.497, 0.588, 0.091, teal)
        for (let i = -2; i <= 2; i++)
          chair.put('frond', i * 0.064, 0.768, 0.176, 0.077, 0.312, 0.01, 0x80bca9, i * 0.27)
      }
  }
  for (const s of sides) planter(3.991, -8.134 + s * 3.772)
  const mural = frame(4.491, -8.331, -Math.PI / 2)
  mural.box(0, 1.638, 0, 8.116, 1.832, 0.066, modern ? 0x964659 : 0x292323)
  for (let j = 0; j < 11; j++) {
    const u = -3.67 + 0.731 * j
    mural.put('oval', u, 1.335 + 0.087 * Math.cos(j), 0.071, 1.321, 0.972, 0.059, 0x263c43)
    for (let s = 0; s < 4; s++)
      mural.put('frond', u + 0.125 * Math.sin(s * 4), 1.659, 0.105, 0.166, 0.814, 0.053, 0x273834, s * 0.731)
  }
  garland(mural, 8.03, 2.499, 0.182)
  for (let j = 0; j < 3; j++) round(-2.952 + j * 2.925, -13.802, 0.541, seat, wood, 3)
  for (const s of sides) {
    const post = frame(s * 1.368, -12.294)
    post.foot(0.37, 0.35)
    post.put('tube', 0, 1.409, 0, 0.351, 2.87, 0.351, koa)
    post.put('oval', 0, 1.875, 0.186, 0.559, 0.863, 0.342, wood)
    for (const a of sides) post.put('oval', a * 0.128, 1.971, 0.345, 0.213, 0.083, 0.056, ink, a * 0.28)
    post.put('oval', 0, 1.724, 0.368, 0.285, 0.108, 0.026, ink)
  }
  box(0, 2.866, -9.398, 0.177, 0.162, 12.71, ink)
  put('stallSign', 0, 2.125, -15.432, 3.559, 0.585, 0.015, 0)
}
// Unit 137. Dimensions of the fit-out are estimated from the reception
// photographs and the published area. All distances are in metres.
export function studio(f) {
  const { box, put, frame, planter } = f
  const wall = frame(2.61, -2.55, -Math.PI / 2)
  wall.box(0, 1.722, 0, 2.41, 1.713, 0.096, 0x594137)
  for (let j = 0; j < 2; j++)
    wall.put('stallSign', 0, 1.997 - j * 0.404, 0.063, 1.64 + j * 0.23, 0.391, 0.02, j ? 0xff0000 : 0)
  function desk(g, w) {
    g.foot(w, 0.66)
    g.box(0, 0.519, 0, w, 1.038, 0.599, koa)
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 5; j++) {
        const x = ((j - 2) * w) / 5
        g.box(
          x,
          0.069 + i * 0.098,
          0.309,
          w / 5 - 0.009,
          0.091,
          0.042 + 0.017 * Math.cos(i + j),
          [0x786459, 0x584b42, 0xb7a394, 0x918076][(j * 13 + i * 7 + i * j) % 4],
        )
      }
    g.box(0, 1.056, 0, w + 0.083, 0.107, 0.712, wood)
    g.box(-0.31, 1.145, 0, 0.32, 0.07, 0.221, ink)
    g.box(-0.31, 1.331, 0, 0.422, 0.29, 0.046, ink)
    g.box(-0.31, 1.331, 0.025, 0.394, 0.259, 0.008, 0x848d94)
    for (let i = 0; i < 6; i++)
      g.put('tube', 0.271 + i * 0.068, 1.182, 0.016, 0.059, 0.146, 0.059, i % 2 ? cream : ink)
  }
  desk(frame(2.236, -2.55, -Math.PI / 2), 2.454)
  desk(frame(-1.511, -1.906, -0.28), 1.856)
  planter(2.07, -4.324)
  const colors = [0, 0xff0000, 0x00ff00, 0xffff00, 0x0000ff, 0xff00ff, 0x00ffff, 0xffffff]
  function gallery(g, n) {
    for (let j = 0; j < n; j++)
      for (let i = 0; i < 3; i++) {
        const x = (j - (n - 1) / 2) * 0.421,
          y = 1.331 + i * 0.502
        g.box(x, y, 0, 0.399, 0.481, 0.066, ink)
        g.box(x, y, 0.037, 0.368, 0.452, 0.018, cream)
        g.put('flashPrint', x, y, 0.051, 0.305, 0.406, 0.013, colors[(j * 5 + 3 * i) % 8])
      }
  }
  gallery(frame(-2.608, -3.26, Math.PI / 2), 11)
  gallery(frame(0, -5.81), 12)
  gallery(frame(2.608, -4.841, -Math.PI / 2), 4)
  for (const s of sides) {
    const x = s * 1.678
    frame(x, -5.296).foot(1.327, 0.616)
    box(x, 0.497, -5.296, 1.327, 0.994, 0.616, red)
    for (let j = 0; j < 6; j++) box(x, 0.153 + j * 0.147, -4.98, 1.166, 0.028, 0.039, steel)
    box(x, 1.014, -5.296, 1.362, 0.061, 0.66, ink)
    box(x, 2.836, -2.944, 0.048, 0.067, 5.52, ink)
    for (let i = 0; i < 5; i++) {
      const z = -0.746 - 1.05 * i
      put('tube', x, 2.732, z, 0.132, 0.189, 0.132, ink)
      put('light', x, 2.631, z, 0.117, 0.015, 0.117, cream)
    }
  }
  const bed = frame(-1.622, -3.761)
  bed.foot(0.752, 1.951)
  for (const s of sides) {
    bed.box(0, 0.074, s * 0.574, 0.656, 0.079, 0.189, steel)
    bed.put('tube', 0, 0.399, s * 0.574, 0.116, 0.648, 0.116, steel)
    bed.box(0, 0.666, s * 0.574, 0.573, 0.074, 0.123, steel)
  }
  for (let j = 0; j < 3; j++) {
    bed.box(0, 0.752, (j - 1) * 0.647, 0.744, 0.145, 0.633, ink)
    bed.put('oval', 0, 0.821, (j - 1) * 0.647, 0.747, 0.098, 0.635, 0x403635)
  }
  bed.put('oval', 0, 0.889, -0.692, 0.475, 0.125, 0.295, ink)
}
