import { sheratonLobby } from './sheratonLobby.js'
import { Batch, lambert } from '../geometry.js'
import { DoubleSide } from '../three.module.min.js'
import { env } from '../environment.js'
import { gallery, lilyPond, podium, poolEntry } from './sheratonPlan.js'
import { span, length } from './shoreline.js'
import { basalt } from './models.js'
import { hedge, ti } from './resortGardens.js'

const cream = 0xfff1d8,
  koa = 0x693421,
  bronze = 0x382820
function beds(f, x, z, n, scale = 1) {
  for (let i = 0; i < n; i++) {
    const a = i * 2.4,
      r = 0.53 * Math.sqrt(i) * scale
    f.solid(
      i % 5 === 1 ? ti : hedge,
      x + r * Math.sin(a),
      2.235,
      z + r * Math.cos(a),
      1.34 * scale,
      (1.35 - 0.052 * i) * scale,
      1.32 * scale,
      0xeeeecc,
      0,
      0,
      a,
      99,
    )
  }
  f.shade(x, z, 1.88 * scale, 0.63)
}
function pond(f) {
  for (let i = 0; i < lilyPond.length; i++) {
    const a = lilyPond[i],
      b = lilyPond[(i + 1) % lilyPond.length],
      g = span(f, a, b),
      w = length(a, b)
    g.box(0, 2.24, 0, w + 0.09, 0.27, 0.19, 0x695549)
    if (i < 6) {
      g.box(0, 2.385, 0, w + 0.05, 0.062, 0.24, 0xb9a890)
      continue
    }
    for (let j = 0; j < w / 0.45; j++) {
      const k = j + 7 * i,
        x = (j + 0.5) * 0.45 - w / 2
      g.solid(
        basalt,
        x,
        2.31,
        0.09 * Math.sin(k),
        0.73,
        0.46 + 0.15 * Math.cos(k),
        0.66,
        0x514b41,
        0.14,
        0.21,
        k,
        104,
      )
    }
  }
  for (const [x, z] of [
    [-304, -38.8],
    [-300, -42.7],
    [-295, -48],
    [-293.6, -51.7],
    [-298.9, -41.8],
  ]) {
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4,
        r = 0.21 * Math.sqrt(j),
        s = 0.24 + 0.07 * Math.cos(j)
      f.solid(
        'pole',
        x + r * Math.sin(a),
        2.215 + 0.003 * (j % 3),
        z + r * Math.cos(a),
        s,
        0.025,
        s,
        j % 2 ? 0x628342 : 0x476437,
        0,
        0,
        a,
        56,
      )
      if (j < 2)
        for (let k = 0; k < 6; k++)
          f.solid(
            'ball',
            x + r * Math.sin(a),
            2.27,
            z + r * Math.cos(a),
            0.047,
            0.15,
            0.052,
            0xffe2dd,
            0.62,
            0,
            k,
            42,
          )
    }
  }
  for (const p of [
    [-305, -36.4],
    [-301, -37.9],
    [-297, -40],
    [-294, -43],
    [-291.5, -47],
    [-291, -51.5],
  ])
    beds(f, ...p, 6, 0.56)
}
function arcade(g, w, depth, raised, label) {
  const y = raised ? 2.68 : 2.26,
    top = raised ? 6.03 : 5.38
  g.box(0, top, 0.5 * depth - 0.48, w + 0.28, 0.39, depth + 1.22, cream)
  g.solid('koa', 0, top - 0.218, 0.5 * depth, w + 0.16, 0.069, depth, 0xb87543)
  g.box(0, top - 0.18, depth + 0.125, w + 0.29, 0.105, 0.097, koa)
  const bays = Math.max(1, Math.round(w / 5))
  for (let j = 0; !raised && j < bays; j++) {
    const x = ((j + 0.5) / bays - 0.5) * w,
      bw = w / bays
    // Recessed glazing and a shallow illuminated display behind each pane.
    const h = top - y - 0.48
    g.box(x, y + h / 2, 0.31, bw, h, 0.085, 0x213332)
    g.pane(x, y + h / 2, 0.79, bw - 0.14, h)
    g.solid('koa', x, y + 0.35, 0.53, bw - 0.24, 0.7, 0.43, koa)
    g.box(x, y + 0.71, 0.54, bw - 0.21, 0.047, 0.46, cream)
    for (const s of [-1, 1]) {
      const u = x + s * bw * 0.25
      g.box(u, y + h * 0.63, 0.42, bw * 0.34, h * 0.56, 0.072, 0x281f1a)
      g.box(u, y + h * 0.63, 0.47, bw * 0.31, h * 0.54, 0.04, 0x314448)
      g.pole(u, top - 0.72, 0.59, 0.024, 0.56, bronze)
      g.solid('glow', u, top - 1, 0.59, 0.218, 0.32, 0.22, 0xffcb76)
      g.box(u, top - 1.17, 0.59, 0.23, 0.032, 0.23, koa)
      for (let k = 0; k < 3; k++) g.box(u, y + 0.83 + 0.31 * k, 0.53, bw * 0.31, 0.032, 0.17, 0x95724d)
    }
    for (const s of [-1, 1]) {
      g.solid('glow', x + s * bw * 0.24, top - 0.26, depth * 0.72, 0.153, 0.025, 0.155, 0xffe2a8)
      g.box(x + s * bw * 0.31, (top + y - 0.43) / 2, 0.79, 0.052, top - y - 0.43, 0.067, bronze)
    }
    g.lamp(x, top - 0.46, depth * 0.61, 4.4)
    g.box(x, top - 0.45, 0.735, bw, 0.38, 0.22, koa)
  }
  for (let j = 0; j <= bays; j++) {
    const x = (j / bays - 0.5) * w
    if (raised ? j > 0 && j < bays : j === bays) continue
    if (!raised) g.box(x, (top + y) / 2, 0.71, 0.19, top - y, 0.28, bronze)
    g.pole(x, (top + 2.25) / 2, depth - 0.54, 0.472, top - 2.25, cream)
    g.pole(x, 2.514, depth - 0.54, 0.53, 0.52, 0xad8662)
    g.block(x, depth - 0.54, 0.31)
  }
  if (label)
    g.sign(
      0,
      top - 0.498,
      0.876,
      Math.min(w - 0.4, 3.79),
      0.442,
      label,
      label === 'baskin robbins' ? '#bb2462' : '#543528',
      '#fff4d4',
    )
}
function poolEntrance(f) {
  const g = f.sub(...poolEntry)
  arcade(g, 10.84, 5.67, true, 'SHERATON WAIKIKI')
  for (const x of [-3, 0, 3]) {
    g.lamp(x, 5.45, 3, 5)
    for (const z of [1.7, 4.4]) g.solid('glow', x, 5.76, z, .16, .03, .16, 0xffe2a8)
  }
  g.box(0, 2.44, 2.59, 10.9, 0.48, 5.84, 0xd3b595)
  for (let i = 0; i < 3; i++) {
    const z = 5.72 + i * 0.38,
      y = 2.61 - i * 0.14
    g.box(0, y - 0.22, z, 5.28, 0.44, 0.405, 0xcfb9a3)
    g.solid('glow', 0, y - 0.036, z + 0.204, 5.17, 0.012, 0.009, 0xe7b078)
    g.box(0, y, z, 5.32, 0.033, 0.426, cream)
  }
  for (const s of [-1, 1]) {
    const x = s * 2.48
    for (const z of [4.95, 6.62]) g.pole(x, z < 6 ? 3.1 : 2.76, z, 0.052, 0.96, bronze)
    g.beam([x, 3.58, 4.95], [x, 3.24, 6.62], 0.06, koa)
    g.box(s * 4.05, 2.51, 5.92, 2.72, 0.59, 1.36, 0xceaf89)
    beds(g, s * 4.05, 5.88, 8, 0.77)
  }
  // Low stone fire table with a dark insert and a red ti backdrop.
  const h = g.sub(3.63, 7.94, 0.31)
  h.box(0, 2.554, 0, 2.13, 0.63, 1.73, 0xc39978)
  h.box(0, 2.89, 0, 2.28, 0.115, 1.88, 0xf3cf9f)
  h.pole(0, 2.954, 0, 1.36, 0.045, 0x382221)
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4,
      r = 0.11 * Math.sqrt(i)
    h.solid(basalt, r * Math.sin(a), 3, r * Math.cos(a), 0.28, 0.144, 0.22, 0x332526, 0, 0.24, a, 71)
  }
  h.solid(flames(), 0, 3.02, 0, 1, 1, 1, 0xffffff, 0, 0, 0, 65)
  h.lamp(0, 3.24, 0, 3.5)
  h.block(0, 0, 1.16)
  h.solid(ti, 0, 2.26, -1.49, 1.9, 2.15, 1.88, 0xffc7bd)
}
export function sheratonCourt(work, map) {
  const f = work.frame(0, 0, 0)
  pond(f)
  for (let i = 0; i < 2; i++)
    arcade(span(f, gallery[i], gallery[i + 1]), length(gallery[i], gallery[i + 1]), 2.23, false)
  for (let i = 4; i < 8; i++) {
    const a = podium[i],
      b = podium[i + 1]
    arcade(span(f, a, b), length(a, b), 2.46, false, ['POOL DESK', '', 'GAME ROOM', ''][i - 4])
  }
  arcade(span(f, podium[1], podium[4]), 5.26, 2.3, false, 'baskin robbins')
  poolEntrance(f)
  sheratonLobby(f,map)
  for (const [x, z, h] of [
    [-298, -39, 10.8],
    [-291.4, -47, 9],
    [-305, -36, 12],
    [-318.7, -14.4, 9.8],
    [-305.3, -13.8, 10.9],
    [-303, -16, 8.5],
    [-294, -23, 12.6],
  ]) {
    map.streetTrees.push([x, z, true, h])
    f.block(x, z, 0.29)
    beds(f, x, z, 7, 0.79)
  }
}

