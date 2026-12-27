import { Batch } from '../geometry.js'
import { waa, gunwale, ama, board } from './models.js'
import { umbrella } from './thatch.js'
import { desk, hut, boats, boardRack } from './rentalPlan.js'

const { PI, sin, cos } = Math
const cream = 0xf9f4e2,
  iron = 0x514f4b,
  gold = 0xffbf21,
  red = 0xb32225,
  teal = 0x008caa,
  blue = 0x147fc7,
  wood = 0x965a2a

function canoe(f, paint, rim) {
  const y = 2.094
  f.solid(waa, 0, y, 0, 1, 1, 1, paint, 0, 0, 0, 136)
  for (const angle of [0, PI]) f.solid(gunwale, 0, y, 0, 1, 1, 1, rim, 0, 0, angle, 136)
  f.solid(ama, 0, 2.015, 2.06, 1, 1, 1, paint, 0, 0, 0, 136)
  for (const x of [-2.7, -1.62, -0.54, 0.54, 1.62, 2.7]) {
    const width = 0.772 * (1 - 0.975 * Math.abs(x / 5.21) ** 2.65)
    f.solid('koa', x, 2.539, 0, 0.225, 0.057, width, wood)
  }
  for (const x of [-1.92, 1.92]) {
    f.pole(x, 2.056, 0, 0.612, 0.114, 0x383637)
    const path = [
      [-0.545, 2.708],
      [0.424, 2.711],
      [0.922, 2.819],
      [1.45, 2.753],
      [1.874, 2.577],
      [2.083, 2.218],
    ]
    for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i - 1],
        [c, d] = path[i]
      f.beam([x, b, a], [x, d, c], 0.084, wood)
    }
    for (const z of [-0.389, 0.389])
      for (let i = -2; i <= 2; i++) f.box(x + i * 0.032, 2.699, z, 0.021, 0.141, 0.126, cream)
    f.block(x, 1.02, 0.533)
  }
  for (let i = -6; i <= 6; i++) {
    f.block(i * 0.797, 0, 0.543)
    f.shade(i * 0.797, 0, 1.086, 0.46)
    if (Math.abs(i) <= 4) f.block(i * 0.702, 2.06, 0.404)
  }
}
function stack(g, count) {
  for (let k = 0; k < count; k++) {
    const y = 2.208 + k * 0.137
    for (const s of [-1, 1]) {
      g.box(s * 0.332, y, 0, 0.039, 0.04, 1.831, iron)
      for (const z of [-0.671, 0.671]) g.box(s * 0.316, y - 0.097, z, 0.035, 0.218, 0.038, iron, 0, 0.22 * s)
    }
    g.box(0, y - 0.014, 0, 0.628, 0.031, 1.758, k === count - 1 ? 0x297caa : 0x514f4a)
    for (const z of [-0.858, 0.858]) g.box(0, y, z, 0.682, 0.041, 0.041, iron)
  }
  for (const z of [-0.684, 0, 0.684]) g.block(0, z, 0.47)
  g.shade(0, 0, 1.133, 0.46)
}
function shadeRoof() {
  const sides = new Batch()
  const corners = [
    [-3.31, -1.74],
    [3.31, -1.74],
    [3.31, 1.74],
    [-3.31, 1.74],
  ]
  for (let i = 0; i < 4; i++) {
    const edge = (n, r, y) => [corners[n % 4][0] * r, y, corners[n % 4][1] * r]
    const a = edge(i, 1, 4.389),
      b = edge(i + 1, 1, 4.389)
    const c = edge(i + 1, 0.74, 4.837),
      d = edge(i, 0.74, 4.837)
    sides.quad(a, d, c, b, cream)
    sides.quad(b, c, d, a, cream)
    const e = edge(i + 1, 1, 4.281),
      h = edge(i, 1, 4.281)
    sides.quad(a, b, e, h, cream)
    sides.quad(h, e, b, a, cream)
  }
  const g = sides.geometry()
  g.name = 'Aqualani canvas'
  return g
}
// Keep descriptions generic since prices and packages change.
const options = {
  SURF: ['Boards', 'Lessons'],
  SUP: ['Paddles', 'Boards'],
  CANOE: ['Rides', 'Groups'],
}
const roof = shadeRoof()
function aqua(g) {
  g.solid(roof, 0, 0, 0, 1, 1, 1, cream, 0, 0, 0, 148)
  g.box(0, 4.839, 0, 4.925, 0.04, 2.587, cream)
  for (const x of [-2.476, 0, 2.476]) {
    for (const s of [-1, 1]) {
      g.pole(x, 3.413, s * 1.23, 0.06, 2.823, cream)
      g.beam([x, 3.684, s * 1.23], [x, 4.389, s * 1.704], 0.041, cream)
    }
  }
  g.box(0, 2.52, 1.053, 5.887, 1.039, 0.393, cream)
  g.solid('koa', 0, 3.067, 1.041, 5.972, 0.078, 0.722, 0xb19671)
  for (const x of [-1.816, -0.72, 0.39, 1.514]) g.box(x, 2.515, 1.257, 0.018, 1.004, 0.021, 0x998f7e)
  for (let j = -5; j <= 5; j++) g.block(j * 0.528, 1.059, 0.424)
  g.box(0, 2.561, -1.172, 5.214, 1.129, 0.254, cream)
  for (let j = -5; j <= 5; j++) g.block(j * 0.478, -1.165, 0.414)
  for (const s of [-1, 1]) {
    g.box(s * 2.65, 2.541, 0, 0.157, 1.098, 2.174, cream)
    g.block(s * 2.65, 0, 0.565)
    g.shade(s * 1.25, 0, 2.35, 0.57)
  }
  // Eyewear display and sunscreen stock. Leave the payment end open.
  g.box(-0.81, 3.597, -0.903, 2.927, 1.174, 0.11, 0x4d5758)
  g.solid('glow', -0.81, 4.06, -0.718, 2.843, 0.016, 0.075, 0xffe1a7)
  g.lamp(-0.81, 4.06, 0, 3.01)
  for (let i = 0; i < 3; i++) {
    const y = 3.133 + i * 0.309
    g.box(-0.815, y, -0.709, 2.921, 0.035, 0.367, cream)
    for (let j = 0; j < 12; j++) {
      const x = -2.067 + j * 0.226
      if (i === 2) {
        g.box(x, y + 0.129, -0.633, 0.191, 0.017, 0.032, 0x392f22)
        for (const s of [-1, 1])
          g.solid('ball', x + s * 0.05, y + 0.117, -0.613, 0.091, 0.061, 0.022, j % 2 ? 0x16384f : 0x211b14)
      } else {
        g.pole(x, y + 0.124, -0.721, 0.109, 0.214, [cream, blue, gold, teal][(j + i) % 4])
        g.pole(x, y + 0.244, -0.721, 0.056, 0.046, cream)
        g.pole(x, y + 0.123, -0.721, 0.114, 0.076, (i + j) % 4 === 0 ? teal : cream)
      }
    }
  }
  g.pane(-0.815, 3.578, -0.511, 2.922, 1.024)
  for (const x of [-2.27, -0.81, 0.64]) g.box(x, 3.578, -0.512, 0.035, 1.064, 0.053, cream)
  for (const y of [3.069, 4.091]) g.box(-0.815, y, -0.503, 2.951, 0.038, 0.056, cream)
  for (const x of [-1.96, -1.53, -1.1]) {
    g.box(x, 3.261, 0.884, 0.36, 0.304, 0.064, teal)
    g.box(x, 3.295, 0.928, 0.326, 0.129, 0.023, cream)
    g.sign(x, 3.295, 0.945, 0.324, 0.116, 'SUN CARE', '#fef7e1', '#176475')
  }
  g.box(1.087, 3.136, 1.039, 0.289, 0.084, 0.284, iron)
  g.box(1.087, 3.26, 1.039, 0.312, 0.216, 0.049, 0x243340, 0.163)
  g.box(1.087, 3.266, 1.07, 0.272, 0.166, 0.019, 0x6da6b6, 0.163)
  g.sign(1.712, 3.994, -0.83, 1.37, 0.291, 'BEACH RENTALS', '#0784a1')
  g.box(1.712, 3.994, -0.89, 1.39, 0.316, 0.106, cream)
  g.box(2.36, 3.44, -0.94, 0.48, 1.167, 0.137, 0x97673d)
  for (let i = 0; i < 3; i++) g.pole(2.209 + i * 0.137, 3.483, -0.827, 0.084, 1.299, wood)
  g.sign(-0.82, 4.216, -0.83, 2.863, 0.33, 'AQUALANI', '#117c92')
  for (const [x, title] of [
    [-1.88, 'SURF'],
    [0.342, 'SUP'],
    [1.943, 'CANOE'],
  ]) {
    g.box(x, 3.375, 1.13, 0.594, 0.565, 0.05, 0x164759)
    g.sign(x, 3.553, 1.159, 0.552, 0.166, title, '#007397')
    options[title].forEach((word, i) =>
      g.sign(x, 3.377 - i * 0.134, 1.159, 0.534, 0.122, word, '#fef7e1', '#143951', 'bold SIZE Arial'),
    )
  }
  g.box(1.684, 2.738, -0.479, 1.281, 1.2, 0.824, 0x088bbc)
  g.box(1.684, 3.354, -0.479, 1.298, 0.099, 0.838, cream)
  g.solid(board, -2.638, 3.299, 1.626, 0.68, 2.811, 0.225, 0x4ec7e7, -0.292, 0.271, -0.542)
  g.block(-2.638, 1.77, 0.368)
  for (let j = 0; j < 3; j++) stack(g.sub(-3.716 - j * 0.806, 1.29, 0.061 * j), 9 - j * 2)
  stack(g.sub(4.96, 1.233, PI / 2), 2)
}
function aloha(g) {
  g.solid('koa', 0, 2.53, 0, 3.648, 1.061, 1.793, wood)
  g.box(0, 3.122, 0, 3.808, 0.116, 2.07, 0xf1d495)
  for (let i = -9; i <= 9; i++) g.pole(i * 0.186, 2.551, 0.923, 0.169, 1.039, i % 3 ? 0xbc874b : wood)
  for (const s of [-1, 1]) {
    for (const z of [-0.758, 0.744]) g.pole(1.67 * s, 3.719, z, 0.094, 1.657, wood)
    g.solid(umbrella, 1.057 * s, 4.514, 0, 1.041, 1.059, 1.049, 0xbb8953, 0, 0, 0, 115)
    g.block(s * 1.207, 0, 1.107)
    g.shade(s * 1.076, 0, 2.002, 0.594)
  }
  g.block(0, 0, 1.1)
  for (const x of [-1.22, 0.98]) {
    g.box(x, 3.344, 0.785, 0.453, 0.327, 0.08, 0x6c4327)
    g.sign(x, 3.366, 0.832, 0.409, 0.225, x < 0 ? 'SURF' : 'CANOE', '#d89b3f', '#43240f')
  }
  g.pole(-0.372, 3.298, 0.451, 0.109, 0.237, cream)
  g.box(0.252, 3.215, 0.503, 0.284, 0.061, 0.176, iron)
  g.solid('koa', 0, 3.712, -0.771, 3.426, 1.161, 0.141, wood)
  g.sign(0, 3.959, -0.693, 3.172, 0.318, 'ALOHA BEACH SERVICES', '#ad3125', '#fff6ac')
  for (let k = 0; k < 5; k++) {
    const x = -1.34 + k * 0.657
    g.box(x, 3.481, -0.645, 0.605, 0.562, 0.069, k % 2 ? gold : red)
    g.box(x, 3.596, -0.624, 0.109, 0.256, 0.154, iron)
    for (const s of [-1, 1]) g.box(x, 3.356 + s * 0.074, -0.604, 0.609, 0.049, 0.04, iron)
  }
  for (let i = -2; i <= 2; i++)
    g.solid(board, -2.691, 2.418 + 0.194 * i, 0, 0.642, 2.681, 0.182, i % 2 ? red : gold, PI / 2)
  for (const z of [-0.743, 0.743]) {
    g.pole(-3.02, 2.756, z, 0.06, 1.533, wood)
    for (let j = 0; j < 5; j++) g.box(-2.712, 2.34 + j * 0.194, z, 0.678, 0.054, 0.052, wood)
    g.block(-2.694, z, 0.494)
  }
}
export function beachRentals(f, map) {
  aqua(f.sub(...desk))
  aloha(f.sub(...hut))
  canoe(f.sub(...boats[0]), cream, blue)
  canoe(f.sub(...boats[1]), gold, red)
  // Leave the break by the board stand open for beach access.
  for (const [u, v, a, n] of [
    [-11.23, 122.48, 0.473, 16],
    [-1.136, 117.436, 0.461, 11],
  ]) {
    const bed = f.sub(u, v, a)
    const w = 0.61 * n
    bed.box(0, 2.269, 0, w, 0.548, 0.831, cream)
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * 0.61
      bed.plant(x, 2.513, 0, 0.851 + 0.241 * sin(3.4 * j), j + 2, true)
      bed.plant(x, 2.494, 0.313, 0.566 + 0.171 * cos(j * 2.83), j + 7)
      bed.block(x, 0, 0.489)
    }
  }
  for (const [x, z] of [
    [-18.29, 128.51],
    [15.39, 119.26],
    [20.92, 114.71],
  ]) {
    f.box(x, 2.027, z, 0.384, 0.048, 0.384, 0x813625)
    f.pole(x, 2.149, z, 0.249, 0.227, 0xf04b28)
    f.pole(x, 2.302, z, 0.181, 0.09, cream)
    f.pole(x, 2.419, z, 0.132, 0.156, 0xf04b28)
    f.block(x, z, 0.218)
  }
  const rack = f.sub(...boardRack)
  for (let i = 0; i < 5; i++) {
    rack.solid(board, 0, 2.283 + i * 0.227, 0, 0.726, 3.157, 0.243, i % 2 ? cream : blue, PI / 2, 0, PI / 2)
  }
  for (const x of [-0.92, 0.92]) {
    for (const s of [-1, 1]) rack.box(x, 2.82, s * 0.411, 0.071, 1.636, 0.063, iron)
    for (let i = 0; i < 5; i++) rack.box(x, 2.186 + i * 0.227, 0, 0.061, 0.052, 0.871, iron)
  }
  for (let i = -2; i <= 2; i++) rack.block(i * 0.602, 0, 0.535)
  for (const [u, v, h] of [
    [-21.228, 130.398, 11.7],
    [-26.473, 132.636, 9.16],
    [19.386, 111.36, 10.6],
  ]) {
    map.streetTrees.push([...f.at(u, v), true, h])
    f.block(u, v, 0.253)
  }
}
