import { arcade, boutique } from './boutiques.js'
import { outrigger } from './outrigger.js'
import { inscription } from './finishes.js'
import { gateway, merchandise } from './bazaar.js'
import { noodleHouse } from './kuhio.js'
import { lane, laneAngle } from './inland.js'
import { terrace } from './terrace.js'
import { PI, cos, sin, rand, pick } from './geometry.js'

const ivory = 0xfffae9,
  sand = 0xe7d8bc,
  bronze = 0x513427

function planter(f, w, y = 2.24, flowers = false) {
  f.box(0, y + 0.19, 0, w, 0.38, 0.75, 0xb8a994)
  f.box(0, y + 0.39, 0, w + 0.065, 0.09, 0.83, sand)
  f.box(0, y + 0.445, 0, w - 0.13, 0.03, 0.66, 0x473225)
  for (let i = -w / 2 + 0.25; i < w / 2; i += 0.48) {
    f.plant(i, y + 0.43, 0.035, 0.56 + 0.12 * cos(i * 7), i, true)
    f.plant(i, y + 0.44, 0.225, 0.32, i + 5)
    f.solid('orb', i, y + 0.55, 0, 0.57, 0.28, 0.54, 0x375d2b)
    if (flowers) {
      const tint = pick([0xe63473, 0xef6586, 0xad2c73])
      for (let j = 0; j < 5; j++)
        f.solid(
          'orb',
          i + 0.13 * cos(j * 2.4),
          y + 0.91 + 0.095 * sin(i * 17 + j),
          0.19 + 0.08 * sin(j * 2.4),
          0.096,
          0.093,
          0.095,
          tint,
        )
    }
    if (y < 3) f.block(i, 0, 0.5)
  }
  if (y < 3) f.shade(0, 0, w, 0.58)
}

