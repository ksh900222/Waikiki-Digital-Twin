import { well } from './plazaStairs.js'

const sides = [-1, 1],
  white = 0xf6f5f3,
  steel = 0x918f89,
  ink = 0x272835,
  R = Math.PI / 2
export function plazaFloor(put, w, d, y, part, tone, slab) {
  const { front, rear, end } = well
  put(part, 0, y, -front / 2, w, slab / 2, front, tone)
  put(part, 0, y, -(rear + d) / 2, w, slab / 2, d - rear, tone)
  const strip = w / 2 - end
  for (const s of sides)
    put(part, s * (end + strip / 2), y, -(front + rear) / 2, strip, slab / 2, rear - front, tone)
}

function stairs(frame, rise) {
  const { front, rear, fork, half, end, landing } = well
  const { put, box } = frame()
  const y = rise * landing,
    center = -(fork + rear) / 2
  function rail(g, x, z, base, run, dy) {
    const slope = Math.atan2(dy, run)
    for (const offset of [0.08, 0.96])
      g.put('metal', x, base + dy / 2 + offset, z, 0.05, 0.047, Math.hypot(run, dy), steel, 0, slope)
    for (let i = 0; i <= 4; i++)
      g.put('metal', x, base + (dy * i) / 4 + 0.5, z + run * (0.5 - i / 4), 0.032, 1, 0.032, steel)
    g.put('glass', x, base + dy / 2 + 0.53, z, 0.02, 0.825, Math.hypot(run, dy), white, 0, slope)
  }
  function flight(g, width, run, base, delta, steps) {
    const tread = run / steps
    for (let j = 0; j < steps; j++) {
      const height = base + (delta * (j + 1)) / steps,
        z = -(j + 0.5) * tread
      g.box(0, height / 2, z, width, height, tread + 0.001, white)
      g.put('metal', 0, height - 0.014, z, width, 0.028, tread, 0xc1c8cb)
      g.put('light', 0, height - 0.042, z + tread / 2, width - 0.07, 0.018, 0.01, white)
    }
    for (const s of sides) rail(g, (s * width) / 2, -run / 2, base, run, delta)
  }
  flight(frame(0, -front), 2 * half, fork - front, 0, y, 11)
  box(0, y / 2, center, half * 2, y, rear - fork, white)
  for (const s of sides) {
    flight(frame(s * half, center, -s * R), rear - fork, end - half, y, rise - y, 9)
    rail(frame(), s * end, -(front + fork) / 2, rise, fork - front, 0)
  }
  rail(frame(0, -front, R), 0, 0, rise, end * 2, 0)
  rail(frame(0, -rear, R), 0, 0, rise, end * 2, 0)
  rail(frame(0, -rear, R), 0, 0, y, half * 2, 0)
  box(0, rise - 0.26, -rear, 2 * end, 0.52, 0.075, 0x77777b)
  put('logo', 0, rise - 0.26, -rear + 0.05, 2.55, 0.49, 0.022, white)
  box(0, rise - 0.76, -rear, 2 * end, 0.49, 0.105, 0x5e6066)
  for (const row of [0, 1])
    for (let j = -13; j <= 13; j++)
      put('light', j * 0.25, rise - 0.62 - row * 0.24, -rear + 0.079, 0.069, 0.077, 0.07, 0xffeacf)
}

