import { sidewalk } from './sidewalk.js'
import { surfacing } from './finishes.js'
import { lane } from './inland.js'
import { traffic } from './traffic.js'
import * as T from './three.module.min.js'
import { Batch, instances, paint, rand, pick, PI, cos, sin } from './geometry.js'
import { avenue, angle, local, center } from './avenue.js'
import { workshop } from './storefronts.js'
import { landmarks } from './landmarks.js'

function pavers(assets) {
  return paint(768, 768, (c) => {
    c.fillStyle = '#847969'
    c.fillRect(0, 0, 768, 768)
    const size = 192
    for (let y = 0; y < 768; y += size)
      for (let x = (-((y / size) % 2) * size) / 2; x < 768; x += size) {
        c.fillStyle = pick(['#c4bdb0', '#c2bcae', '#d5cfc1'])
        c.fillRect(x + 1, y + 1, size - 2, size - 2)
        c.fillStyle = '#ffffff50'
        c.fillRect(x + 1, y + 1, size - 2, 1)
      }
    c.globalCompositeOperation = 'overlay'
    c.globalAlpha = 0.64
    c.drawImage(assets.concrete.image, 0, 0, 768, 768)
  })
}
function pave(scene, map, assets) {
  const paths = [new Batch(), new Batch()],
    curb = new Batch()
  for (const [red, outer, holes] of map.streets.pavement)
    paths[red].flat(outer, 2.234, 0xffffff, holes, red ? 3.6 : 5.6)
  for (const [[x, z], [u, v]] of map.streets.curb) {
    curb.quad([x, 2.078, z], [u, 2.078, v], [u, 2.236, v], [x, 2.236, z], 0xccc6b8)
    const l = Math.hypot(u - x, v - z)
    if (l < 0.02) continue
    const dx = ((z - v) * 0.117) / l,
      dz = ((u - x) * 0.117) / l
    curb.quad(
      [x + dx, 2.24, z + dz],
      [u + dx, 2.24, v + dz],
      [u - dx, 2.24, v - dz],
      [x - dx, 2.24, z - dz],
      0xccccbd,
    )
  }
  paths[0].flat(
    [avenue(-19.55, -12), avenue(-9.48, -12), avenue(-9.48, -35), avenue(-19.55, -35)],
    2.243,
    0xdcc6b5,
    [],
    3.2,
  )
  paths[0].flat(
    Array.from({ length: 32 }, (_, i) =>
      avenue(-17 + 16.5 * cos((PI * i) / 16), -46 + 22 * sin((PI * i) / 16)),
    ),
    2.247,
    0xeadac4,
    [],
    3.2,
  )
  paths[0].flat(
    [lane(14, 1.98), lane(220, 1.98), lane(220, 6), lane(144, 6), lane(144, 10.95), lane(14, 10.95)],
    2.201,
    0xe0d2c1,
    [],
    4.8,
  )
  map.lighting.attach(curb.add(scene, {}, false))
  paths.forEach((path, i) => {
    // Align brick courses to Kalākaua, with continuous UVs across block corners.
    if (i)
      for (let k = 0; k < path.uv.length; k += 2) {
        const [u, v] = local(path.uv[k], path.uv[k + 1])
        path.uv[k] = u
        path.uv[k + 1] = v
      }
    if (i) {
      for (let j = 0; j < path.uv.length; j++) path.uv[j] *= 1.19
      map.lighting.attach(surfacing(path, scene, assets))
    } else map.lighting.attach(path.add(scene, { map: pavers(assets) }, false))
  })
}
const green = 0x295044,
  iron = 0x232d2b
