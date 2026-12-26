import { foliage } from './foliage.js'
import * as T from './three.module.min.js'
import { pick, rand, PI, cos, sin, hypot, paint, mesh, lambert, Batch } from './geometry.js'
import { toWorld } from './map.js'

function palmCrown() {
  const leaf = paint(256, 512, (c) => {
    c.lineCap = 'round'
    for (let i = 1; i < 62; i++) {
      const t = i / 63
      for (const s of [-1, 1]) {
        const x = 128 + s * (0.73 + rand() * 0.27) * 112 * Math.pow(sin(t * PI), 0.58),
          y = 506 - 437 * t
        c.fillStyle = pick(['#9db643', '#8eb446', '#b2c955', '#7f9135', '#c6d754', '#75a234'])
        c.beginPath()
        c.moveTo(128, y)
        c.quadraticCurveTo(x, y - 20, x, y - 68 - rand() * 20)
        c.quadraticCurveTo(x * 0.87 + 16, y - 32, 128, y - 18)
        c.fill()
      }
    }
    c.strokeStyle = '#ac9c49'
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(128, 512)
    c.lineTo(128, 1)
    c.stroke()
  })
  const crown = new Batch()
  for (let i = 0; i < 20; i++) {
    const a = i * 2.4,
      m = i / 20,
      r = 3.5 + rand() * 1.6 - m ** 4 * 2
    for (let j = 0; j <= 8; j++) {
      const t = j / 8,
        l = r * t
      for (const s of [-1, 1]) {
        const w = 0.92 * s * (1 - m * 0.28)
        const k = crown.p.length / 3
        crown.point(
          l * cos(a) - w * sin(a),
          t * (1.95 + 5.9 * m) - t * t * (4.7 - m * 0.5),
          l * sin(a) + w * cos(a),
          i < 6 ? 0x97b276 : 0xe5fabd,
          (s + 1) / 2,
          t,
        )
        if (j && s > 0) crown.idx.push(k - 3, k - 2, k, k - 3, k, k - 1)
      }
    }
  }
  const g = crown.geometry()
  g.material = lambert({ map: leaf, alphaTest: 0.36, vertexColors: true })
  g.material.shadowSide = T.DoubleSide
  return g
}

export function vegetation(map, kit, assets, lite) {
  const { put, beam } = kit
  const crown = palmCrown(),
    bough = foliage()
  const trunk = new T.CylinderGeometry(0.13, 0.23, 1, 8)
  trunk.material = lambert({ map: assets.bark })
  const spots = []
  function plant(x, z, palm = true, h = 7 + rand() * 8) {
    if (x > 7 && x < 24 && z < -33 && z > -49) return
    if (map.blocked(x, z) || map.distance(x, z) > -6 || spots.some(([a, b]) => hypot(a - x, b - z) < 3.1))
      return
    spots.push([x, z])
    const g = map.floor(x, z) - 0.1
    const dx = rand() * 2.9 - 1.45,
      dz = rand() * 2.9 - 1.45
    if (palm) {
      const q = h * 0.46
      beam([x, g, z], [x + dx * 0.78, g + q + 0.1, z + dz * 0.78], 1.2, 0xd8c7a8, trunk)
      beam([x + dx * 0.78, g + q - 0.1, z + dz * 0.78], [x + dx, g + h, z + dz], 0.93, 0xeed4ac, trunk)
      const size = 0.78 + rand() * 0.45
      put(crown, x + dx, g + h, z + dz, size, size, size, 0xffffff, rand() * 6, 0.15 * rand())
      put('orb', x + dx, g + h - 0.2, z + dz, 0.79, 1.07, 0.79, 0x574525)
    } else {
      put('pole', x, g + h * 0.28, z, 0.57, h * 0.56, 0.57, 0x67503b)
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4,
          r = rand() * h * 0.32
        const xx = x + r * cos(a),
          zz = z + r * sin(a)
        if (j < 4) beam([x, g + h * 0.32, z], [xx, g + h * 0.68, zz], 0.27, 0x67503b)
        const top = g + h * (0.65 + 0.24 * rand()),
          color = pick([0x657d34, 0x3c692f, 0x758a34, 0x39652b, 0x859d41])
        const close = hypot(x, z) < (lite ? 320 : 615)
        const size = close ? 0.45 : 0.76
        put('orb', xx, top, zz, h * size, h * size * 0.76, h * size, color, a)
        if (close && j % 2 === 0)
          put(bough, xx, top - h * 0.13, zz, h * 0.69, h * 0.59, h * 0.69, 0x88b448, a)
      }
    }
  }
  for (let u = -294; u < 510; u += 5 + rand() * 9) {
    const v = map.beach(u)
    plant(...toWorld(u, v - 16 - rand() * 6), true, 8 + rand() * 9)
    if (rand() < 0.73) plant(...toWorld(u, v - 25 - rand() * 10), rand() < 0.39, 5 + rand() * 8)
  }
  for (const [w, points, name] of map.roads) {
    if (w < 7) continue
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [a, b] = points[i],
        l = hypot(a - x, b - z)
      const main = name === 'Kalākaua Avenue'
      for (const s of [-1, 1])
        for (let t = 5; t < l; t += main ? 11 : 23) {
          const r = (w / 2 + (main ? 2.4 : 1.35)) * s
          plant(
            x + ((a - x) * t - (b - z) * r) / l,
            z + ((b - z) * t + (a - x) * r) / l,
            main || rand() < 0.22,
            6 + rand() * 7,
          )
        }
    }
  }
  for (const [x, z, p] of map.trees) plant(x, z, p, 5 + rand() * 8)
  for (let i = 0; i < 750; i++) {
    const x = rand() * 1200 - 510,
      z = x - 732 - rand() * 350
    if (z > -1100 && z < x * 0.93 - 778) {
      const h = 5 + rand() * 10
      put('orb', x, h * 0.5 + 1, z, h * 1.5, h, h * 1.5, pick([0x617f39, 0x527c39, 0x678736]))
    }
  }
  for (let i = 0; i < 120; i++) plant(-300 + rand() * 213, -99 + rand() * 130, rand() < 0.36, 6 + rand() * 7)
  for (let i = 0; i < 90; i++) plant(110 + rand() * 180, 115 + rand() * 215, rand() < 0.44, 7 + rand() * 8)
  // Tree line along the park at the foot of Diamond Head.
  for (let i = 0; i < 1200; i++) {
    const x = 465 + rand() * 850,
      z = 560 + rand() * 775
    const h = 8 + rand() * 19
    if (map.distance(x, z) < -45)
      put('orb', x, h * 0.32, z, h * 1.36, h, h * 1.4, pick([0x567344, 0x3f6237, 0x5e7838]))
  }
  plant(17, -85, false, 19)
  plant(13, 65, false, 15)
}