// Shop photographs show circular fixtures over the front tables,
// light racks with grouped colours, and parquet on the sales floor.
export function plazaShop({ frame, w, h, d, rise, up, track, bounce }) {
  const { put, box } = frame()
  if (!up) stairs(frame, rise)
  const tones = up
    ? [ink, 0x696658, 0xeee8d7, 0x394961, 0x7f9393]
    : [0xe9dec7, 0xf8f9f3, 0xcd869e, 0x38323c, 0x915467]
  const W = w / 2
  function rack(g, len, k) {
    g.foot(len, 0.62)
    for (const s of sides) {
      g.put('metal', s * (len / 2 - 0.025), 0.89, 0, 0.035, 1.78, 0.035, white)
      g.put('metal', s * (len / 2 - 0.025), 0.054, 0, 0.043, 0.052, 0.6, white)
    }
    g.put('metal', 0, 1.781, 0, len, 0.035, 0.035, steel)
    const n = Math.floor(len / 0.145)
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * 0.145,
        c = tones[(k + Math.floor(j / 5)) % tones.length]
      const length = up ? 0.8 : 0.79 + 0.32 * (k % 2)
      g.put('metal', x, 1.716, 0, 0.013, 0.146, 0.016, steel)
      const tilt = 0.14 + 0.07 * Math.sin(3 * j + k)
      g.put('fabric', x, 1.645 - length / 2, 0, 0.111, length, 0.402, c, 0, 0, tilt)
      g.put('fabric', x, 1.665, 0, 0.092, 0.058, 0.184, c, 0, 0, tilt)
      const sleeve = up && k % 2 ? 0.61 : 0.274
      for (const s of sides)
        g.put('fabric', x, 1.61 - sleeve / 2, s * 0.227, 0.102, sleeve, 0.114, c, 0, -s * 0.19, tilt)
      if (j % 4 === 0) g.box(x, 1.4, 0.292, 0.065, 0.092, 0.016, white)
    }
  }
  function table(x, z, k) {
    const g = frame(x, z)
    g.foot(1.32, 2.23)
    for (const s of sides)
      for (const t of sides) g.put('metal', s * 0.62, 0.413, t * 1.067, 0.039, 0.826, 0.039, steel)
    for (const y of [0.22, 0.84]) {
      g.put('board', 0, y, 0, 1.32, 0.058, 2.23, white)
      for (const s of sides)
        for (let i = -1; i <= 1; i++) {
          if (!up && y > 0.5 && i === -1) {
            g.put('upholstery', s * 0.32, 1.052, -0.662, 0.44, 0.374, 0.198, s > 0 ? white : ink)
            for (const t of sides) g.put('loop', s * 0.32, 1.24, -0.662 + t * 0.053, 0.232, 0.279, 0.165, steel)
            continue
          }
          const c = tones[(k + i + 2 + s) % tones.length]
          for (let j = 0; j < 4; j++)
            g.put(
              'upholstery',
              s * 0.32 + 0.009 * Math.sin(i + j),
              y + 0.063 + j * 0.068,
              i * 0.662,
              0.49,
              0.071,
              0.528,
              c,
            )
        }
    }
  }
  for (const x of [-3.82, -1.7, 1.7, 3.82]) {
    if (up) track(x, -d / 2, d - 0.62)
    else {
      track(x, -2.45, 4.56)
      track(x, -14.5, 7.56)
    }
  }
  for (const s of sides) {
    const x = s * 2.18
    for (let j = 0; j < 24; j++) {
      const a = (j * Math.PI) / 12,
        u = x + Math.sin(a) * 0.912,
        v = -2.61 + Math.cos(a) * 0.912
      put('metal', u, h - 0.388, v, 0.245, 0.136, 0.084, steel, 0, 0, a)
      put('light', u, h - 0.461, v, 0.214, 0.021, 0.076, white, 0, 0, a)
      if (j % 8 === 0) put('metal', u, h - 0.16, v, 0.014, 0.32, 0.014, steel)
    }
    bounce(x, h - 0.65, -2.61, 0.94)
    if (s < 0 || up) table(x, -2.65, up ? 2 : 0)
    else rack(frame(x, -2.65, R), 2.56, 2)
    rack(frame(s * (W - 0.4), -2.5, R), 3.91, 1)
    if (!up) rack(frame(s * (W - 0.4), -6.61, R), 3.34, 3)
    rack(frame(s * (W - 0.4), -14.51, R), 5.84, 3)
    rack(frame(s * 1.69, -13.79, R), 2.21, s + 2)
    bounce(s * 1.87, 2.54, -14.71, 0.93)
  }
  const till = frame(0, 1.79 - d)
  till.foot(3.25, 0.824)
  till.put('board', 0, 0.47, 0, 3.25, 0.94, 0.824, 0xb58e6a)
  till.box(0, 0.948, 0, 3.33, 0.051, 0.88, white)
  for (const s of sides) {
    till.box(s * 0.89, 1.138, 0, 0.43, 0.327, 0.072, ink)
    rack(frame(s * 3.16, 0.5 - d), 1.9, 1)
  }
  put('menu', 0, 2.149, 0.065 - d, 2.13, 0.66, 0.093, white)
}
