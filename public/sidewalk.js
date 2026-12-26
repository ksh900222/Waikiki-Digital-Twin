import * as T from './three.module.min.js'
import { center } from './avenue.js'
import { PI, sin, cos } from './geometry.js'

const iron = 0x48443e
export function sidewalk({ strip }) {
  const plate = new T.CylinderGeometry(0.5, 0.5, 1, 48)
  for (const [u, v] of [
    [-40.2, -10.29],
    [-10.8, -8.93],
    [12, -11.87],
    [-34, 12.26],
    [-6, 11.48],
    [26, 9.56],
    [-29, 1.43],
    [7, -4.78],
  ]) {
    const f = strip(u, v),
      y = Math.abs(v) > 7 ? 2.245 : 2.144
    for (const [d, dy, color] of [
      [0.778, 0, iron],
      [0.705, 0.004, 0x25221d],
      [0.679, 0.008, 0x635c51],
      [0.32, 0.012, iron],
    ])
      f.solid(plate, 0, y + dy, 0, d, 0.017, d, color, 0, 0, 0, 38)
    for (let j = 0; j < 24; j++) {
      const a = (PI * j) / 12
      f.box(0.245 * sin(a), y + 0.023, 0.245 * cos(a), 0.032, 0.009, 0.135, 0x373633, 0, 0, a, 28)
      if (j % 4 === 0)
        f.box(0.361 * sin(a), y + 0.011, 0.361 * cos(a), 0.025, 0.012, 0.023, 0x867764, 0, 0, a, 28)
    }
  }
  for (const side of [-1, 1]) {
    const tactile = strip(-22, center(-22) + 7.47 * side)
    for (let j = -1; j <= 1; j++) {
      tactile.box(j * 0.71, 2.246, 0, 0.701, 0.015, 0.57, 0xb89262)
      for (let i = -4; i <= 4; i++)
        for (let k = -3; k <= 3; k++)
          tactile.box(j * 0.71 + i * 0.076, 2.257, k * 0.077, 0.035, 0.011, 0.035, 0xdfbd88, 0, 0, 0, 24)
    }
    for (let u = -54; u < 42; u += 17) {
      const f = strip(u + side * 2, center(u) + side * 6.68)
      f.box(0, 2.14, 0, 0.87, 0.018, 0.42, iron)
      for (let j = -6; j <= 6; j++) f.box(j * 0.061, 2.153, 0, 0.032, 0.008, 0.34, 0x191917, 0, 0, 0, 32)
    }
    for (let u = -58; u < 40; u += 1.5) {
      const f = strip(u, center(u) + side * 7.11)
      f.box(0, 2.243, 0, 0.015, 0.009, 0.19, 0x716d65, 0, 0, 0, 26)
    }
  }
  // Recessed louvres, maintenance doors and fasteners on the service cabinets.
  for (const u of [-30, -28.4]) {
    const f = strip(u, -7.84)
    f.box(0, 2.81, 0.287, 1.105, 1.07, 0.026, 0x34554b)
    for (const s of [-1, 1]) {
      const x = s * 0.27
      f.solid('brass', x, 2.81, 0.309, 0.53, 1.038, 0.022, 0x5a8978)
      for (let i = 0; i < 6; i++) f.box(x, 2.435 + i * 0.039, 0.336, 0.386, 0.023, 0.028, 0x2e4f46, 0.44)
      f.solid('brass', s * 0.082, 2.827, 0.35, 0.023, 0.117, 0.04, 0x889c91)
      for (const y of [2.48, 3.18]) f.pole(s * 0.533, y, 0.338, 0.026, 0.115, iron)
    }
    f.sign(-0.26, 3.105, 0.331, 0.248, 0.094, '⚡ CAUTION', '#f2c150', '#24191b', 'bold SIZE Arial')
  }
  for (const [u, v] of [
    [-36.8, -8.27],
    [-26.1, -8.14],
    [-6.4, -8.13],
    [18, -7.94],
    [-28.7, 9.24],
    [1.9, 9.52],
    [12.7, 8.86],
  ]) {
    const f = strip(u, v)
    for (let j = 0; j < 17; j++) {
      const x = sin(j * 1.17) * 0.93,
        z = cos(j * 2.14) * 0.54
      f.box(x, 2.25, z, 0.026, 0.008, 0.149, j % 3 ? 0x90653c : 0x6c782d, 0, 0.09, j * 1.61, 19)
    }
  }
}
