// Lilia Waikiki 104. The glazed storefront faces +Z. The kitchen depth
// and connection to the photographed private dining area are inferred.
import { roaster } from './gyu.js'
export const han = 'Han no Daidokoro'
export const hanViews = {
  [han]: {
    entry: ['계단식 샹들리에와 홀', 0.37, -0.392, -0.148, 0.246],
    case: ['바와 진열장', 0.788, -2.475, -0.621, 0.07],
    salon: ['별실과 매립 화로', 2.634, -10.692, 0.003, -0.176],
    grill: ['별실 안쪽 자리', 2.065, -15.799, 0.46, -0.52],
    glass: ['현관 유리와 쿠히오 거리', 0.821, -3.802, 2.7, 0.081],
  },
}
const black = 0x171619,
  bronze = 0x92633b,
  walnut = 0x522d20,
  cream = 0xf2ddb6,
  moss = 0x5b7148,
  slate = 0x3a3835
const sides = [-1, 1]
export function hanFront(base) {
  const f = base.sub(0, 0.544)
  const panes = [],
    height = 4.308
  const edges = [-4.73, -3.241, -1.981, -0.967, 0.967, 2.062, 3.45, 4.73]
  for (const [i, x] of edges.entries()) {
    f.box(x, 4.389, 0.123, 0.084, height, 0.134, black)
    if (i === 0 || i === 4) continue
    const a = edges[i - 1],
      w = x - a - 0.084
    panes.push([(a + x) / 2, 0.039, 0.096, w, height - 0.119])
    f.box((a + x) / 2, 2.284, 0.111, w, 0.084, 0.158, black)
  }
  f.room(0, 4.389, 0, 9.46, height, han, 3, panes, [0, 0.967, 0.048, 0])
  f.box(0, 5.505, 0.107, 1.906, 2.041, 0.149, black)
  f.sign(0, 5.541, 0.197, 1.724, 0.526, 'HAN', '#18181c', '#fffbee', 'bold SIZE Arial', 0.249, 0.751)
  f.sign(0, 5.188, 0.197, 1.712, 0.184, 'NO DAIDOKORO', '#18181c', '#ffffff', 'bold SIZE Arial')
  for (let i = 0; i < 6; i++) f.box(0, 6.219 + i * 0.054, 0.161, 9.57, 0.036, 0.106, black)
  f.box(0, 6.615, 0.66, 9.622, 0.153, 2.423, black)
  for (let j = 0; j < 53; j++)
    f.box((j - 26) * 0.179, 6.516, 0.764, 0.167, 0.047, 2.129, j % 4 ? 0xd0a36d : 0xb98c52)
  for (const s of sides) {
    f.lamp(s * 2.138, 6.433, 1.012, 4.63)
    f.box(s * 4.751, 4.354, 0.111, 0.116, 4.333, 0.187, black)
  }
  const door = f.sub(-0.991, 0.797, -1.33)
  for (const s of sides) {
    door.box(s * 0.497, 3.361, 0, 0.055, 2.212, 0.059, black)
    door.box(0, 3.361 + s * 1.089, 0, 1.023, 0.053, 0.063, black)
  }
  door.box(0.347, 3.367, 0.053, 0.024, 0.574, 0.068, bronze)
  f.box(-3.421, 2.536, 0.694, 2.182, 0.613, 1.066, slate)
  for (let i = 0; i < 11; i++)
    f.plant(
      -4.31 + i * 0.179,
      2.84,
      0.615 + 0.244 * Math.cos(i * 3),
      0.619 + 0.614 * Math.sin(i * 4) ** 2,
      i + 1,
      true,
    )
  for (const x of [-4, -3.338, -2.756]) f.block(x, 0.671, 0.523)
  for (let i = 0; i < 14; i++)
    for (let j = 0; j < 6; j++) {
      f.box(
        (i - 6.5) * 0.687,
        2.218,
        0.267 + j * 0.551,
        0.681,
        0.042,
        0.545,
        [0xc8b79d, 0xd3c4ab, 0xc4b59c][(i * 7 + j * 4) % 3],
      )
    }
  const stand = f.sub(2.138, 1.09, -0.182)
  for (const s of sides) stand.box(0, 2.757, s * 0.161, 0.537, 1.07, 0.046, black, 0, -s * 0.286)
  stand.sign(0, 2.773, 0.321, 0.473, 0.21, 'HAN', '#212124', '#ffeacc')
  f.block(2.138, 1.09, 0.331)
}
function chandelier(f) {
  const x = -0.245,
    z = -2.843
  for (let j = 0; j < 4; j++) {
    const r = 0.941 - j * 0.174,
      y = 4.094 - j * 0.351,
      n = 34 - j * 6
    f.put('loop', x, y, z, r * 2, r * 2, 0.471, bronze, 0, Math.PI / 2)
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n,
        u = x + r * Math.cos(a),
        v = z + r * Math.sin(a)
      f.put('quartz', u, y - 0.166, v, 0.113, 0.368, 0.113, 0xf7e5ab, 0, Math.PI, a)
      if (i % 2 === 0) f.put('spot', u, y - 0.163, v, 0.053, 0.249, 0.053, cream)
    }
  }
  f.put('tube', x, 3.517, z, 0.062, 1.549, 0.062, bronze)
  f.bounce(x, 2.664, z, 1.632)
}
function cage(f, x, z) {
  f.put('tube', x, 2.323, z, 0.021, 0.414, 0.021, black)
  f.put('spot', x, 2.077, z, 0.091, 0.199, 0.091, cream)
  for (let j = 0; j < 10; j++)
    f.put('loop', x, 2.043, z, 0.444, 0.518, 0.181, black, 0, 0, (j * Math.PI) / 10)
  f.bounce(x, 1.93, z, 0.759)
}
function grill(g, seats) {
  g.foot(0.949, 1.551)
  g.box(0, 0.393, 0, 0.519, 0.771, 0.847, black)
  g.put('granite', 0, 0.761, 0, 0.949, 0.078, 1.551, slate)
  roaster(g, 0, 0)
  for (const s of sides)
    for (let j = 0; j < seats; j++) {
      const z = (j - (seats - 1) / 2) * 0.716
      g.box(s * 0.354, 0.807, z, 0.176, 0.009, 0.299, 0xc1c4ac)
      for (const a of sides) g.box(s * 0.354 + a * 0.01, 0.819, z, 0.006, 0.008, 0.267, walnut)
      g.put('tube', s * 0.326, 0.813, z + 0.205, 0.102, 0.017, 0.102, cream)
    }
}
function bench(f, x, z, side, length, tone) {
  const g = f.frame(x, z)
  g.foot(0.634, length)
  g.box(0, 0.229, 0, 0.553, 0.427, length, black)
  g.put('upholstery', 0, 0.49, 0, 0.618, 0.131, length, tone)
  for (let j = 0; j < 4; j++)
    g.put(
      'upholstery',
      side * 0.254,
      0.893,
      ((j - 1.5) * length) / 4,
      0.163,
      0.829,
      length / 4 - 0.015,
      tone,
      side * 0.067,
    )
}
function privateRoom(f) {
  const { box, frame, put } = f
  box(2.518, 2.593, -14.138, 4.364, 0.156, 7.739, 0x503c34)
  put('damask', 2.518, 2.51, -14.138, 4.334, 0.028, 7.726, 0x865946)
  put('lining', 4.042, 1.251, -14.139, 0.108, 2.507, 7.626, 0xc9a784)
  frame(4.317, -14.139).foot(0.668, 7.626)
  box(2.28, 1.255, -18.013, 3.483, 2.515, 0.125, 0xb39174)
  const screen = frame(0.472, -14.131)
  screen.foot(0.159, 7.612)
  screen.put('board', 0, 1.269, 0, 0.079, 2.538, 7.612, walnut)
  for (let j = 0; j < 46; j++) screen.box(0.073, 1.257, -3.703 + j * 0.164, 0.068, 2.506, 0.034, black)
  for (const s of sides) {
    const jamb = frame(2.58 + s * 1.424, -10.279)
    jamb.foot(1.214, 0.131)
    jamb.put('board', 0, 1.271, 0, 1.214, 2.542, 0.131, walnut)
    // Continuous banquette against the wall, with space for service
    // between the opposite seat backs and the slatted screen.
    if (s > 0) bench(f, 3.586, -14.608, s, 6.333, 0x383734)
    else for (const z of [-12.201, -14.596, -16.99]) bench(f, 1.585, z, s, 1.522, 0x383734)
  }
  box(2.559, 3.374, -10.277, 4.28, 1.866, 0.167, walnut)
  for (const z of [-12.201, -14.596, -16.99]) {
    grill(frame(2.586, z), 2)
    cage(f, 2.586, z)
    for (const s of sides) put('spot', 2.586 + s * 0.809, 2.486, z, 0.106, 0.029, 0.106, cream)
  }
}
export function hanRoom(f) {
  const { bar, box, put, frame, bottles, chair, island } = f
  chandelier(f)
  const host = frame(-1.183, -1.643)
  host.foot(0.953, 0.604)
  host.put('granite', 0, 1.102, 0, 1.016, 0.082, 0.665, slate)
  host.box(0, 0.541, 0, 0.946, 1.072, 0.58, walnut)
  for (let i = 0; i < 15; i++) host.box((i - 7) * 0.061, 0.541, 0.302, 0.032, 1.059, 0.04, black)
  f.till(-1.21, -1.65, 1.14)
  bar(-2.254, -5.886, Math.PI / 2, 6.768, black, slate, walnut)
  put('granite', -2.254, 1.054, -5.886, 0.926, 0.047, 6.813, slate)
  bottles(-4.46, -5.783, Math.PI / 2, 6.827, 4)
  for (let i = 0; i < 5; i++) box(-4.19, 1.672, -2.39 - i * 1.695, 0.231, 3.314, 0.146, walnut)
  box(-4.266, 3.266, -5.78, 0.546, 0.139, 6.916, walnut)
  for (const s of sides) box(s * 0.749, 4.027, -6.197, 0.171, 0.22, 7.749, black)
  for (let j = 0; j < 4; j++) {
    const z = -2.071 - j * 2.049
    bench(f, 4.211, z, 1, 1.974, 0x675642)
    grill(frame(3.33, z), 2)
    for (const s of sides) chair(2.445, z + 0.373 * s, -Math.PI / 2, moss)
    const mirror = frame(4.611, z, -Math.PI / 2)
    mirror.put('glass', 0, 2.283, 0, 1.743, 1.778, 0.041, bronze)
    for (const s of sides) mirror.put('metal', s * 0.918, 2.347, 0, 0.105, 2.25, 0.134, bronze)
    put('spot', 3.254, 4.226, z, 0.181, 0.047, 0.181, cream)
  }
  const kitchen = frame(-2.407, -13.218)
  kitchen.foot(4.32, 6.76)
  kitchen.put('board', 0, 2.129, 0, 4.32, 4.262, 6.76, walnut)
  island(-2.328, -9.5, 0, 4.253, walnut, slate)
  const pass = frame(-2.41, -9.802)
  pass.box(0, 1.717, 0, 3.935, 1.34, 0.064, black)
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 1.24
    pass.put('metal', x, 1.802, 0.042, 1.203, 0.965, 0.038, slate)
    pass.put('light', x, 2.249, 0.104, 1.145, 0.027, 0.062, cream)
    for (let k = 0; k < 5; k++)
      pass.put('tube', x + 0.171, 1.337 + k * 0.034, 0.16, 0.281, 0.028, 0.274, cream)
  }
  pass.put('metal', 0, 1.291, 0.15, 3.87, 0.047, 0.334, bronze)
  for (let i = 0; i < 23; i++) pass.box((i - 11) * 0.172, 2.911, 0.063, 0.088, 0.998, 0.091, black)
  pass.put('board', 0, 3.542, 0.06, 4.185, 0.206, 0.222, black)
  box(-0.622, 2.12, -9.135, 0.746, 4.24, 1.117, walnut)
  frame(-0.622, -9.135).foot(0.746, 1.117)
  for (let i = 0; i < 14; i++)
    put('board', -0.622, 0.157 + i * 0.302, -8.571, 0.739, 0.296, 0.025, i % 3 === 1 ? 0x985331 : 0x704127)
  put('logo', -0.622, 2.137, -8.547, 0.721, 0.149, 0.014, 0)
  privateRoom(f)
}