function streetlight(f) {
  f.pole(0, 5.94, 0, 0.154, 7.7, green)
  for (const [y, d, h] of [
    [2.36, 0.59, 0.27],
    [2.58, 0.47, 0.17],
    [3.14, 0.39, 1],
    [3.67, 0.36, 0.14],
    [3.86, 0.27, 0.23],
    [9.57, 0.25, 0.16],
    [9.82, 0.23, 0.22],
  ])
    f.pole(0, y, 0, d, h, green)
  for (let i = 0; i < 8; i++) {
    const p = (t) => [0, 9.27 + 1.25 * t - 0.96 * t * t, 1.86 * t]
    f.beam(p(i / 8), p((i + 1) / 8), 0.074, green)
  }
  f.pole(0, 9.4, 1.86, 0.15, 0.32, green)
  f.pole(0, 9.22, 1.86, 0.56, 0.14, iron)
  f.pole(0, 9.14, 1.86, 0.41, 0.047, 0xffedc2)
  f.lamp(0, 9.07, 1.86, 17)
  f.shade(0, 0, 1.22, 0.76)
  f.block(0, 0, 0.4)
}
function lightHead(f, y) {
  f.box(0, y, 0, 0.49, 1.36, 0.34, iron)
  for (const i of [-1, 0, 1]) {
    f.solid(
      'pole',
      0,
      y + i * 0.42,
      0.201,
      0.32,
      0.1,
      0.32,
      i === -1 ? 0x48ffb7 : i === 1 ? 0x571c19 : 0x633f19,
      PI / 2,
    )
    f.box(0, y + i * 0.42 + 0.178, 0.3, 0.4, 0.05, 0.32, iron)
  }
}
function crossing(f, w, signal, street, major = false) {
  for (let z = -w / 2 + 0.52; z < w / 2 - 0.15; z += 1.08) f.box(0, 2.153, z, 3.66, 0.021, 0.59, 0xf2f0e6)
  if (!signal) return
  f.box(-3.22, 2.154, 0, 0.38, 0.02, w - 0.6, 0xffffff)
  for (const side of [-1, 1]) {
    const g = f.sub(2.62 * side, (w / 2 + 0.56) * side, side > 0 ? -PI / 2 : PI / 2)
    g.pole(0, 4.83, 0, 0.176, 5.34, green)
    g.pole(0, 2.57, 0, 0.38, 0.77, green)
    g.pole(0, 3.16, 0, 0.24, 0.53, green)
    g.block(0, 0, 0.37)
    g.box(0, 3.41, 0.16, 0.15, 0.24, 0.13, 0xffbd30)
    if (side > 0 || !major) lightHead(g, 6.68)
    if (major && side > 0) {
      g.beam([0, 7.36, 0], [8.9, 7.91, 0], 0.137, green)
      g.beam([0, 6.61, 0], [2.2, 7.48, 0], 0.094, green)
      for (const x of [3.2, 8.56]) lightHead(g.sub(x, 0), 7.06 + x * 0.059)
    }
    const h = f.sub(2.62 * side, (w / 2 + 0.56) * side, side > 0 ? PI : 0)
    h.box(0, 4.73, 0.18, 0.51, 0.61, 0.33, iron)
    h.box(0, 4.73, 0.39, 0.55, 0.66, 0.1, iron)
    h.box(0, 4.71, 0.451, 0.183, 0.186, 0.025, 0xf86431)
    for (let j = -1; j < 3; j++) h.box(j * 0.048 - 0.024, 4.84, 0.452, 0.033, 0.14, 0.025, 0xff8041)
    h.box(0, 5.56, 0, 2.24, 0.41, 0.2, green)
    h.sign(
      0,
      5.56,
      0.107,
      2.19,
      0.39,
      street.replace(' Avenue', ' Ave').replace(' Street', ' St').replace(' Boulevard', ' Blvd'),
      '#235949',
      '#ffffff',
      'bold SIZE Arial',
    )
    h.box(0, 3.8, 0.12, 0.32, 0.47, 0.07, 0xf0e8cd)
    h.box(0, 3.8, 0.17, 0.24, 0.04, 0.04, iron)
  }
}
function furniture(f, i) {
  f.shade(0, 0, 2, 0.6)
  if (i % 4 === 0) {
    f.pole(0, 2.77, 0, 0.73, 1.11, green)
    for (const y of [2.36, 3.25, 3.34]) f.pole(0, y, 0, 0.83, 0.065, iron)
    f.pole(0, 3.38, 0, 0.59, 0.04, 0x151e1b)
    for (let k = 0; k < 14; k++) f.pole(0.354 * sin(k * 0.45), 2.81, 0.354 * cos(k * 0.45), 0.041, 0.85, iron)
    f.block(0, 0, 0.54)
  } else if (i % 4 === 1) {
    for (const s of [-1, 1]) {
      f.box(s * 0.77, 2.45, 0, 0.092, 0.52, 0.52, green)
      f.box(s * 0.77, 3, -0.21, 0.092, 0.59, 0.081, green, -0.16)
      f.block(s * 0.68, 0, 0.48)
    }
    for (let j = -2; j <= 2; j++) f.box(0, 2.72, j * 0.12, 2.04, 0.078, 0.103, 0x976543)
    for (let j = 0; j < 4; j++) f.box(0, 2.89 + j * 0.13, -0.21 - j * 0.021, 2.04, 0.105, 0.067, 0x8a583b)
    f.block(0, 0, 0.47)
  } else if (i % 4 === 2) {
    f.pole(0, 2.64, 0, 0.28, 0.84, 0xdb922b)
    for (const h of [2.33, 2.94, 3.1]) f.pole(0, h, 0, 0.366, 0.076, 0xf7c344)
    f.solid('ball', 0, 3.11, 0, 0.339, 0.22, 0.339, 0xf7b53d)
    f.beam([-0.242, 2.76, 0], [0.242, 2.76, 0], 0.158, 0xe8a52b)
    f.block(0, 0, 0.38)
  } else {
    f.box(0, 2.81, 0, 1.21, 1.18, 0.56, 0x568b78)
    f.box(0, 3.42, 0, 1.29, 0.09, 0.64, green)
    for (let j = 0; j < 4; j++)
      for (const d of [-1, 1])
        f.beam([0, 2.78 + j * 0.081, 0.292], [d * 0.59, 3.11 + j * 0.081, 0.292], 0.032, green, 'box')
    f.block(0, 0, 0.68)
  }
}
function bikes(f) {
  const rim = new T.TorusGeometry(0.305, 0.033, 5, 20)
  for (let j = 0; j < 12; j++) {
    const g = f.sub(j * 1.09, 0, PI / 2 + 0.28)
    g.box(0.49, 2.65, 0, 0.19, 0.89, 0.22, 0x496468)
    g.box(0.49, 3.12, 0, 0.21, 0.11, 0.24, 0x9bb4b1)
    g.block(0, 0, 0.75)
    g.shade(0, 0, 1.43, 0.76)
    if (j === 2 || j === 7) continue
    for (const x of [-0.53, 0.53]) {
      g.solid(rim, x, 2.57, 0, 1, 1, 1, 0x232525)
      for (let k = 0; k < 5; k++) {
        const p = (t) => [x + 0.3 * sin(t), 2.57 + 0.3 * cos(t), 0]
        g.beam(p(k * 0.63), p(k * 0.63 + PI), 0.009, 0x9ea09d)
      }
    }
    for (const [a, b] of [
      [
        [-0.53, 2.57, 0],
        [0, 2.55, 0],
      ],
      [
        [0, 2.55, 0],
        [-0.14, 3.09, 0],
      ],
      [
        [-0.53, 2.57, 0],
        [-0.14, 3.03, 0],
      ],
      [
        [0, 2.55, 0],
        [0.4, 2.97, 0],
      ],
      [
        [0.53, 2.57, 0],
        [0.31, 3.28, 0],
      ],
    ])
      g.beam(a, b, 0.059, 0x10b2c3)
    g.box(-0.15, 3.12, 0, 0.24, 0.072, 0.16, iron)
    g.box(0.31, 3.29, 0, 0.056, 0.054, 0.57, iron)
    g.box(0.48, 3.12, 0, 0.26, 0.21, 0.41, 0x285463)
  }
}
function markings(work, map) {
  const { strip, frame } = work
  const zones = [
    [-221, 'Seaside Ave'],
    [-132, 'Dukes Ln'],
    [-22, 'Kalākaua Ave'],
    [124, 'Kaʻiulani Ave'],
    [297, 'Uluniu Ave'],
  ]
  for (const [u, name] of zones) {
    const g = strip(u, center(u)).sub(0, 0, u > 190 ? -0.095 : 0)
    crossing(g, 14, true, name, true)
    for (const z of [-3.5, 0, 3.5]) {
      g.box(-9, 2.152, z, 3.11, 0.02, 0.145, 0xfaf4de)
      for (const side of [-1, 1])
        g.box(-7.89, 2.154, z + side * 0.25, 1, 0.025, 0.146, 0xfff9e4, 0, 0, side * 0.56)
    }
  }
  for (const [x, z, a, w, signal, name] of map.streets.junctions) crossing(frame(x, z, a), w, signal, name)
  for (let u = -347; u < 334; u += 7.15) {
    if (zones.some(([pos]) => Math.abs(pos - u) < 5)) continue
    const g = strip(u, center(u)).sub(0, 0, u > 198 ? -0.095 : u > 133 ? -0.052 : 0)
    for (const v of [-3.44, 0, 3.44]) {
      g.box(0, 2.144, v, 2.74, 0.018, 0.121, 0xeee9d7)
      g.box(2.31, 2.161, v, 0.12, 0.041, 0.088, 0xfcf7ed)
    }
  }
}
export function streets(scene, map, data, assets, profile) {
  map.streetTrees = []
  map.streetPeople = []
  const kit = instances(scene, profile, true)
  const work = workshop(scene, map, kit, assets, profile)
  pave(scene, map, assets)
  landmarks(work, map)
  markings(work, map)
  sidewalk(work)
  const { frame, strip } = work
  for (const [x, z] of data.lamps) {
    const [u, v] = local(x, z)
    if (u > 77 && u < 96 && v > 0) continue
    streetlight(frame(x, z, angle + (v > center(u) ? PI : 0)))
  }
  for (const u of [-192, -160, -113, -81, -51, -34.7, 5.75, 108, 151, 185, 214, 259])
    streetlight(strip(u, center(u) - 7.79))
  bikes(strip(57, -7.84))
  for (const [x, z] of data.stops) {
    const [u, v] = local(x, z)
    const g = Math.abs(v - center(u)) < 14 ? strip(u, center(u) + 8.13, true) : frame(x, z, angle)
    g.sub(0, 0, PI).sign(0, 4.73, 0.05, 0.597, 0.235, 'TheBus', '#e7ac18', '#211e1e', 'bold SIZE Arial')
    g.pole(0, 3.69, 0, 0.068, 3.06, green)
    g.box(0, 4.71, 0, 0.61, 0.86, 0.084, 0xf7f2de)
    g.sign(0, 4.88, 0.05, 0.6, 0.26, 'TheBus', '#e7ac18', '#211e1e', 'bold SIZE Arial')
    g.sign(0, 4.59, 0.05, 0.58, 0.18, 'WAIKĪKĪ', '#304b38')
    g.box(0, 3.52, 0, 0.36, 0.56, 0.1, 0xf1e4d1)
    g.block(0, 0, 0.32)
  }
  for (let i = 0; i < 35; i++) {
    const u = -239 + i * 15.48,
      v = center(u)
    const side = i % 2 ? 1 : -1
    if (
      Math.abs(u - 86) < 11 ||
      Math.abs(u - 224) < 9 ||
      (u > 48 && u < 73) ||
      Math.abs(u + 13) < 12 ||
      Math.abs(u - 130) < 6
    )
      continue
    furniture(strip(u, v + side * 8.14, side < 0), i)
  }
  for (const [u, v, i] of [
    [-30, -7.84, 3],
    [-28.4, -7.84, 3],
    [-11.35, 8.5, 0],
    [40, -7.82, 1],
    [109, -8.1, 0],
    [166, 10.72, 1],
    [226, 15.0, 1],
  ])
    furniture(strip(u, v, v < 0), i)
  for (const [x, z] of data.lamps.filter((_, j) => j % 2 === 0)) map.lighting.shade(x, z, 2.2, 0.51)
  for (const [w, points, name] of map.roads) {
    if (
      ![
        'Ala Wai Boulevard',
        'Kūhiō Avenue',
        'Kaʻiulani Avenue',
        'Seaside Avenue',
        'Royal Hawaiian Avenue',
      ].includes(name)
    )
      continue
    for (let j = 1; j < points.length; j++) {
      const [x, z] = points[j - 1],
        [a, b] = points[j]
      const l = Math.hypot(a - x, b - z)
      const edge = frame(x, z, -Math.atan2(b - z, a - x))
      for (let t = 11; t < l - 2; t += 34) {
        const side = Math.floor(t / 34) % 2 ? -1 : 1
        const f = edge.sub(t, side * (w / 2 + 0.67), side > 0 ? PI : 0)
        const [u, v] = f.at(0, 0)
        if (map.blocked(u, v)) continue
        streetlight(f)
        if (l > 26 && t + 5 < l && !map.blocked(...f.at(4, 0)))
          furniture(f.sub(4, 0), Math.abs(Math.round(x + t)))
      }
    }
  }
  const move = traffic(scene, profile, assets.cars, assets.fleet)
  landscaping(map, work)
  const updateGlass = work.finish()
  kit.flush()
  return (camera, t, renderer) => {
    kit.update(camera)
    move(camera, t)
    updateGlass(renderer, camera, t)
  }
}
// Clustered palm beds keep a continuous clear path between storefronts and curbs.
function landscaping(map, { strip }) {
  for (const side of [-1, 1]) {
    for (let u = -263; u < 302; u += 10 + rand() * 6) {
      if (
        [-221, -132, -22, 124, 297].some((k) => Math.abs(u - k) < 4.5) ||
        (side === -1 && ((u > -28 && u < 5) || (u > 51 && u < 75) || (u > 126 && u < 144))) ||
        (side === 1 && u > 72 && u < 101)
      )
        continue
      const f = strip(u, center(u) + side * 7.99)
      if (map.blocked(...f.at(0, 0)) || (side < 0 && Math.abs(u - 86) < 4) || Math.abs(u - 224) < 7) continue
      const palm = rand() < 0.87 || (u > 186 && u < 267)
      map.streetTrees.push([...f.at(0, 0), palm, palm ? 10 + rand() * 6 : 9])
      f.block(0, 0, 0.41)
      bed(f, 2.8)
    }
  }
  for (const [u, v] of [
    [-32, -7.8],
    [-26, -7.88],
    [-4, -7.97],
    [76, 12],
    [97, 11.81],
    [103, 11.6],
    [24, -8],
    [39, 8.48],
  ]) {
    const f = strip(u, v)
    map.streetTrees.push([...f.at(0, 0), true, 12 + rand() * 4])
    f.block(0, 0, 0.48)
    bed(f, 3.25)
  }
  for (const [u, v] of [
    [-39.3, -11.61],
    [-30.6, 13.52],
    [-9.93, 14.47],
    [8.45, -13.88],
    [24.7, -13.42],
    [-49, -11.68],
    [-20, -7.92],
    [-9, -12.5],
    [-4, -11.74],
    [15, -15],
    [51, -12],
    [65, -10.8],
    [76, 12.6],
    [111, 13],
    [119, -9.4],
    [160, 18],
    [221, 21.6],
    [252, 24.5],
    [-53, 11.85],
    [-81, -11.8],
    [-116, 12.4],
    [-168, -8.7],
    [-180, 14.7],
    [-18, -34],
    [-7, -39],
    [-28, -45],
    [93, -15],
  ]) {
    const [x, z] = avenue(u, v)
    map.streetPeople.push([x, z, angle + rand() * 2])
    if (rand() < 0.72) map.streetPeople.push([...avenue(u + 0.81, v + 0.45), angle - 1.3])
  }
  for (const [x, z, a, w, name, tile] of map.streets.fronts) {
    if (tile < 0 || !name || rand() < 0.6) continue
    if (Math.abs(a + 0.7367) < 0.001 && Math.hypot(x - 99.65, z + 275.2) < 9) continue
    const p = [x + 1.68 * sin(a), z + 1.68 * cos(a)]
    if (!map.blocked(...p)) map.streetPeople.push([...p, a + PI])
  }
}
function bed(f, w) {
  f.box(0, 2.249, 0, w, 0.02, 1.15, 0x5a6734)
  f.shade(0, 0, 2.54, 0.64)
  for (let j = -2; j <= 2; j++) {
    const x = j * w * 0.172,
      seed = f.at(x, 0)[0]
    const size = 0.39 + 0.16 * (1 + sin(seed * 3.04))
    f.plant(x, 2.24, 0.13 * cos(seed), size, seed, j % 2 !== 0)
    f.plant(x, 2.24, -0.28, 0.25, seed + 4)
    f.solid('orb', x, 2.31, 0, 0.65, 0.19, 0.58, 0x385622)
  }
}