export function beach(scene, map, kit) {
  const { put, beam } = kit
  const canopies = new Batch()
  function shade(x, z, color, angle) {
    const y = map.floor(x, z)
    put('pole', x, y + 1.19, z, 0.064, 2.38, 0.064, 0xe8cc98)
    put('ball', x, y + 2.49, z, 0.17, 0.19, 0.17, color)
    for (let i = 0; i < 12; i++) {
      function p(j, r, h) {
        const a = angle + (j * PI) / 6
        return [x + r * cos(a), y + h, z + r * sin(a)]
      }
      const c = i % 2 ? color : 0xfff5df
      canopies.quad(p(i, 1.61, 1.89), p(i + 1, 1.61, 1.89), p(i + 1, 0.76, 2.31), p(i, 0.76, 2.31), c)
      canopies.quad(p(i, 0.76, 2.31), p(i + 1, 0.76, 2.31), p(i + 1, 0, 2.48), p(i, 0, 2.48), c)
      canopies.quad(p(i, 1.61, 1.89), p(i, 1.61, 1.76), p(i + 1, 1.61, 1.76), p(i + 1, 1.61, 1.89), c)
    }
    for (const s of [-1, 1]) {
      const pt = (d, h) => [
        x + s * 0.55 * cos(angle) + d * sin(angle),
        y + h,
        z - s * 0.55 * sin(angle) + d * cos(angle),
      ]
      put('box', ...pt(0.81, 0.33), 0.74, 0.13, 1.51, 0xf9f2df, angle)
      put('box', ...pt(-0.29, 0.61), 0.74, 0.13, 0.93, color, angle, 0.61)
      for (const d of [0.18, 1.32]) put('box', ...pt(d, -0.01), 0.68, 0.65, 0.09, 0xf5eee4, angle)
    }
  }
  for (let u = -188; u < 388; u += 4.6 + rand() * 2.8) {
    if (rand() < 0.18 || (u > 90 && u < 151) || (u > 221 && u < 273)) continue
    const d = map.beach(u) - 9.2 - rand() * 3
    const [x, z] = toWorld(u, d)
    if (map.blocked(x, z)) continue
    const angle = Math.atan2(map.beach(u + 3) - map.beach(u - 3), 6)
    const hue = u < -101 ? 0xf46f8d : u < -32 ? 0x1e89bb : u < 74 ? 0x3f99b3 : u < 214 ? 0xf1b33a : 0xe95c40
    shade(x, z, hue, -0.64 - angle + rand() * 0.31)
  }
  canopies.add(scene)
  for (const [x, z, a] of [
    [-188, 50, 0],
    [-38, 76, -0.32],
    [58, 123, -0.55],
    [145, 184, -0.78],
    [225, 255, -0.83],
  ]) {
    for (let i = -3; i <= 3; i++) {
      put(
        'ball',
        x + i * 0.49 * cos(a),
        map.floor(x, z) + 1.31,
        z - i * 0.49 * sin(a),
        0.51,
        2.65,
        0.15,
        pick([0xf4e9d0, 0xf78e36, 0xef5160, 0x2f9ca4, 0xf8c833]),
        a,
        0.26,
        i * 0.062,
      )
    }
  }
  for (const segment of [
    [
      [-283, 41],
      [-289, 93],
      [-281, 114],
      [-259, 134],
    ],
    [
      [184, 228],
      [170, 266],
      [184, 289],
    ],
    [
      [287, 416],
      [247, 435],
      [193, 304],
    ],
  ]) {
    for (let i = 1; i < segment.length; i++) {
      const [x, z] = segment[i - 1],
        [a, b] = segment[i],
        length = hypot(x - a, z - b)
      for (let d = 0; d < length; d += 0.31) {
        put(
          'orb',
          x + ((a - x) * d) / length + rand() * 4 - 2,
          rand() * 0.84,
          z + ((b - z) * d) / length + rand() * 4 - 2,
          1 + rand() * 2,
          1 + rand(),
          1 + rand() * 2,
          pick([0x575652, 0x6c5d52, 0x383f43, 0x807367]),
          rand() * 5,
        )
      }
    }
  }
  for (const [x, z, angle] of [
    [-94, 57, -0.3],
    [156, 185, -0.88],
    [258, 301, -1.1],
  ]) {
    const g = map.floor(x, z)
    for (const s of [-1, 1])
      for (const k of [-1, 1]) put('pole', x + s * 0.94, g + 1, z + k * 0.94, 0.15, 2.16, 0.15, 0xf4e3bf)
    put('box', x, g + 2, z, 3.25, 0.26, 3.15, 0xe8d5b9, angle)
    put('box', x, g + 2.67, z, 2.64, 1.15, 2.51, 0xf8ead4, angle)
    put('box', x, g + 3.59, z, 2.57, 0.74, 2.44, 0x477381, angle)
    put('box', x, g + 4.04, z, 3.14, 0.23, 3.11, 0xf9f6e8, angle)
    put('pole', x, g + 5, z, 0.063, 2.1, 0.063, 0xeae4cc)
    put('box', x + 0.42, g + 5.71, z, 0.84, 0.46, 0.04, 0xfa6534)
  }
}