function showroom(f, w, car) {
  const { box, sign, solid, pole } = f
  f.pane(0, 4, 0.361, w - 0.25, 3.44)
  box(0, 2.24, -2.55, w, 0.098, 5.72, 0xaba9a4)
  box(0, 5.79, -2.52, w, 0.13, 5.96, 0xe5e0d8)
  box(0, 4.07, -5.38, w, 3.6, 0.15, 0xa8a6a2)
  for (const j of [-1, 1]) {
    box(4.59 * j, 4.07, -2.56, 0.2, 3.6, 5.99, 0xebe6da)
    box(4.59 * j, 4.07, 0.44, 0.29, 3.6, 0.35, 0xefe7da)
    box(2.95 * j, 4.07, 0.35, 0.052, 3.6, 0.07, 0x27292a)
    sign(j * 2.22, 4.63, -5.24, 3.55, 0.65, j < 0 ? 'ENERGY' : 'CHARGING', '#2b3033', '#fafbff', 'SIZE Arial')
    for (const x of [-1.7, 0, 1.7]) solid('glow', x, 5.707, -2.41 + j * 1.19, 1.53, 0.04, 0.36, 0xffffff)
  }
  // Two storeys share a deep, limestone-framed reveal. The blue-grey
  // band between them stops at the stone piers rather than wrapping them.
  box(0, 6.59, -2.51, w, 1.78, 5.81, 0x9eabb5)
  box(0, 9.58, -5.29, w, 4.68, 0.2, 0x393d3f)
  box(0, 11.76, -2.43, w, 0.41, 6.17, 0xe5decb)
  box(0, 12.14, 0.33, w, 0.57, 0.71, 0xe2cfb3)
  f.pane(0, 9.51, 0.331, w - 0.27, 4.13)
  for (const x of [-4.51, -0.8, 4.51]) {
    box(x, 7.21, 0.411, 0.59, 10.1, 0.52, 0xe6d7bb)
    f.cladding(x, 7.23, 0.679, 0.592, 9.99)
    box(x, 2.58, 0.428, 0.62, 0.72, 0.61, 0x302c28)
    box(x, 6.83, 0.78, 0.32, 0.18, 0.23, 0x675e55)
    for (const y of [5.1, 9.83]) box(x, y, 0.688, 0.586, 0.019, 0.023, 0x938878)
  }
  for (const j of [-1, 1]) {
    box(4.59 * j, 9.51, -2.51, 0.22, 4.18, 5.78, 0xb2ada1)
    for (const x of [-1.7, 0, 1.7]) solid('glow', x, 11.524, -2.4 + j * 1.21, 1.53, 0.05, 0.36, 0xffffff)
  }
  for (const x of [-3.08, -1.87, 1.13, 2.75]) box(x, 9.51, 0.36, 0.036, 4.1, 0.082, 0x20272d)
  for (const y of [5.723, 7.45, 11.58]) box(0, y, 0.425, w, 0.105, 0.13, 0xe2e6e7)
  for (let j = 0; j < 56; j++) box(-4.43 + j * 0.16, 6.57, 0.411, 0.015, 1.65, 0.023, 0x82959e, 0, 0, 0, 28)
  inscription(f, 'TESLA', -2.65, 6.64, 0.46, 2.44, 0.324, 0xffffff)
  solid(car, -1.64, 7.485, -1.42, 1, 1, 1, 0xffffff, 0, 0, PI + 0.155, 72)
  box(0, 2.304, 0.35, w, 0.116, 0.12, 0x333537)
  for (const x of [-2.11, -0.45, 2.11]) box(x, 4.04, 0.36, 0.038, 3.5, 0.07, 0x313339)
  for (const x of [3.31, 3.51]) pole(x, 3.52, 0.47, 0.038, 0.75, 0x898785)
  box(-3.63, 2.97, -1.1, 0.43, 1.36, 0.32, 0xeaeaea)
  box(-3.63, 3.46, -0.927, 0.38, 0.26, 0.04, 0x202729)
  solid(car, 0.26, 2.298, -2.11, 1, 1, 1, 0x475565, 0, 0, -0.38, 75)
  for (const [x, y, z, a] of [
    [0.26, 2.294, -2.11, -0.38],
    [-1.64, 7.483, -1.42, PI + 0.155],
  ]) {
    const floor = f.sub(x, z, a)
    floor.solid('shadow', 0, y, 0, 5.36, 1, 2.62, 0xffffff)
    for (const i of [-1, 1])
      for (const j of [-1, 1]) floor.solid('shadow', i * 1.44, y + 0.002, j * 0.83, 0.76, 1, 0.57, 0xffffff)
  }
  f.lamp(0, 4.9, 0.78, 6)
  for (let x = -4.5; x <= 4.5; x += 0.5) f.block(x, 0.31, 0.32)
}
function market({ strip, shop, sedan, courtPortal }, map) {
  const front = strip(-14.5, -13.24)
  // Segmented wood fascia and continuous lettering share the same arc.
  const n = 24,
    radius = 23,
    span = 0.96
  for (let i = 0; i < n; i++) {
    const a = span * ((i + 0.5) / n - 0.5),
      x = radius * sin(a),
      z = radius * (cos(a) - 1) + 2.58
    const f = front.sub(x, z, a),
      w = 2 * radius * Math.tan(span / (2 * n))
    f.solid('koa', 0, 6.84, -0.15, w + 0.043, 1.31, 0.33, 0x914934)
    if (i < 4 || i >= 20)
      for (let j = -1; j <= 1; j++)
        f.solid(
          'koa',
          j * 0.31,
          6.84,
          0.043,
          0.054,
          1.29,
          0.059,
          0x633423,
          0,
          ((i + j) % 2 === 0 ? 1 : -1) * 0.23,
        )
    for (const h of [6.16, 7.53]) f.box(0, h, -0.12, w + 0.09, 0.15, 0.46, sand)
    f.box(0, 7.69, -0.39, w + 0.09, 0.18, 0.91, ivory)
    f.solid('orb', 0, 7.91, -0.3, 1.34, 0.41, 0.66, 0x38592b)
    f.plant(-0.24, 7.82, -0.22, 0.63 + 0.14 * cos(i * 6.8), i, true)
    f.plant(0.24, 7.8, -0.14, 0.52 + 0.15 * sin(i * 4), i + 0.4)
    for (let j = 0; j < 4; j++)
      f.solid(
        'orb',
        rand() * 0.9 - 0.45,
        7.97 + rand() * 0.28,
        0.015,
        0.103,
        0.108,
        0.115,
        pick([0x628335, 0x7a942e, 0xc84a82, 0xa53571]),
      )
    front.box(x, 6.32, z / 2 - 1.65, 0.96, 0.43, z + 3.3, 0x765341)
  }
  arcade(front)
  front.solid('koa', 0, 6.52, -5.9, 21, 1.02, 9.2, 0x6b5036)
  front.box(0, 9.58, -10.1, 22, 5.78, 0.4, 0x22423f)
  front.display(0, 9.65, -9.84, 20, 4.8, 3)
  front.box(0, 12.45, -10.4, 21.4, 0.41, 2.8, 0x40312b)
  front.box(0, 12.64, -9.02, 21.6, 0.23, 0.6, sand)
  for (let x = -9; x <= 9; x += 3) front.box(x, 9.68, -9.6, 0.28, 5.6, 0.29, bronze)
  front.solid('koa', 0, 7.41, -4, 20, 0.46, 9.51, bronze)
  front.pane(0, 8.19, -0.32, 18, 1.09)
  front.box(0, 8.74, -0.32, 18, 0.074, 0.076, bronze)
  for (let j = -9; j <= 9; j += 2) front.pole(j, 8.17, -0.32, 0.043, 1.14, bronze)
  for (const side of [-1, 1]) {
    for (const x of [5.35, 9.45]) {
      front.solid('shell', side * x, 4.15, 0.28, 0.69, 4.1, 0.69, sand)
      front.box(side * x, 2.51, 0.28, 0.86, 0.6, 0.86, 0x736557)
      front.box(side * x, 5.91, 0.28, 0.9, 0.31, 0.9, ivory)
      front.block(side * x, 0.28, 0.62)
    }
    front.box(side * 7.92, 4.11, -2, 6.1, 4.14, 0.32, 0x2b2822)
    front.display(side * 7.92, 4.07, -1.79, 6, 3.72, side > 0 ? 2 : 0)
    front.box(side * 5.09, 4.16, -7.54, 0.65, 4.15, 15, 0x6d5540)
    const hall = front.sub(side * 4.74, -7, (-side * PI) / 2)
    for (const u of [-3.56, 3.56]) {
      hall.display(u, 3.96, 0.035, 6.75, 3.37, side > 0 ? 4 : 2)
      hall.box(u, 5.79, 0.08, 6.93, 0.25, 0.22, bronze)
      for (const d of [-3.43, 0, 3.43]) hall.box(u + d, 4.02, 0.115, 0.15, 3.67, 0.2, bronze)
    }
    for (let j = 0; j < 5; j++) {
      front.pole(side * 3, 5.98, -j * 3, 0.28, 0.09, 0xffdaa1)
      front.lamp(side * 3, 5.89, -j * 3, 5)
    }
    planter(front.sub(side * 5.5, 2.07), 3.65)
    map.streetTrees.push([...front.at(side * 6, 2), true, 13])
    map.streetTrees.push([...front.at(side * 7, -5), true, 14.5])
  }
  for (const x of [-1.26, 1.26]) front.pole(x, 5.74, 0.3, 0.045, 0.52, bronze)
  front.box(0, 5.15, 0.3, 4.31, 0.84, 0.28, 0x262528)
  front.sign(0, 5.15, 0.46, 4.24, 0.81, '◉   Target', '#252528', '#faf8f7', 'bold SIZE Arial')
  front.box(0, 6.36, -10.5, 10, 0.64, 9, bronze)
  front.shade(0, -5, 14, 0.88)
  for (const [u, w, name, tile] of [
    [-40, 12, 'BALENCIAGA', 0],
    [-29.5, 9, 'ROLEX', 1],
    [0.55, 9.4, 'T E S L A', 0],
    [18, 12, 'ABC STORES', 5],
  ]) {
    const f = strip(u, u === 18 ? -16.89 : -13.13)
    if (name === 'T E S L A') {
      showroom(f, w, sedan)
      continue
    }
    if (u < 0) {
      boutique(f, w, tile === 1)
      continue
    }
    shop(f, w, name, tile, 3.69, 1)
    f.box(0, 9.23, 0.04, w, 6.16, 0.77, sand)
    f.box(0, 9.27, 0.52, w - 0.95, 4.34, 0.3, 0x28434e)
    for (let k = -1; k <= 1; k++) f.box(k * w * 0.282, 9.27, 0.71, 0.095, 4.37, 0.2, 0xb7aba1)
    f.box(0, 11.89, 0.37, w + 0.08, 0.52, 1.87, ivory)
    f.box(0, 6.78, 0.43, w + 0.08, 0.5, 1.43, ivory)
    if (u < 0) f.cladding(0, 6.78, 1.155, w, 0.53)
  }
  const tower = strip(6.6, -16.48)
  for (const d of [-1, 1]) for (const b of [-1, 1]) tower.box(d * 2.1, 11, b * 2.05, 0.48, 13, 0.48, bronze)
  for (let b = -1; b <= 1; b += 2) tower.beam([b * 2, 13, 2.06], [-b * 2, 17, 2.06], 0.17, sand, 'box')
  tower.box(0, 17.44, 0, 5.88, 0.42, 5.88, ivory)
  tower.box(0, 17.12, 0, 5.62, 0.26, 5.62, bronze)
  // The side return of the showroom faces a small planted forecourt.
  const wing = strip(5.29, -14.94).sub(0, 0, PI / 2)
  wing.solid('shell', 0, 7.21, 0, 4.84, 10.02, 0.25, sand)
  for (const [h, height, tile] of [
    [4.07, 3.25, 0],
    [9.43, 4.14, 3],
  ]) {
    wing.display(0, h, 0.163, 4.15, height, tile)
    wing.pane(0, h, 0.238, 4.18, height)
    for (const x of [-2.08, -0.76, 0.76, 2.08]) wing.box(x, h, 0.279, 0.079, height, 0.14, bronze)
  }
  planter(wing.sub(0, 1.03), 3.98, 2.24, true)
  const link = strip(8.76, -16.39)
  link.solid('koa', 0, 4.38, 0, 6.34, 4.42, 0.34, bronze)
  link.display(0, 3.99, 0.193, 6.1, 3.54, 4)
  link.pane(0, 4.01, 0.55, 6.16, 3.51)
  for (let j = -2; j <= 2; j++) link.solid('brass', j * 1.52, 4.02, 0.59, 0.069, 3.66, 0.11, bronze)
  link.solid('koa', 0, 6.14, 0.83, 6.53, 0.34, 2.62, bronze)
  for (let j = -6; j <= 6; j++) link.solid('koa', j * 0.51, 5.92, 1.09, 0.091, 0.12, 2.52, 0x9c6742)
  link.sign(0, 6.1, 2.18, 3.45, 0.305, 'W A I K I K I   S U R F', '#513427', '#ffeec6')
  for (const s of [-1, 1]) {
    link.solid('shell', s * 2.97, 4.06, 1.91, 0.36, 3.81, 0.36, sand)
    link.block(s * 2.97, 1.91, 0.39)
    link.lamp(s * 1.27, 5.91, 1.71, 5)
  }
  for (let j = -6; j <= 6; j++) link.block(j * 0.5, 0.65, 0.36)
  planter(strip(17.56, -13.74), 3.62, 2.24, true)
  for (const u of [10.7, 18.81, 29.32, 36.25])
    map.streetTrees.push([...strip(u, -13.54).at(0, 0), true, 11 + 2 * sin(u)])
  // Open-air court, banyan limbs and aerial roots.
  const tree = strip(-17, -46)
  tree.pole(0, 2.49, 0, 9, 0.66, 0x896c58)
  tree.pole(0, 2.83, 0, 9.3, 0.11, 0xa58268)
  tree.block(0, 0, 4.67)
  for (let j = 0; j < 13; j++) {
    const f = tree.sub(0, 0, j * 2.4)
    f.beam([0.9, 2.85, 0], [0.35, 6.6, 0], 0.78, 0x67503b)
    f.beam([0.35, 6, 0], [5.8, 9, 0], 0.55, 0x614b38)
    f.beam([5.8, 9, 0], [10.5, 10, 0], 0.29, 0x614b38)
    for (let k = 0; k < 6; k++)
      f.pole(4 + rand() * 2, 5.25, rand() * 0.5, 0.045 + rand() * 0.12, 6.2, 0x735743)
    map.streetTrees.push([...f.at(7, 0), false, 13 + rand() * 5])
  }
  for (const [u, v, a] of [
    [-4, -43, -PI / 2],
    [-33, -44, PI / 2],
    [-22, -63, 0],
  ]) {
    const f = strip(u, v).sub(0, 0, a)
    for (let j = -1; j <= 1; j++) {
      const bay = f.sub(j * 6, 0)
      if (courtPortal && u === -4 && j === 1) courtPortal(bay)
      else shop(bay, 6, '', j === 0 ? 3 : 2)
    }
    planter(f.sub(0, 1.7), 4, 2.25, true)
  }
}

