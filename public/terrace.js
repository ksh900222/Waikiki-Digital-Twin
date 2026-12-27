// Royal Hawaiian Center. Keep the ironwork inside the edge of the café
// seating so the sidewalk is continuous beneath the cantilevered awning.
export function terrace(f) {
  const iron = 0x252627,
    brass = 0xbc9457,
    stone = 0xe2bd88,
    cream = 0xffe4bc
  const { box, beam, pole, solid, sign, shade, plant } = f
  box(0, 5.49, 0.11, 34.5, 6.6, 0.27, stone)
  box(0, 8.82, 0.32, 34.48, 0.22, 0.8, cream)
  box(0, 8.58, 0.3, 34.48, 0.13, 0.5, 0xb4885f)
  box(0, 5.94, 1.21, 34.48, 0.14, 2.23, 0x37251b)
  box(0, 5.89, 2.27, 34.47, 0.39, 0.09, 0x574335)
  for (const y of [5.68, 6.11]) box(0, y, 2.33, 34.5, 0.057, 0.11, iron)
  for (let i = 0; i < 52; i++) {
    const x = (i - 25.5) * 0.66
    beam([x - 0.32, 5.69, 2.35], [x + 0.32, 6.1, 2.35], 0.043, iron, 'box')
    beam([x - 0.32, 6.1, 2.35], [x + 0.32, 5.69, 2.35], 0.043, iron, 'box')
    box(x - 0.33, 5.87, 2.36, 0.053, 0.46, 0.07, iron)
    box(x, 5.8, 1.22, 0.074, 0.19, 2.19, iron)
    if (i % 2 === 0) {
      beam([x, 5.04, 0.31], [x, 5.77, 2.19], 0.079, iron, 'box')
      box(x, 5.47, 0.48, 0.091, 0.87, 0.14, iron)
      pole(x + 0.3, 5.86, 1.44, 0.174, 0.045, 0xffefb8)
    }
  }
  for (const x of [-17, -11, -5, 1, 7, 11, 17]) {
    box(x, 5.43, 0.42, 0.5, 6.47, 0.45, stone)
    box(x, 2.58, 0.49, 0.58, 0.73, 0.61, 0x493930)
    for (let j = 0; j < 3; j++) box(x, 8.22 + j * 0.12, 0.46, 0.58 + j * 0.22, 0.13, 0.57 + j * 0.13, cream)
    beam([x, 8.43, 0.48], [x, 6.12, 2.32], 0.028, iron)
  }
  for (const x of [-14, -8, -2, 4, 14]) {
    if (x === 4 || x === -14) f.display(x, 3.92, 0.27, 5.65, 3.44, 3, 'The Cheesecake Factory')
    else {
      box(x, 3.97, 0.28, 5.59, 3.43, 0.045, 0x291e1b)
      if (x === -8) {
        for (const k of [0, 1, 2]) {
          box(x, 3.52 + k * 0.5, 0.346, 5.4, 0.06, 0.16, 0xa77848)
          for (let b = 0; b < 23; b++) {
            const a = x - 2.51 + b * 0.223,
              y = 3.55 + k * 0.5,
              h = 0.19 + 0.125 * Math.abs(Math.sin(b * 17 + k))
            pole(a, y + h * 0.5, 0.365, 0.107, h, [0x61785e, 0x9d6431, 0xa6bfc0, 0x6e3830][(b + k) % 4])
            pole(a, y + h + 0.044, 0.365, 0.047, 0.092, brass)
            pole(a, y + 0.087, 0.365, 0.113, 0.085, cream)
          }
        }
        box(x, 3.39, 0.411, 5.56, 0.11, 0.33, 0x412b24)
      } else {
        f.cladding(x, 3.51, 0.316, 5.39, 1.08, true)
        for (let j = -2; j <= 2; j++) {
          const u = x + j * 0.99
          pole(u, 4.96, 0.477, 0.024, 0.85, iron)
          pole(u, 4.48, 0.477, 0.376, 0.29, 0xe5a25d)
          pole(u, 4.335, 0.477, 0.35, 0.041, 0xfff0cb)
        }
        box(x, 3.13, 0.42, 5.39, 0.57, 0.19, 0x733c27)
      }
    }
    box(x, 5.41, 0.39, 5.5, 0.36, 0.26, 0x342720)
    box(x, 2.57, 0.35, 5.54, 0.6, 0.23, 0x42352b)
    shade(x, 1.02, 4.8, 0.78)
    for (const u of [x - 1.4, x + 1.4]) {
      pole(u, 2.56, 0.85, 0.075, 0.69, iron)
      pole(u, 2.946, 0.85, 0.83, 0.086, 0xdcb887)
      pole(u, 2.264, 0.85, 0.4, 0.06, iron)
      for (const s of [-1, 1]) {
        const seat = f.sub(u + s * 0.66, 0.86, s * 0.24)
        seat.box(0, 2.69, 0, 0.43, 0.075, 0.43, 0xad703a)
        for (const d of [-1, 1]) {
          seat.pole(s * 0.2, 2.73, 0.18 * d, 0.041, 0.99, brass)
          seat.pole(-s * 0.18, 2.46, 0.18 * d, 0.04, 0.46, iron)
          seat.box(s * 0.2, 3.05 + 0.105 * d, 0, 0.045, 0.088, 0.43, 0x8e592c)
        }
        pole(u + s * 0.24, 3.009, 0.86, 0.188, 0.02, 0xfff3df)
        pole(u + s * 0.13, 3.073, 0.69, 0.08, 0.15, 0xaab3a3)
      }
      pole(u, 3.097, 0.87, 0.106, 0.19, 0x683729)
      plant(u, 3.17, 0.87, 0.181, u, true)
    }
    for (const y of [2.39, 3.145]) box(x, y, 1.388, 5.99, 0.057, 0.063, iron)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 1.18
      pole(u - 0.59, 2.71, 1.388, 0.071, 0.99, iron)
      for (const s of [-1, 1])
        beam([u - 0.57, 2.76 + s * 0.36, 1.388], [u + 0.57, 2.76 - s * 0.36, 1.388], 0.033, iron, 'box')
      solid('ball', u, 2.76, 1.42, 0.134, 0.134, 0.067, brass)
      f.block(u, 1.01, 0.64)
    }
  }
  for (const x of [-16.66, -11, -5, 1, 6.55, 11.4, 16.75]) {
    pole(x, 2.53, 0.94, 0.69, 0.63, 0x675646)
    pole(x, 2.83, 0.94, 0.72, 0.105, 0x917c5e)
    plant(x, 2.86, 1, 0.88, x, true)
    plant(x, 2.82, 1.09, 0.68, x + 6)
    if (x === -5 || x === 1 || x === 11.4)
      for (let j = -1; j <= 1; j++) {
        const t = x + 0.36 * j
        beam([x, 2.77, 0.88], [t, 4.91, 0.98], 0.067, brass)
        pole(t, 4.87, 0.98, 0.124, 0.22, iron)
        solid('ball', t, 5.08, 0.98, 0.076, 0.218, 0.09, 0xffbf42)
      }
    f.block(x, 0.96, 0.51)
  }
  {
    const x = -8
    box(x, 7.21, 0.31, 5.03, 1.78, 0.156, 0xb58a5c)
    sign(
      x,
      7.5,
      0.398,
      4.97,
      0.88,
      'The Cheesecake Factory',
      '#edc68c',
      '#831925',
      'italic bold SIZE Georgia',
    )
    sign(
      x,
      6.84,
      0.398,
      4.97,
      0.46,
      'R E S T A U R A N T     B A K E R Y     B A R',
      '#edc68c',
      '#841f21',
      'bold SIZE Georgia',
    )
    f.lamp(x, 5.57, 1.6, 5)
  }
  box(9, 3.98, 0.38, 3.5, 3.56, 0.22, 0x302321)
  for (const x of [7.38, 10.62]) {
    box(x, 4.23, 0.56, 0.51, 4, 0.57, cream)
    pole(x, 4.3, 0.92, 0.16, 1.47, brass)
    pole(x, 4.27, 0.92, 0.17, 1.17, 0xffffcf)
  }
  box(9, 5.41, 0.56, 3.59, 0.48, 0.54, cream)
  sign(9, 5.41, 0.84, 3.42, 0.405, 'THE CHEESECAKE FACTORY', '#ffdfb4', '#422922')
  for (const x of [8.4, 9.6]) {
    box(x, 3.73, 0.49, 1.1, 2.95, 0.08, 0x232628)
    pole(9 + (x - 9) * 0.28, 3.53, 0.61, 0.048, 0.74, brass)
  }
}