// Each strand carries its phase in its local x/z coordinates. One animated
// mesh keeps the fire independent of the number of point lights in view.
function flames() {
  const batch = new Batch()
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4,
      r = 0.061 * Math.sqrt(i),
      x = r * Math.sin(a),
      z = r * Math.cos(a),
      h = 0.57 - r + 0.12 * Math.sin(i)
    for (let j = 0; j < 5; j++) {
      const point = (k, t) => [
        x + 0.092 * (1 - t) * Math.sin(k * 1.257),
        t * h,
        z + 0.092 * (1 - t) * Math.cos(k * 1.257),
      ]
      batch.quad(point(j, 0), point(j + 1, 0), point(j + 1, 0.99), point(j, 0.99), 0xff9835)
    }
  }
  const g = batch.geometry()
  g.name = 'Sheraton fire bowl'
  g.material = lambert({ side: DoubleSide, vertexColors: true })
  g.material.onBeforeCompile = (s) => {
    s.uniforms.fireTime = env.clock
    s.vertexShader =
      'uniform float fireTime; varying float heat;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
 #include <begin_vertex>
 heat=position.y;
 float phase=position.x*32.+position.z*13.;
 transformed.x+=heat*(.16+.16*sin(phase+fireTime*7.));
 transformed.y*=.87+.25*sin(phase+fireTime*10.);
 `,
      )
    s.fragmentShader =
      'varying float heat;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
 outgoingLight=mix(vec3(2.,1.34,.35),vec3(1.,.083,.005),smoothstep(.02,.44,heat));
 #include <opaque_fragment>
 `,
      )
  }
  return g
}