function moana({ strip }) {
  const f = strip(86.28, 16.1, true)
  // The upper belvedere is set back behind the projecting entry roof.
  f.box(0, 24.54, -3.3, 8.35, 3.95, 7.36, ivory)
  for (const j of [-2, -1, 0, 1, 2]) {
    const u = 1.42 * j
    f.box(u, 24.76, 0.439, 1.04, 1.84, 0.179, 0x263a45)
    f.solid('pole', u, 25.66, 0.45, 1.04, 0.14, 1.04, 0x263a45, PI / 2)
    f.pole(u + 0.666, 24.88, 0.563, 0.17, 2.21, ivory)
    f.box(u, 24.54, 0.587, 0.055, 1.65, 0.11, 0xb3a993)
  }
  for (const [y, w] of [
    [23.71, 8.9],
    [26.45, 9.35],
    [26.75, 10.43],
    [26.99, 10.9],
  ]) {
    f.box(0, y, -3.1, w, 0.24, w - 0.64, ivory)
  }
  f.pole(0, 28.63, -3.11, 0.067, 3.32, 0xc7c5bc)
  // Deep porte-cochère with fluted columns, capitals and a balustrade.
  f.box(0, 10.57, 1.59, 13.85, 1.06, 14.6, ivory)
  for (const [y, w, h] of [
    [10.06, 14, 0.23],
    [10.3, 14.2, 0.16],
    [11.1, 14.52, 0.28],
    [11.36, 14.94, 0.19],
  ]) {
    f.box(0, y, 1.59, w, h, w + 0.79, ivory)
  }
  for (const z of [7.46, -3.58])
    for (const u of [-5.84, -1.97, 1.97, 5.84]) {
      f.box(u, 2.73, z, 1.12, 1.12, 1.12, ivory)
      f.pole(u, 6.48, z, 0.84, 6.8, ivory)
      for (let k = 0; k < 16; k++)
        f.pole(u + 0.397 * cos((k * PI) / 8), 6.39, z + 0.397 * sin((k * PI) / 8), 0.074, 5.78, 0xf4ead7)
      for (const [y, r] of [
        [3.3, 1.12],
        [3.44, 1],
        [9.34, 0.97],
        [9.52, 1.13],
        [9.72, 1.28],
      ])
        f.pole(u, y, z, r, 0.17, ivory)
      f.box(u, 9.91, z, 1.46, 0.25, 1.46, ivory)
      f.block(u, z, 0.78)
    }
  for (let j = -15; j <= 15; j++) {
    f.box(j * 0.46, 10.86, 8.99, 0.21, 0.3, 0.47, ivory)
    f.pole(j * 0.43, 11.83, 8.24, 0.13, 0.89, ivory)
  }
  f.box(0, 12.23, 8.24, 13.6, 0.17, 0.3, ivory)
  f.box(0, 10.55, 8.935, 7.1, 0.49, 0.081, 0xe4d9c4)
  f.sign(0, 10.55, 8.99, 7, 0.48, 'M O A N A   S U R F R I D E R', '#e4d9c4', '#392d1f')
  for (let j = 0; j < 5; j++) f.box(0, 2.3 + 0.15 * j, 3.09 - j * 0.39, 10.6, 0.185, 0.45, ivory)
  f.box(0, 4.36, 1.05, 10, 4.2, 0.14, 0x453329)
  f.pane(0, 4.36, 1.16, 10, 4.2)
  for (const u of [-3.63, -1.21, 1.21, 3.63]) {
    f.box(u, 4.4, 1.126, 2.23, 3.43, 0.078, 0x70482a)
    f.box(u, 4.61, 1.173, 1.92, 2.63, 0.057, 0x2b211e)
    for (const j of [-1, 1]) {
      f.box(u + 0.58 * j, 4.63, 1.221, 0.032, 2.67, 0.047, 0xbe945f)
      f.box(u, 4.6 + 0.71 * j, 1.222, 1.9, 0.029, 0.047, 0xb88c58)
    }
    f.pole(u, 5.31, 1.245, 0.032, 1.24, bronze)
    f.solid('ball', u, 4.67, 1.25, 0.21, 0.32, 0.22, 0xffd188)
  }
  f.box(0, 6.54, 1.09, 10, 0.29, 0.21, ivory)
  for (const s of [-1, 1]) f.box(5.07 * s, 4.33, 1, 0.24, 4.39, 0.37, ivory)
  for (let i = -2; i <= 2; i++) f.box(i * 2.42, 4.42, 1.17, 0.18, 3.96, 0.31, bronze)
  f.shade(0, 2, 14, 0.7)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      const p = (i) => [s * 4.85 * sin((i * PI) / 16), 8.78 - 2.33 * (1 - cos((i * PI) / 16)), 1.33]
      f.beam(p(j), p(j + 1), 0.34, ivory, 'box')
    }
    planter(f.sub(s * 8.3, 6.5), 3.5, 2.24, true)
    f.lamp(s * 3, 8.22, 1, 12)
    for (const v of [-3, 4]) {
      f.pole(0, 9.46, v, 0.047, 1.33, bronze)
      f.solid('ball', 0, 8.69, v, 0.69, 0.95, 0.69, 0xffdfae)
    }
  }
  for (const [x, z, w] of [
    [0, 0.09, 11],
    [27, 0.07, 13.35],
    [-34, -0.1, 11.5],
    [14.98, -9.82, 16],
    [-16.13, -10.44, 16],
  ]) {
    const g = f.sub(x, z)
    g.box(0, 12.44, 0, w, 20.8, 0.97, 0xe5ddcd)
    for (let y = 2.71; y < 23; y += 0.185) g.box(0, y, 0.493, w, 0.022, 0.026, 0xbbae99)
    for (const d of [-1, 1]) g.box(d * (w / 2 - 0.19), 12.44, 0.63, 0.38, 20.8, 0.42, ivory)
    for (const h of [6.85, 10.42, 14.03, 17.64, 21.42, 23.55]) {
      g.box(0, h, 0.71, w + 0.45, 0.27, 1.23, ivory)
      g.box(0, h - 0.25, 0.64, w + 0.18, 0.21, 0.98, 0xf2e9d6)
    }
    const n = Math.round(w / 3.1)
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) / n - 0.5) * w
      for (let k = 0; k < 5; k++) {
        if (!x && k === 0) continue
        const h = 4.57 + k * 3.62,
          r = k === 0 ? 1.15 : 0.78
        g.box(u, h, 0.55, r * 2 + 0.37, 2.74, 0.21, ivory)
        g.box(u, h, 0.67, r * 2, 2.49, 0.13, pick([0x33434d, 0x617279, 0x435361]))
        g.box(u, h, 0.8, 0.086, 2.6, 0.14, ivory)
        g.box(u, h + 0.33, 0.8, 2 * r, 0.085, 0.14, ivory)
        g.box(u, h - 1.36, 0.79, r * 2 + 0.58, 0.14, 0.44, ivory)
        if (!k || k === 4) {
          for (let i = 0; i < 10; i++) {
            const arch = (t) => [u + r * cos(t), h + 1.16 + r * sin(t), 0.81]
            g.beam(arch((i * PI) / 10), arch(((i + 1) * PI) / 10), 0.17, ivory, 'box')
          }
          g.solid('pole', u, h + 1.14, 0.59, r * 2, 0.13, r * 2, 0x384651, PI / 2)
        } else
          for (const d of [-1, 1]) g.box(u + d * 0.54, h + 1.52, 0.86, 1.23, 0.15, 0.31, ivory, 0, -d * 0.32)
      }
      g.solid('pole', u, 22.49, 0.55, 1.28, 0.34, 1.28, ivory, PI / 2)
      g.solid('pole', u, 22.49, 0.75, 0.92, 0.16, 0.92, 0x415259, PI / 2)
    }
    if (w > 15)
      for (const y of [6.84, 14]) {
        g.box(0, y, 1.47, w, 0.29, 3, ivory)
        g.box(0, y + 1, 2.87, w, 0.13, 0.18, ivory)
        for (let j = -34; j <= 34; j++) g.pole(j * 0.23, y + 0.56, 2.87, 0.082, 1, ivory)
      }
  }
}

