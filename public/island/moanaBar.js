import { CylinderGeometry } from '../three.module.min.js'

const { PI, sqrt } = Math
const ivory = 0xf3ecdc, nickel = 0xb4aca2, walnut = 0x503830, copper = 0x41665e
// Flat sides toward Banyan Court and the ocean. The plan gives the shape,
// while clearances and the height of the lantern are estimated from photos.
const hex = new CylinderGeometry(1, 1, 1, 6).rotateY(PI / 6)
const roof = new CylinderGeometry(1.04, 4.28, 0.29, 6).rotateY(PI / 6)
const cap = new CylinderGeometry(0.045, 1.29, 1.14, 6).rotateY(PI / 6)
function stool(f) {
  f.box(0, 2.947, 0, 0.43, 0.048, 0.43, walnut)
  for (const s of [-1, 1]) {
    f.box(s * 0.211, 2.586, -0.19, 0.03, 0.75, 0.03, nickel)
    f.beam([s * 0.211, 2.21, 0.175], [s * 0.211, 3.32, 0.238], 0.032, nickel, 'box')
  }
  for (let j = 0; j < 3; j++) f.box(0, 3.09 + j * 0.09, 0.222 + j * 0.006, 0.41, 0.074, 0.031, walnut)
  f.box(0, 2.505, -0.19, 0.436, 0.034, 0.033, nickel)
  f.block(0, 0, 0.28)
}
function arch(f) {
  f.pole(0, 4.337, 0, 0.079, 2.06, ivory)
  f.pole(0, 3.374, 0, 0.169, 0.088, nickel)
  f.solid('glow', 0, 5.015, 0, 0.194, 0.493, 0.194, 0xffdc96)
  for (const yaw of [PI / 3, -PI / 3, PI]) {
    const arm = f.sub(0, 0, yaw)
    let start = [0, 4.06, 0]
    for (let i = 1; i <= 7; i++) {
      const t = (i * PI) / 14
      const end = [0, 4.06 + 1.21 * Math.sin(t), (yaw === PI ? 1.16 : 1.52) * (1 - Math.cos(t))]
      arm.beam(start, end, 0.039, ivory)
      start = end
    }
  }
}
export function moanaBar(bar) {
  bar.solid(hex, 0, 5.365, 0, 4.25, 0.124, 4.25, ivory)
  bar.solid(roof, 0, 5.57, 0, 1, 1, 1, copper)
  bar.solid(cap, 0, 6.285, 0, 1, 1, 1, 0x34544e)
  bar.pole(0, 6.87, 0, 0.116, 0.142, copper)
  // Each radial frame faces outward. Leave the service return on the east
  // free of seats and break the counter for staff next to the steel cabinet.
  for (let i = 0; i < 6; i++) {
    const side = bar.sub(0, 0, i * PI / 3)
    const corner = bar.sub(0, 0, (i + 0.5) * PI / 3)
    arch(corner.sub(0, 3.06, PI))
    corner.beam([0, 5.277, 0], [0, 5.277, 4.23], 0.095, ivory, 'box')
    corner.beam([0, 6.86, 0], [0, 5.716, 1.29], 0.052, 0x223c36)
    corner.beam([0, 5.738, 1.03], [0, 5.428, 4.32], 0.044, 0x294e48)
    side.box(0, 5.372, 4.28 * sqrt(3) / 2, 4.29, 0.139, 0.088, copper)
    side.box(0, 5.272, 3.66, 4.25, 0.073, 0.116, ivory)
    side.box(0, 5.275, 2.65, 3.09, 0.081, 0.079, ivory)
    const gap = i === 1 ? 1.04 : 0
    const front = side.sub(gap / 2, 2.66)
    front.solid('koa', 0, 2.766, 0, 3.1 - gap, 1.082, 0.542, walnut)
    front.box(0, 2.339, 0.276, 3.12 - gap, 0.181, 0.049, ivory)
    front.box(0, 3.291, 0, 3.47 - gap, 0.109, 0.744, 0xddd2c2)
    front.solid('glow', 0, 3.226, 0.358, 3.17 - gap, 0.022, 0.026, 0xffb767)
    for (let j = -2; j <= 2; j++) {
      if (gap && j < 0) continue
      side.block(j * 0.63, 2.67, 0.42)
      if (i !== 1 && i !== 2) stool(side.sub(j * 0.652, 3.347))
    }
    if (i % 2 === 1) {
      side.pole(0, 5.102, 1.89, 0.027, 0.41, ivory)
      side.pole(0, 4.908, 1.89, 0.207, 0.146, ivory)
      for (let j = 0; j < 4; j++) side.sub(0, 1.89, j * PI / 2).box(0, 4.94, 0.368, 0.138, 0.026, 0.56, ivory)
    }
  }
  const face = bar.sub(-0.52, 0, PI)
  for (const x of [-0.47, 0.47]) face.pole(x, 5.144, 3.68, 0.031, 0.237, ivory)
  face.box(0, 4.913, 3.68, 1.53, 0.378, 0.076, ivory)
  face.sign(0, 4.913, 3.725, 1.5, 0.346, 'BEACH BAR', '#fff7e6', '#503831')
  bar.box(4.33, 2.767, 0, 1.86, 1.048, 0.82, nickel)
  for (const x of [3.72, 4.33, 4.94]) {
    bar.box(x, 2.78, -0.414, 0.587, 0.933, 0.023, 0x898581)
    bar.block(x, 0, 0.49)
  }
  bar.box(4.33, 3.32, 0, 1.94, 0.058, 0.89, 0xdad5c9)
  bar.solid('koa', 0, 2.857, 0, 1.688, 1.29, 1.23, ivory)
  bar.box(0, 3.525, 0, 1.797, 0.071, 1.31, nickel)
  for (let j = -1; j <= 1; j++) {
    const y = 3.59 + (1 - Math.abs(j)) * 0.15
    bar.solid('glow', 0, y, j * 0.351, 1.57, 0.11 + (1 - Math.abs(j)) * 0.3, 0.34, 0xffedbd)
    for (let i = -4; i <= 4; i++) {
      const c = [0x38594c, 0xa85a27, 0x79a5a5, 0x793529, 0xdeac61][(i + 6 + j) % 5]
      const h = 0.242 + 0.098 * Math.abs(Math.sin(i * 3.72 + j))
      const g = bar.sub(i * 0.168, j * 0.351)
      const base = y + (j ? 0.055 : 0.205)
      g.pole(0, base + h / 2, 0, 0.115, h, c)
      g.pole(0, base + h + 0.063, 0, 0.048, 0.134, c)
      g.pole(0, base + 0.116, 0, 0.121, 0.099, ivory)
    }
  }
  // Small two-tops along the sea wall. Leave the central sightline clear.
  for (const x of [-5.74, -3.12, 3.12, 5.74]) {
    const table = bar.sub(x, 4.86)
    table.box(0, 2.966, 0, 0.876, 0.057, 0.853, ivory)
    table.pole(0, 2.578, 0, 0.073, 0.752, nickel)
    table.pole(0, 2.237, 0, 0.485, 0.06, nickel)
    table.pole(0, 3.066, 0, 0.153, 0.159, 0xb9cf80)
    table.plant(0, 3.137, 0, 0.215, Math.round(x + 7))
    table.block(0, 0, 0.501)
    for (const s of [-1, 1]) {
      const chair = table.sub(s * 0.735, 0, s * PI / 2)
      chair.box(0, 2.657, 0, 0.458, 0.061, 0.46, walnut)
      for (let i = 0; i < 3; i++) chair.box(0, 2.803 + i * 0.11, 0.232, 0.465, 0.089, 0.028, walnut)
      for (const a of [-0.21, 0.21]) {
        chair.box(a, 2.425, -0.21, 0.03, 0.446, 0.03, nickel)
        chair.box(a, 2.64, 0.21, 0.03, 0.87, 0.03, nickel)
      }
      chair.block(0, 0, 0.266)
    }
  }
  for (const s of [-1, 1]) bar.lamp(0, 4.521, s * 1.95, 5)
}
