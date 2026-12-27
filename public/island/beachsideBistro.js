// Waikiki Beachside Bistro, 2425 Kalakaua. +X follows the facade toward
// the street, +Z points across the covered walk. Service windows sit at
// the ocean end. Back-counter equipment and dimensions are inferred.
import { env } from '../environment.js'
import * as T from '../three.module.min.js'
import { board, parasol } from './models.js'
const cream = 0xfff2d8,
  navy = 0x184068,
  steel = 0xb3b8b6,
  trim = 0x4b382f,
  dark = 0x272a28
const sides = [-1, 1]
const bulb = new T.SphereGeometry(0.5, 8, 5)
bulb.material = new T.MeshBasicMaterial()
// Retain the warm bounce from the counter lights after sunset. Limit it
// to the stall batches so the adjacent sand and sky remain dark.
const litBox = new T.BoxGeometry()
const litTube = new T.CylinderGeometry(0.5, 0.5, 1, 9)
const workLight = new T.MeshLambertMaterial()
workLight.onBeforeCompile = (shader) => {
  shader.uniforms.bistroDay = env.light
  shader.fragmentShader =
    'uniform float bistroDay;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `outgoingLight+=diffuseColor.rgb*vec3(.38,.27,.16)*(1.-bistroDay)*(.78+.22*normal.y);
    #include <opaque_fragment>`,
    )
}
litBox.material = litTube.material = workLight
function workBay(f) {
  return {
    ...f,
    box: (...args) => f.solid(litBox, ...args),
    pole: (x, y, z, d, h, c) => f.solid(litTube, x, y, z, d, h, d, c),
  }
}
const ray = new T.Shape()
ray.moveTo(0, 0.088)
ray.bezierCurveTo(0.07, 0.096, 0.11, 0.072, 0.289, 0.108)
ray.bezierCurveTo(0.14, 0.014, 0.144, -0.061, 0.015, -0.097)
ray.lineTo(0.008, -0.128)
ray.lineTo(-0.018, -0.099)
ray.bezierCurveTo(-0.145, -0.058, -0.125, 0.028, -0.289, 0.108)
ray.bezierCurveTo(-0.114, 0.063, -0.08, 0.096, 0, 0.088)
const inlay = new T.ShapeGeometry(ray, 8)
inlay.material = new T.MeshLambertMaterial()
export function concessionFront(g, w) {
  const left = -9.48,
    right = -3.68,
    center = (left + right) / 2
  for (const [a, b] of [
    [-w / 2, left],
    [right, w / 2],
  ])
    g.solid('plaster', (a + b) / 2, 3.94, -0.092, b - a, 3.52, 0.184, cream)
  g.solid('plaster', center, 5.127, -0.092, right - left, 1.146, 0.184, cream)
  // The public counter is open. Only the sliding side panes and the
  // refrigerator doors use reflective glazing.
  const kitchen = workBay(g.sub(center, 0))
  kitchen.box(0, 2.258, -1.63, 6.18, 0.05, 3.4, 0x82776d)
  kitchen.box(0, 4.676, -1.68, 6.16, 0.164, 3.52, cream)
  kitchen.box(0, 3.45, -3.29, 6.16, 2.42, 0.108, 0xafa99c)
  for (const s of sides) {
    kitchen.box(s * 2.976, 3.45, -1.63, 0.152, 2.42, 3.36, cream)
    kitchen.pane(s * 2.494, 3.969, 0.026, 0.781, 1.14)
    for (const a of [2.094, 2.889]) kitchen.box(s * a, 3.961, 0.029, 0.039, 1.211, 0.093, steel)
    kitchen.solid('glow', s * 1.352, 4.572, -1.39, 1.84, 0.041, 0.134, cream)
    kitchen.lamp(s * 1.352, 4.502, -1.284, 3.87)
  }
  kitchen.box(0, 2.799, 0.03, 5.82, 1.096, 0.483, cream)
  kitchen.box(0, 3.346, 0.105, 5.93, 0.091, 0.928, 0xd6d0c0)
  for (let j = -7; j <= 7; j++) {
    kitchen.box(j * 0.376, 2.797, 0.281, 0.368, 0.946, 0.042, 0xe1d6b9)
    kitchen.block(j * 0.376, 0.274, 0.264)
  }
  kitchen.box(0, 3.963, 0.031, 0.148, 1.223, 0.196, cream)
  kitchen.sign(-1.37, 4.992, 0.044, 1.991, 0.351, 'PICK UP', '#153552', '#fff9dd')
  kitchen.sign(1.37, 4.992, 0.044, 1.991, 0.351, 'ORDER HERE', '#153552', '#fff9dd')
  kitchen.box(-0.55, 2.772, -2.842, 4.378, 0.966, 0.65, steel)
  kitchen.box(-0.55, 3.268, -2.832, 4.46, 0.067, 0.754, 0xdee0db)
  for (const y of [3.77, 4.203]) {
    kitchen.box(-0.286, y, -3.015, 2.71, 0.039, 0.411, steel)
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.279 - 0.28
      kitchen.pole(x, y + 0.134, -2.995, 0.179, 0.222, i % 3 ? cream : 0xaabcbd)
      kitchen.pole(x, y + 0.249, -2.995, 0.19, 0.02, dark)
    }
  }
  // Griddle, hood, heat lamps and stacked takeaway boxes.
  kitchen.box(-2.075, 3.356, -2.747, 1.13, 0.123, 0.668, dark)
  kitchen.box(-2.075, 4.298, -2.793, 1.299, 0.398, 0.871, steel)
  kitchen.solid('glow', -2.075, 4.091, -2.584, 1.056, 0.028, 0.176, 0xffc48a)
  for (const s of sides) {
    kitchen.box(s * 1.469, 3.269, 0.548, 2.814, 0.049, 0.067, trim)
    for (const x of [0.48, 1.42, 2.43]) {
      kitchen.beam([x * s, 3.017, 0.271], [x * s, 3.299, 0.532], 0.036, steel, 'box')
    }
  }
  for (let i = 0; i < 6; i++) kitchen.box(-0.781, 3.432 + i * 0.062, -0.093, 0.42, 0.061, 0.296, ivory(i))
  const fridge = workBay(kitchen.sub(2.091, -2.56))
  fridge.box(0, 3.371, -0.21, 1.18, 2.16, 0.644, dark)
  for (let j = 0; j < 4; j++) {
    fridge.box(0, 2.633 + j * 0.397, 0.221, 1.1, 0.035, 0.37, steel)
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.145,
        y = 2.807 + j * 0.397
      fridge.pole(x, y, 0.226, 0.098, 0.281, 0x437074)
      fridge.pole(x, y, 0.226, 0.102, 0.129, [0xc54833, 0xfcb74b, 0x3989ac, 0x92ad47][j])
      fridge.pole(x, y + 0.162, 0.226, 0.052, 0.054, cream)
    }
  }
  fridge.solid('glow', 0, 4.278, 0.149, 1.068, 0.148, 0.061, 0xe8ffff)
  fridge.pane(0, 3.393, 0.42, 1.109, 1.682)
  fridge.box(0, 3.393, 0.427, 0.046, 1.707, 0.042, dark)
  kitchen.box(1.028, 3.594, 0.041, 0.062, 0.395, 0.092, dark)
  kitchen.box(1.028, 3.782, 0.031, 0.547, 0.372, 0.057, dark, 0.215)
  kitchen.box(1.028, 3.785, 0.061, 0.496, 0.321, 0.012, 0x6b9997, 0.215)
  for (const x of [0.345, 0.516, 1.51, 1.656, 1.802]) {
    kitchen.pole(x, 3.558, -0.046, 0.112, 0.325, cream)
    for (let j = 0; j < 4; j++) kitchen.pole(x, 3.713 - j * 0.039, -0.046, 0.133, 0.016, 0xe0cca6)
  }
  for (const [i, lines] of [
    ['ISLAND PLATES', 'Garlic Shrimp', 'Chicken Katsu', 'Fish & Chips'],
    ['BEACH BITES', 'Beach Bae Burger', 'Fish Tacos', 'Fries'],
    ['COOL DOWN', 'Shave Ice', 'Pineapple', 'Cold Drinks'],
  ].entries()) {
    const m = g.sub(-2.555 + i * 1.69, 0)
    m.box(0, 4.022, 0.063, 1.537, 1.316, 0.114, navy)
    m.box(0, 4.022, 0.128, 1.422, 1.197, 0.038, cream)
    for (const [j, line] of lines.entries())
      m.sign(
        0,
        4.435 - j * 0.273,
        0.152,
        1.344,
        0.232,
        line,
        j ? '#fff2d8' : '#184068',
        j ? '#203c52' : '#ffda88',
      )
    m.box(0, 3.016, 0.483, 1.496, 0.447, 0.548, 0xeee9d9)
    m.box(0, 3.232, 0.483, 1.536, 0.056, 0.593, cream)
    for (const s of sides) {
      m.box(s * 0.621, 2.558, 0.485, 0.078, 0.571, 0.078, cream)
      m.block(s * 0.426, 0.467, 0.42)
    }
    for (let j = -5; j <= 5; j++) {
      const a = j * 2.34 + i
      m.solid(
        'ball',
        j * 0.125,
        3.313 + 0.063 * Math.sin(a),
        0.485 + 0.092 * Math.cos(a),
        0.118,
        0.325,
        0.104,
        [0x7e3931, 0xb44730, 0x5b692d][(j + 6) % 3],
        0.431 * Math.sin(a),
        0.677 * Math.cos(a),
      )
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = 3.81 + j * 1.658
    g.box(x, 4.8, 0.014, 1.351, 0.748, 0.054, trim)
    for (let k = 0; k < 6; k++) g.box(x, 4.507 + k * 0.112, 0.086, 1.294, 0.113, 0.076, cream, 0.43)
  }
}
function ivory(i) {
  return i % 2 ? 0xfff7e2 : 0xdbcdb7
}
export function bistroWalk(run, f) {
  // String lights sag between the cross beams. The columns, board signs
  // and planters are outside the central walking strip.
  for (let j = 5; j <= 9; j++) {
    const g = run.sub(0, j * 3.444)
    for (let k = -3; k <= 3; k++) {
      const y = 4.866 + 0.024 * k * k
      g.beam([k * 0.667, y, 0], [(k + 1) * 0.667, 4.866 + 0.024 * (k + 1) ** 2, 0], 0.018, dark)
      g.pole(k * 0.667, y - 0.072, 0, 0.046, 0.135, dark)
      g.solid(bulb, k * 0.667, y - 0.168, 0, 0.072, 0.103, 0.072, 0xffcb78)
    }
  }
  for (const j of [4, 5, 6, 7, 8]) {
    const p = run.sub(2.154, j * 3.444 - 0.34, Math.PI)
    p.solid(board, 0, 3.646, 0, 0.669, 2.526, 0.105, 0xeee5cf)
    for (const x of [-0.057, 0, 0.057]) p.box(x, 3.646, 0.059, 0.012, 2.343, 0.008, navy)
    p.solid(inlay, 0, 3.74, 0.076, 1, 1, 1, 0x666962, 0, -0.615)
    p.beam([-0.062, 3.653, 0.079], [-0.244, 3.363, 0.079], 0.009, 0x626863)
    for (const [k, letter] of [...'OAHU'].entries())
      p.sign(0.149, 3.55 - 0.087 * k, 0.073, 0.077, 0.081, letter, '#ece1c8', '#213e53')
    for (const y of [2.771, 4.523]) p.box(0, y, 0.07, 0.303, 0.045, 0.013, navy)
  }
  for (const [x, z, a] of [
    [212.8, 46.97, 0.11],
    [216.86, 46.98, -0.21],
    [216.97, 51.617, 0.18],
  ]) {
    const g = f.sub(x, z, a)
    g.solid(parasol, 0, 4.801, 0, 0.78, 1, 0.78, 0xe6eff3)
    g.pole(0, 3.495, 0, 0.052, 2.504, steel)
    g.pole(0, 3.012, 0, 1.282, 0.059, 0xe9ece7)
    g.block(0, 0, 0.682)
    g.shade(0, 0, 1.785, 0.39)
    for (let i = 0; i < 4; i++) {
      const c = g.sub(0, 0, (i * Math.PI) / 2).sub(0, 0.85)
      c.block(0, 0, 0.304)
      for (const s of sides) for (const t of sides) c.pole(s * 0.206, 2.495, t * 0.207, 0.031, 0.457, steel)
      for (let j = -2; j <= 2; j++) {
        c.box(0, 2.734, j * 0.092, 0.461, 0.04, 0.081, cream)
        c.box(j * 0.093, 2.994, 0.211, 0.078, 0.469, 0.031, cream, -0.089)
      }
      c.box(0, 3.229, 0.235, 0.47, 0.045, 0.047, steel)
    }
  }
}