export function sails(scene) {
  const boats = []
  for (const [x, z, a, size, hue] of [
    [-59, 205, -1.01, 1.26, 0xf55134],
    [28, 206, -1.24, 1, 0x1779b0],
    [185, 374, 0.22, 1.2, 0xefa62c],
    [-240, 347, -0.4, 0.93, 0x12a89b],
    [-461, 260, -0.6, 1.4, 0xe06522],
    [58, 514, 0.2, 1.35, 0xdb5f31],
  ]) {
    const boat = new T.Group(),
      sail = new Batch()
    for (let i = 0; i < 7; i++) {
      const point = (j, k) => [k * (1 - j / 7) * 5, 1.55 + j * 1.72, k * 0.24 * sin(j * 0.48)]
      for (const s of [-0.78, 1])
        sail.quad(
          point(i, 0),
          point(i, s),
          point(i + 1, s),
          point(i + 1, 0),
          i === 1 || i === 4 || i === 6 ? hue : i === 5 ? 0xffbf3b : 0xfff9e9,
        )
    }
    sail.add(boat)
    for (const s of [-1, 1]) {
      const hull = mesh(boat, new T.SphereGeometry(1, 16, 6), lambert({ color: 0xfff9ed }))
      hull.scale.set(6, 0.75, 0.57)
      hull.position.set(0, 0.36, s * 1.84)
    }
    mesh(boat, new T.BoxGeometry(8, 0.22, 3.7), lambert({ color: 0xc8aa81 })).position.y = 0.91
    mesh(boat, new T.CylinderGeometry(0.07, 0.1, 14, 6), lambert({ color: 0x524e45 })).position.y = 7
    scene.add(boat)
    boat.scale.setScalar(size)
    boat.rotation.y = a
    boat.position.set(x, 0, z)
    boats.push(boat)
  }
  return (t) =>
    boats.forEach((b, i) => {
      b.rotation.x = 0.065 * sin(t + i)
      b.position.y = 0.14 * sin(1.5 * t + i)
    })
}
