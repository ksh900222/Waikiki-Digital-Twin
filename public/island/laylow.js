// The rooms at the top of the entry stairs use their own finished floor
// as the datum. Dimensions are inferred from the landings and handrails.
const run = 0.296,
  riser = 0.153
export const entries = {
  'Seoul Tofu House': {
    flights: [
      [0.87, 5],
      [3.24, 5],
    ],
    rise: 10 * riser,
    door: 5.96,
    width: 4.28,
  },
  "Luigi's Pizza": { flights: [[0.85, 5]], rise: 5 * riser, door: 3.74, width: 3.96 },
}
export function floorAt(entry, z) {
  if (!entry) return 0
  let y = 0
  for (const [start, count] of entry.flights) y += Math.max(0, Math.min(count, (-z - start) / run)) * riser
  return y
}
export function landing(room, parts) {
  const e = room.spec.stairs
  if (!e) return parts
  const { door, rise, width } = e
  const { frame } = parts,
    { put, box } = frame(),
    W = room.spec.width / 2
  const H = room.h + rise
  const stone = 0x434146,
    wood = 0x935638,
    wall = 0xf3e8d5,
    chrome = 0xc1bcbc
  const seoul = room.name === 'Seoul Tofu House'
  const passage = width / 2
  for (const s of [-1, 1]) {
    const side = frame((s * (W + passage)) / 2, -door / 2)
    side.foot(W - passage, door)
    const height = e.glassWidth ? rise + 0.39 : H
    side.put('lining', 0, height / 2, 0, W - passage, height, door, wall)
    if (e.glassWidth) {
      const paneWidth = W - passage
      side.box(0, rise + 0.39, 0, paneWidth, 0.038, door, wood)
      const edge = frame((s * (W + passage)) / 2, -door)
      edge.box(0, rise + 2.18, 0, paneWidth, 0.08, 0.135, wood)
      for (const offset of [-1, 1])
        edge.box(offset * paneWidth / 6, rise + 1.28, 0, 0.062, 1.8, 0.082, chrome)
    }
  }
  const rails = seoul ? [-passage + 0.13, -0.713, 0.713, passage - 0.13] : [-1.73, 1.73]
  let y = 0
  for (let i = 0; i < e.flights.length; i++) {
    const [start, count] = e.flights[i],
      end = start + count * run,
      next = e.flights[i + 1]?.[0] ?? door
    for (let j = 0; j < count; j++) {
      const top = y + (j + 1) * riser,
        edge = -start - j * run
      box(0, top / 2, edge - run / 2, width, top, run, stone)
      box(0, top - 0.012, edge, width, 0.022, 0.028, chrome)
    }
    for (const x of rails) {
      const high = y + riser * count
      for (const [z, b] of [
        [start, y],
        [end, high],
        [next - 0.13, high],
      ])
        put('tube', x, b + 0.446, -z, 0.039, 0.892, 0.039, chrome)
      box(
        x,
        0.91 + (y + high) / 2,
        -(start + end) / 2,
        0.06,
        0.058,
        count * Math.hypot(run, riser),
        wood,
        0,
        Math.atan2(riser, run),
      )
      box(x, high + 0.91, -(end + next - 0.124) / 2, 0.06, 0.058, next - end - 0.124, wood)
    }
    y += count * riser
    box(0, y / 2, -(end + next) / 2, width, y, next - end, stone)
  }
  for (const x of rails)
    frame(x, -(door + e.flights[0][0] - 0.14) / 2).foot(0.062, door - e.flights[0][0] - 0.14)
  const length = room.spec.depth - door
  put('floor', 0, rise - 0.051, -door - length / 2, W * 2, 0.102, length, room.spec.floor)

  const gate = frame(0, -door)
  gate.box(0, rise + (room.h + 2.19) / 2, 0, width, room.h - 2.19, 0.158, seoul ? 0x802322 : wood)
  if (e.ohia) gate.put('stallSign', 0, rise + 2.625, 0.087, width * 0.702, 0.431, 0.023, 0)
  else gate.put('logo', 0, rise + 2.625, 0.087, width * 0.702, 0.431, 0.023, 0xffffff)
  for (const sign of [-1, 1]) {
    const span = passage - 0.772
    frame((sign * (passage + 0.772)) / 2, -door).foot(span, 0.095)
    for (const edge of [0.772, passage - 0.039])
      gate.put('metal', sign * edge, rise + 1.09, 0, 0.067, 2.18, 0.079, chrome)
    gate.put('glass', (sign * (passage + 0.772)) / 2, rise + 1.09, 0, span, 2.18, 0.013, wall)
    gate.put('metal', (sign * (passage + 0.772)) / 2, rise + 1.05, 0.011, span, 0.047, 0.047, chrome)
  }
  for (const s of seoul ? [1] : [-1, 1]) {
    const g = frame(s * (passage - 0.427), -door + 0.57, -s * 0.145)
    g.foot(0.534, 0.39)
    for (const a of [-1, 1]) g.put('board', 0, rise + 0.526, a * 0.103, 0.553, 1.036, 0.041, wood, 0, -a * 0.18)
    g.put('menu', 0, rise + 0.592, 0.131, 0.487, 0.698, 0.026, wall, 0, -0.18)
  }
  for (let i = 1; i <= 3; i++) put('spot', 0, H - 0.018, (-i * door) / 3, 0.143, 0.026, 0.143, wall)
  // Translate the furnishings, lights and counter terminals together. Their
  // footprints are still in the same XZ frame as the entry and the landing.
  return {
    ...parts,
    frame(...coords) {
      const g = frame(...coords)
      const put = (kind, x, b, ...rest) => g.put(kind, x, b + rise, ...rest)
      return { ...g, put, box: (...a) => put('box', ...a) }
    },
    bounce: (x, b, ...v) => parts.bounce(x, b + rise, ...v),
    till: (x, z, b = 1) => parts.till(x, z, b + rise),
  }
}
