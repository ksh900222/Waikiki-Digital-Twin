import { CatmullRomCurve3, Vector3, DoubleSide } from '../three.module.min.js'
import { env } from '../environment.js'
import { Batch, lambert } from '../geometry.js'
import { contains } from '../map.js'
import { span, length } from './shoreline.js'
import { planter, linen, lantern } from './resortGardens.js'
import { folded } from './royalShore.js'
import { waa, gunwale, basalt } from './models.js'
import { seaWall, ballroomWall, deckPalms, bridges, slidePath, spaRings } from './helumoaPlan.js'
const { sin, cos, PI } = Math
const white = 0xfff6e6,
  pink = 0xeea49a,
  red = 0xb83039,
  oak = 0x845039,
  steel = 0xc3c5bd,
  dark = 0x443c33
function bridge(g, l) {
  const h = (x) => 2.2 + 0.46 * cos(((x / l) * PI) / 2)
  for (let i = -32; i < 32; i++) {
    const x = ((i + 0.5) * l) / 32
    g.solid('koa', x, h(x) - 0.075, 0, l / 32 - 0.004, 0.15, 2.21, i % 4 ? oak : 0xa56640)
  }
  for (const s of [-1, 1]) {
    const z = s * 1.045
    for (let i = -6; i <= 6; i++) {
      const x = (i * l) / 6,
        y = h(x)
      g.box(x, y + 0.409, z, 0.093, 1.31, 0.094, dark)
      if (i % 3 === 0) g.solid('glow', x, y + 1.111, z, 0.089, 0.116, 0.089, 0xffc168)
      if (i < 6) {
        const u = x + l / 6
        for (const t of [0.27, 0.62, 1])
          g.beam([x, y + t, z], [u, h(u) + t, z], t === 1 ? 0.085 : 0.036, oak, 'box')
      }
    }
    for (let i = -15; i <= 15; i++) g.block((i * l) / 15, z, 0.238)
  }
}
// Sweep a concave slide bed around the rock garden, using a horizontal
// cross-axis at every station to keep the rim level in turns.
function flume(f, path, r) {
  const origin = path[0],
    curve = new CatmullRomCurve3(path.map((p) => new Vector3(...p).sub(new Vector3(...origin))))
  const pieces = new Batch()
  const stations = curve.getSpacedPoints(60).map((p, i) => {
    const t = curve.getTangentAt(i / 60),
      side = new Vector3(-t.z, 0, t.x).normalize()
    return Array.from({ length: 15 }, (_, k) => {
      const a = ((k - 7) * PI) / 14
      return p
        .clone()
        .addScaledVector(side, r * sin(a))
        .addScaledVector(new Vector3(0, 1, 0), r * (1 - cos(a)))
        .toArray()
    })
  })
  for (let j = 1; j < stations.length; j++) {
    const a = stations[j - 1],
      b = stations[j]
    for (let k = 0; k < 14; k++)
      pieces.quad(a[k], b[k], b[k + 1], a[k + 1], k < 2 || k > 11 ? 0xffedc8 : 0xdbe7df)
  }
  const mesh = pieces.geometry()
  mesh.name = 'Helumoa chute'
  mesh.material = lambert({ vertexColors: true, side: DoubleSide })
  f.solid(mesh, ...origin, 1, 1, 1, 0xffffff, 0, 0, 0, 145)
}
// Closely spaced strands with different fall speeds keep the cascade
// moving without another render target or per-frame geometry updates.
function cascade() {
  const b = new Batch()
  for (let i = 0; i < 43; i++) {
    const x = i * 0.081,
      w = 0.069 + 0.021 * sin(i * 7),
      h = 0.78 + 0.29 * cos(i * 0.147)
    for (let j = 0; j < 6; j++) {
      const p = (t, v) => [x + t, h * (1 - v * v), 0.69 * v + 0.12 * sin(i * 0.52)]
      b.quad(p(0, j / 6), p(w, j / 6), p(w, (j + 1) / 6), p(0, (j + 1) / 6), 0x93ced8)
    }
  }
  const g = b.geometry()
  g.name = 'Helumoa falls'
  g.material = lambert({ side: DoubleSide, vertexColors: true })
  g.material.onBeforeCompile = (s) => {
    s.uniforms.fallTime = env.clock
    s.vertexShader =
      'varying vec3 cascadePos;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncascadePos=position;')
    s.fragmentShader =
      'uniform float fallTime; varying vec3 cascadePos;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    float flicker=sin(cascadePos.y*29.+fallTime*19.+sin(cascadePos.x*63.)*5.);
    outgoingLight*=.78+.23*flicker;
    outgoingLight+=vec3(.15,.22,.23)*(1.-smoothstep(0.,.27,cascadePos.y));
    #include <opaque_fragment>`,
      )
  }
  return g
}
function playground(f) {
  flume(f, slidePath, 0.646)
  flume(
    f,
    [
      [-300.86, 3.72, 5.51],
      [-301.15, 3.33, 7.95],
      [-301.85, 2.809, 9.77],
      [-304.87, 2.328, 11.36],
    ],
    0.67,
  )
  const g = f.sub(-281, 0)
  g.solid('koa', 0, 6.702, 0, 3.24, 0.274, 3.44, oak)
  for (const x of [-1.4, 1.4])
    for (const z of [-1.48, 1.48]) {
      g.box(x, 5.264, z, 0.192, 6.37, 0.192, oak)
      g.block(x, z, 0.31)
    }
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) g.box(0, 7.01 + i * 0.27, s * 1.5, 3.11, 0.089, 0.084, oak)
  for (const s of [-1, 1]) g.box(s * 0.995, 8.784, 0, 2.339, 0.154, 4.244, red, 0, -s * 0.394)
  for (let i = 0; i < 24; i++) g.box(1.62 + 0.266 * i, 6.68 - 0.19 * i, 0, 0.286, 0.189, 1.53, oak)
  for (const z of [-0.76, 0.76]) {
    g.beam([1.6, 7.7, z], [7.87, 3.28, z], 0.095, oak)
    for (let j = 0; j < 7; j++) g.box(1.67 + j, 4.95 - j * 0.35, z, 0.098, 5.61 - j * 0.7, 0.101, oak)
  }
  for (let j = 0; j < 14; j++) g.block(1.6 + j * 0.47, 0, 0.86)
  for (const [x, z, w, h] of [
    [-285, -1, 4.18, 3.78],
    [-289, -1.7, 4.52, 2.76],
    [-292, -2.55, 4.2, 2.17],
    [-293.58, -5.24, 3.22, 1.61],
    [-298.78, 8.39, 2.77, 1.37],
    [-300.86, 5.81, 2.48, 1.43],
    [-304.09, 8.64, 2.89, 1.21],
    [-294.58, 9.48, 3.02, 1.02],
  ]) {
    f.solid(basalt, x, 2.13 + h * 0.45, z, w, h, w * 0.81, 0x796f64, 0.08, 0.075, x)
    if (z < 0) f.block(x, z, w * 0.43)
  }
  f.solid(cascade(), -298.66, 2.175, 9.17, 1, 1, 1, 0xffffff, 0, 0, 0, 101)
  for (let j = 0; j < 13; j++) {
    const x = -299.23 + 0.368 * j
    f.solid(basalt, x, 2.59 + 0.12 * sin(j), 8.82, 1.12, 1.01 + 0.18 * cos(j), 1.01, 0x675d50, 0.15, 0.08, j)
    f.solid('ball', x, 2.173, 9.87 + 0.14 * sin(j), 0.66, 0.154, 0.45, 0xc4edf3)
  }
  for (let j = 0; j < 18; j++) {
    const x = -296.74 + j * 0.91,
      z = -6.47 + (6.56 * j) / 17
    const h = 0.81 + 0.71 * (1 + cos(j * 1.72))
    f.solid(basalt, x, 2.18 + h * 0.411, z + 1.83, 2.03, h, 1.79, 0x796e63, 0.12, 0.13, j)
    if (j % 3 === 1) f.plant(x, 2.26, z + 2.53, 1.44, j, true)
  }
  planter(
    f,
    [
      [-316.45, 1.74],
      [-311.4, 2.45],
      [-308.97, 3.44],
      [-308, 5.6],
    ],
    true,
  )
  planter(
    f,
    [
      [-285, 9.48],
      [-282.34, 10.43],
      [-278.48, 13.24],
    ],
    true,
  )
}
function edge(f, path, ocean) {
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      g = span(f, a, b),
      w = length(a, b)
    g.solid('shell', 0, ocean ? 1 : 1.32, 0, w + 0.12, ocean ? 2.38 : 2.61, 0.42, ocean ? 0x696051 : pink)
    g.box(0, ocean ? 2.17 : 2.623, 0, w + 0.16, 0.119, 0.51, ocean ? 0xe3dacf : 0xffbfb0)
    for (let x = -w / 2; x < w / 2; x += 0.415) g.block(x, 0, 0.268)
    if (ocean) {
      for (const h of [2.57, 3.22]) g.box(0, h, 0, w + 0.09, 0.063, 0.067, steel)
      const n = Math.ceil(w / 1.88)
      for (let j = 0; j <= n; j++) g.pole(w * (j / n - 0.5), 2.72, 0, 0.068, 1.046, steel)
      for (let j = 0; j < w; j += 0.86)
        g.solid('orb', j - w / 2, 0.24, 0.67, 1.41, 1.06 + 0.35 * sin(j), 1.77, 0x594f49, 0.13, 0.17, j, 153)
    }
  }
}
function ballroom(f, canopy, lounger) {
  const g = f.sub(-244.35, 33.55, 0.145)
  g.box(0, 5.84, 1.47, 29.81, 0.557, 3.86, pink)
  g.box(0, 6.27, 1.76, 29.86, 0.351, 3.56, 0xe8ac89)
  g.box(0, 6.52, 1.796, 30.02, 0.144, 3.75, white)
  for (let j = -6; j <= 6; j++) {
    const x = j * 2.407
    g.box(x, 3.917, 0.58, 2.384, 3.37, 0.142, 0x394954)
    g.box(x, 3.903, 0.677, 0.051, 3.27, 0.077, dark)
    g.box(x, 3.88, 2.91, 0.124, 3.43, 0.124, white)
    g.block(x, 2.91, 0.194)
  }
  for (const h of [2.44, 3.17]) g.box(0, h, 3.19, 29.26, 0.051, 0.065, dark)
  for (let i = -45; i <= 45; i++) g.box(i * 0.323, 2.791, 3.19, 0.024, 0.762, 0.026, dark, 0, 0, 0, 66)
  const hull = f.sub(-244, 39.162, 0.106)
  hull.solid(waa, 0, 2.556, 0, 1, 1, 1, 0x6c4269, PI, 0, 0, 123)
  for (const turn of [0, PI]) hull.solid(gunwale, 0, 2.556, 0, 1, 1, 1, 0xffd244, PI, 0, turn, 123)
  for (let i = -9; i <= 9; i++) hull.block(i * 0.504, 0, 0.389)
  for (let i = 0; i < 13; i++) {
    const x = -274.69 + i * 3.46,
      z = 43.6 - (x + 275) * 0.091,
      t = f.sub(x, z, 0.092)
    if (i === 7 || i === 11) canopy(t, 2, 0xe75777, 0.88, dark)
    else {
      t.pole(0, 3.32, 0, 0.048, 2.64, oak)
      t.solid(folded, 0, 3.02, 0, 1, 1, 1, i < 6 ? 0xe03842 : 0xffffff, 0, 0, i, 101)
      t.block(0, 0, 0.217)
    }
    for (const s of [-1, 1]) lounger(t.sub(s * 0.729, 0.46), 2, i < 6 ? 0xb73641 : 0xd4c8ad, dark)
  }
}
function cabana(g, lounger) {
  g.box(0, 2.224, 0, 3.76, 0.079, 3.354, white)
  g.box(0, 4.83, 0, 3.853, 0.135, 3.492, white)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      g.box(s * 1.73, 3.538, t * 1.53, 0.109, 2.601, 0.112, white)
      g.solid(linen, s * 1.73, 2.24, t * 1.594, 1.15, 1.07, 1, 0xd13f4b, 0, 0, 0, 97)
      g.block(s * 1.73, t * 1.53, 0.22)
    }
    lounger(g.sub(s * 0.63, 0.06), 2.256, red)
  }
  g.box(0, 4.66, 1.667, 3.79, 0.224, 0.084, 0xe8dbcc)
  g.lamp(0, 4.31, 0, 4)
}
export function helumoa(work, map, canopy, lounger) {
  const f = work.frame(0, 0, 0),
    ring = map.pools.find((p) => contains(p, -300, 14))
  if (!ring) return
  edge(f, seaWall, true)
  edge(f, ballroomWall, false)
  f.box(-281.46, 1.03, 40.85, 2.81, 2.23, 0.55, 0xe5c9aa)
  for (const [x, z, a] of [
    [-303.56, 17.46, 0.11],
    [-316.71, 16.23, -0.73],
    [-282.28, 15.33, 2.24],
  ]) {
    const g = f.sub(x, z, a)
    for (const t of [-0.36, 0.36]) {
      const points = [
        [t, 2.2, 0.46],
        [t, 2.74, 0.39],
        [t, 2.83, 0.26],
        [t, 2.83, -0.26],
        [t, 2.75, -0.41],
        [t, 2.16, -0.6],
      ]
      for (let i = 1; i < points.length; i++) g.beam(points[i - 1], points[i], 0.051, steel)
    }
  }
  ballroom(f, canopy, lounger)
  for (const [x, z, a, l] of bridges) bridge(f.sub(x, z, a), l)
  for (const path of [ring.slice(0, -1), ...spaRings]) {
    for (let j = 0; j < path.length; j++) {
      const a = path[j],
        b = path[(j + 1) % path.length],
        g = span(f, a, b)
      g.box(0, 2.208, 0, length(a, b) + 0.069, 0.053, 0.249, 0xf7e8ce, 0, 0, 0, 123)
    }
  }
  playground(f)
  for (const [x, z, h] of deckPalms) {
    map.streetTrees.push([x, z, true, h])
    f.block(x, z, 0.29)
  }
  for (const bed of [
    [
      [-324, 21.86],
      [-317, 24.34],
      [-310.6, 26.48],
    ],
    [
      [-308.6, 27.55],
      [-300.48, 30.22],
      [-294, 32.46],
    ],
    [
      [-291.72, 33.23],
      [-284, 35.66],
      [-280.48, 36.2],
    ],
    [
      [-276.7, 38.87],
      [-266.91, 38.49],
      [-262.67, 37.69],
    ],
    [
      [-271.3, 9],
      [-269.41, 20.85],
    ],
  ])
    planter(f, bed)
  for (const [x, z, a] of [
    [-313, 22.84, -0.34],
    [-304.4, 27.1, -0.33],
    [-298.32, 28.53, -0.33],
    [-290.64, 30.3, -0.32],
    [-277.04, 24.84, -1.12],
  ])
    cabana(f.sub(x, z, a), lounger)
  for (const [x, z, a, n, d] of [
    [-321.11, 8, -1.58, 6, 1.43],
    [-321.84, 18.3, -0.36, 5, 1.29],
    [-318.26, -5.14, -1.36, 6, 1.34],
    [-311.49, -11.34, 0.073, 5, 1.21],
    [-291.48, 27.42, -0.01, 6, 1.22],
    [-288.36, 8.63, -0.37, 4, 1.33],
  ]) {
    const row = f.sub(x, z, a)
    for (let i = 0; i < n; i++) lounger(row.sub(i * d, 0), 2.2, i % 4 === 0 ? red : 0xe4d2ae)
  }
  for (let i = 0; i < 11; i++) {
    const a = -0.95 + i * 0.25
    lounger(f.sub(-287.05 + 7.56 * cos(a), 19.15 + 7.92 * sin(a), a - PI / 2), 2.2, 0xe6dac2)
  }
  for (const [x, z] of [
    [-322, 22.7],
    [-310, 27.23],
    [-300, 30.52],
    [-289.98, 33.82],
    [-280.57, 35.96],
    [-266.95, 38.32],
    [-273, 18],
  ])
    lantern(f, x, z)
}