export function landmarks(work, map) {
  const { strip, shop, frame } = work
  market(work, map)
  moana(work)
  // Each row follows a surveyed street edge. Widths are apportioned between shop bays.
  function parade(start, end, v, items, style = 0, slope = 0, h = 4.1) {
    const w = (end - start) / items.length
    items.forEach(([name, tile], i) => {
      const t = w * (i + 0.5),
        f = strip(start + t, v + t * slope, v > 0).sub(0, 0, -Math.atan(slope))
      shop(f, w, name, tile, h, style)
    })
  }
  parade(
    -207,
    -168,
    -10,
    [
      ['H&M', 2],
      ['', 0],
      ['', 2],
      ['', 2],
    ],
    1,
  )
  parade(
    -165,
    -135,
    -15.7,
    [
      ['Earl’s', 3],
      ['Rip Curl', 4],
      ['alo', 2],
    ],
    2,
  )
  parade(
    -119,
    -46,
    -15.65,
    [
      ['', 0],
      ['TUDOR', 1],
      ['SEIKO', 1],
      ['', 0],
      ['MAUI BREWING CO.', 3],
      ['Beachcomber', 3],
      ['', 2],
      ['', 1],
    ],
    1,
    0.036,
  )
  parade(
    -205,
    -128,
    15.18,
    [
      ['FENDI', 0],
      ['MONCLER', 2],
      ['', 0],
      ['Royal Hawaiian Center', 2],
      ['', 1],
      ['', 2],
      ['', 0],
    ],
    1,
  )
  parade(
    -124,
    -89.5,
    12.91,
    [
      ['KITH', 2],
      ['', 4],
      ['', 0],
    ],
    2,
  )
  terrace(strip(-72.25, 12.96, true))
  outrigger(work, map)
  parade(
    16,
    41,
    20.52,
    [
      ['ROXY', 4],
      [map.hotelU === undefined ? 'SoHa Living' : '', 0],
      ['Honolulu Coffee', 3],
    ],
    1,
  )
  parade(24, 80, -16.93, [
    ['', 2],
    ['', 5],
    ['PRINCESS KA‘IULANI', 3],
    ['', 0],
    ['', 2],
    ['', 4],
  ])
  parade(89, 117, -16.92, [
    ['', 5],
    ['', 2],
    ['', 0],
  ])
  for (const [u, w] of [
    [52, 56],
    [103, 28],
  ]) {
    const f = strip(u, -17)
    f.box(0, 9.56, -4.72, w, 6, 10, 0x634b3c)
    for (const side of [-1, 1]) f.box(0, 8.66, side * 5 - 5, w + 0.96, 0.38, 12.93, 0x664b3e, side * 0.56)
    for (let j = -w / 2; j <= w / 2; j += 4) {
      f.box(j, 5.56, 1.75, 0.17, 0.24, 3.9, sand)
      f.box(j, 3.89, 3.45, 0.36, 3.47, 0.36, ivory)
    }
  }
  parade(
    132,
    185,
    21.36,
    [
      ['', 2],
      ['', 1],
      ['Sand People', 5],
      ['', 2],
      ['', 3],
      ['', 0],
    ],
    1,
    0,
    3.1,
  )
  parade(158, 171, -9.63, [['Kirin Restaurant', 3]], 0, 0.077)
  parade(
    186,
    264,
    -7.54,
    [
      ['SWIM', 3],
      ['', 0],
      ['Reyn Spooner', 2],
      ['', 1],
      ['Pualeilani Atrium Shops', 3],
      ['SHOR', 3],
      ['Kings & Queens', 2],
      ['', 4],
      ['', 0],
    ],
    1,
    0.073,
  )
  parade(
    279,
    292,
    -0.72,
    [
      ['Furusato Sushi', 3],
      ['ABC STORES', 5],
    ],
    2,
    0.08,
  )
  dukes(work, map)
  map.queue = []
  noodleHouse(work, map)
  const hyatt = strip(224, -4.54).sub(0, 0, -0.073)
  hyatt.box(0, 7.42, 1.12, 77, 0.58, 3.45, sand)
  hyatt.box(0, 7.97, 2.74, 77, 0.87, 0.24, 0x5e4839)
  hyatt.sign(0, 7.98, 2.89, 14, 0.78, 'H Y A T T    R E G E N C Y', '#5e4839', '#fff1db')
  for (let j = -36; j <= 36; j += 6) {
    hyatt.pole(j, 4.68, 2.35, 0.74, 5.12, ivory)
    hyatt.block(j, 2.35, 0.48)
    hyatt.cladding(j, 3.13, 2.71, 0.76, 1.9)
    planter(hyatt.sub(j, 2.32), 3, 8.44, true)
  }
  crown(hyatt)
  for (const [x, z, a, w, name, tile, h] of map.streets.fronts) {
    if (Math.abs(a + 0.7367) < 0.001 && Math.hypot(x - 99.65, z + 275.2) < 9) continue
    const f = frame(x, z, a)
    if (name || tile >= 0) {
      shop(f, w, name, tile, h, tile === 3 && h > 3.8 ? 2 : 0)
    } else {
      f.box(0, 2.09 + h / 2, 0.27, 0.13, h, 0.14, 0x63574b)
      f.box(0, 2.37, 0.23, w, 0.33, 0.51, 0x8c806f)
      if (rand() < 0.21) f.box(0, h + 1.48, 0.62, w - 0.38, 0.15, 1.7, 0x2c564d, 0.23)
    }
  }
}

function crown(f) {
  const gold = 0xe4b36a
  for (let j = -2; j <= 2; j++) {
    const g = f.sub(j * 5, 1.67)
    g.box(0, 6.65, 0, 4.93, 1.35, 0.15, 0x385061)
    for (const d of [-1, 0, 1]) g.box(d * 1.63, 6.65, 0.13, 0.061, 1.35, 0.13, bronze)
    g.box(0, 5.93, 0.12, 5, 0.17, 0.38, gold)
    g.box(0, 7.37, 0.82, 5, 0.34, 2.17, gold)
    if (Math.abs(j) === 2) {
      g.box(0, 4.86, 1.03, 0.63, 5.14, 0.71, sand)
      for (const y of [2.72, 5.91, 7.18]) g.box(0, y, 1.03, 0.82, 0.28, 0.91, ivory)
    }
  }
  for (let i = 0; i < 8; i++) {
    const g = f.sub(0, -4, (i * PI) / 4)
    g.pole(0, 12.5, 8, 1.08, 8.17, sand)
    for (const y of [8.44, 15.2, 16.46]) g.pole(0, y, 8, 1.34, 0.3, gold)
    g.box(0, 16.98, 8, 0.29, 1.12, 0.29, gold, 0, PI / 4)
    const h = g.sub(0, 0, PI / 8)
    for (const y of [15.26, 16.33]) h.box(0, y, 7.4, 6.36, 0.24, 0.29, ivory)
    for (let j = -2; j <= 2; j++)
      for (const d of [-1, 1]) {
        const x = j * 1.13
        h.beam([x, 16.26, 7.4], [x + d * 0.58, 15.31, 7.4], 0.14, gold, 'box')
      }
  }
}

function dukes(work, map) {
  const f = work.frame(...lane(0, 0), laneAngle)
  for (let u = 25; u < 147; u += 19) {
    f.pole(u, 4.58, -2.19, 0.14, 4.85, 0x414d47)
    f.box(u, 6.97, -1.61, 0.27, 0.17, 1.43, bronze)
    f.lamp(u, 6.83, -0.99, 9)
    f.beam([u, 5.86, -2.19], [u, 5.24, 5.15], 0.037, bronze)
    for (let j = 0; j < 9; j++) f.pole(u, 5.66 - j * 0.065, -1.63 + j * 0.708, 0.124, 0.16, 0xffdfa9)
  }
  const colors = [0x327989, 0xf4c484, 0xdf6748, 0x2d5059, 0x406998, 0x9b4b49]
  for (let j = 0; j < 17; j++) {
    if (j === 9 || j === 13) continue
    const u = 22 + j * 5.32,
      g = f.sub(u, 6.7, PI)
    g.box(0, 3.46, -1.12, 5.21, 2.64, 2.3, bronze)
    g.display(0, 3.47, 0.058, 5.13, 2.48, [5, 2, 4, 2][j % 4])
    g.box(0, 4.96, 0.07, 5.4, 0.19, 4.62, pick(colors), 0.14)
    g.box(0, 4.53, 2.29, 5.4, 0.29, 0.1, ivory)
    g.box(0, 3.58, -2.32, 5.2, 2.88, 0.18, 0x6a5640)
    for (const s of [-1, 1]) {
      g.pole(s * 2.49, 3.42, 2.12, 0.104, 2.53, bronze)
      g.block(s * 2.49, 2.12, 0.224)
    }
    const counter = g.sub(1, 1.31)
    counter.box(0, 2.6, 0, 2.5, 0.83, 0.82, 0x9f6948)
    counter.cladding(0, 2.62, 0.42, 2.5, 0.8, true)
    counter.box(0, 3.06, 0, 2.62, 0.099, 0.97, sand)
    for (let j = 0; j < 7; j++) {
      const x = 0.31 * j - 1.04
      counter.pole(x, 3.18, 0, 0.21, 0.18, pick(colors))
      counter.pole(x, 3.27, 0, 0.16, 0.045, ivory)
      counter.block(x, 0, 0.49)
    }
    merchandise(g, j, colors)
    g.lamp(0, 4.56, 1.43, 6)
    if (j % 3 === 1) map.streetPeople.push([...g.at(-0.83, 2.32), 0.65])
  }
  gateway(f, map)
}
