import { sandContacts, pace } from './sand.js'
import { pedestrians } from './pedestrians.js'
import { avenue, center, angle } from './avenue.js'
// Small groups along the wet sand and in the surf. Each loft joins elliptical
// sections of a garment or limb. Keep the tour line and swimming lane clear.
import { Batch, rand, pick, PI, sin, cos } from './geometry.js'
import { along, toWorld } from './map.js'
import { MathUtils } from './three.module.min.js'
import { env } from './environment.js'

export function visitors(scene, map, profile, people, texture, detailedBeach = false) {
  const detailed = pedestrians(people, texture)
  const range = profile.name === 'phone' ? 12 : profile.name === 'ipad' ? 17 : 32
  const strand = []
  const shore = new Batch(),
    water = new Batch()
  const colors = [0x193750, 0xe8e5dc, 0xffb736, 0x317794, 0x145857, 0xd65847, 0x83aca7, 0xf0825a, 0x19333d]
  const n = profile.name === 'phone' ? 5 : 7
  let street = new Batch()
  function person(x, z, heading, floating, town = false) {
    if (detailedBeach && !town) {
      const id = strand.length
      const stride = floating || id % 3 === 0 ? 0 : id % 2 === 0 ? 1 : -1
      const body = detailed(id, stride !== 0, true)
      body.clear() // the contact plane is horizontal, the beach is pitched
      const height = body.geometry.boundingBox.max.y
      body.scale.setScalar((1.692 + 0.073 * sin(id * 7.62)) / height)
      body.position.set(x, floating ? -1.397 : map.floor(x, z) - 0.026, z)
      if (!floating && !stride) map.lighting.shade(x, z, 0.87, 0.48)
      body.rotation.y = heading
      strand.push({ body, floating, stride, start: along(x, z), inset: 2.2 + (id % 4) * 0.81 })
      scene.add(body)
      return
    }
    const batch = town ? street : floating ? water : shore
    const y = town ? 2.238 : floating ? -0.99 - rand() * 0.24 : map.floor(x, z) - 0.035
    const size = 0.92 + rand() * 0.16
    const skin = pick([0x975839, 0xdb9366, 0xb57755, 0x77432c, 0xd69975, 0xe9b389])
    const top = pick(colors),
      shorts = pick([0x263044, 0x25456a, 0x233737, 0x944646, 0x1d242c])
    function loft(color, sections) {
      for (let j = 0; j < sections.length; j++) {
        const [h, rx, rz = rx, ox = 0, oz = 0] = sections[j]
        const start = batch.p.length / 3
        for (let k = 0; k < n; k++) {
          const a = (k * 2 * PI) / n
          const u = (ox + rx * cos(a)) * size,
            v = (oz + rz * sin(a)) * size
          batch.point(
            x + u * cos(heading) + v * sin(heading),
            h * size + y,
            z + v * cos(heading) - u * sin(heading),
            color,
          )
          if (j) {
            const b = start + k,
              c = start + ((k + 1) % n)
            batch.idx.push(b - n, b, c, c, c - n, b - n)
          }
        }
      }
    }
    if (town) {
      for (const f of [-1, 1]) {
        loft(0x31302f, [
          [0.005, 0.062, 0.137, f * 0.13, f * 0.095 + 0.049],
          [0.06, 0.061, 0.14, f * 0.13, f * 0.095 + 0.049],
          [0.1, 0.037, 0.059, f * 0.13, f * 0.095],
        ])
        loft(0x2c2927, [
          [1.624, 0.041, 0.023, f * 0.043, 0.105],
          [1.663, 0.048, 0.023, f * 0.043, 0.105],
        ])
      }
    }
    if (!floating) {
      if (x || z) map.lighting.shade(x, z, 0.95, 0.63)
      for (const side of [-1, 1]) {
        const foot = side * (0.12 + 0.035 * rand()),
          f = side * 0.095
        loft(skin, [
          [0.01, 0.047, 0.103, foot, f + 0.044],
          [0.088, 0.039, 0.04, foot, f],
          [0.27, 0.058, 0.059, foot, f - 0.016],
          [0.47, 0.054, 0.06, side * 0.113, f * 0.55],
          [0.66, 0.076, 0.084, side * 0.105, 0],
        ])
        loft(shorts, [
          [0.56, 0.1, 0.109, side * 0.107],
          [0.84, 0.107, 0.13, side * 0.097],
          [0.98, 0.083, 0.119, side * 0.085],
        ])
      }
    }
    loft(top, [
      [0.838, 0.211, 0.153],
      [1.03, 0.187, 0.127],
      [1.31, 0.208, 0.139],
      [1.407, 0.215, 0.102],
      [1.45, 0.085, 0.081],
    ])
    loft(skin, [
      [1.41, 0.069],
      [1.53, 0.064],
      [1.552, 0.078, 0.098, 0, 0.025],
      [1.64, 0.092, 0.11, 0, 0.01],
      [1.723, 0.083, 0.09],
      [1.75, 0.01],
    ])
    for (const s of [-1, 1]) {
      const elbow = s * (0.265 + rand() * 0.066),
        wrist = s * (0.205 + rand() * 0.072)
      const bent = rand() < 0.39
      loft(top, [
        [1.216, 0.073, 0.082, elbow * 0.86],
        [1.362, 0.077, 0.093, s * 0.193],
        [1.413, 0.035, 0.061, s * 0.18],
      ])
      loft(skin, [
        [bent ? 1.062 : 0.802, 0.026, 0.043, wrist, bent ? 0.32 : 0.135],
        [bent ? 1.101 : 0.904, 0.037, 0.044, wrist, bent ? 0.256 : 0.104],
        [1.019, 0.047, 0.056, elbow, 0.042],
        [1.25, 0.057, 0.066, elbow * 0.86],
      ])
    }
    const cap = rand() < 0.39
    const hair = cap ? pick(colors) : pick([0x43271a, 0x1c1718, 0x231b18, 0x886544])
    loft(hair, [
      [1.647, 0.103, 0.103, 0, -0.021],
      [1.711, 0.106, 0.118],
      [1.758, 0.083, 0.094],
      [1.786, 0.012],
    ])
    if (cap)
      loft(hair, [
        [1.674, 0.107, 0.088, 0, 0.094],
        [1.689, 0.108, 0.091, 0, 0.095],
      ])
  }
  for (let i = 0; i < 33; i++) {
    const u = -185 + i * 15 + rand() * 12
    if ((u > 233 && u < 310) || Math.abs(u + 45) < 17) continue
    const d = map.beach(u) - (rand() < 0.26 ? 6.9 : rand() * 2.6 + 0.1)
    person(...toWorld(u, d), -0.35 - rand(), false)
    if (rand() < 0.78) {
      person(...toWorld(u + 1.18, d - 0.52), -1.1 - rand(), false)
      if (rand() < 0.35) person(...toWorld(u - 0.18, d - 1.03), 0.64 - rand(), false)
    }
  }
  for (let i = 0; i < 73; i++) {
    const u = -171 + rand() * 533,
      d = map.beach(u) + 28 + rand() ** 2 * 114
    const [x, z] = toWorld(u, d)
    if ((u > 233 && u < 320) || map.distance(x, z) < 18) continue
    person(x, z, rand() * PI * 2, true)
    if (i % 3 === 0) person(x + 1.1, z + 0.94, rand() * PI * 2, true)
  }
  const crowds = [],
    shoppers = []
  for (const [i, [x, z, heading]] of map.streetPeople.entries()) {
    if (i < 42) {
      const model = detailed(i, false)
      model.position.set(x, 2.238, z)
      model.rotation.y = heading
      model.scale.setScalar(1 + 0.046 * sin(i * 42))
      map.lighting.shade(x, z, 0.87, 0.52)
      shoppers.push(model)
      scene.add(model)
      continue
    }
    person(x, z, heading, false, true)
    if (street.p.length > 15000) {
      crowds.push(street.add(scene, {}, false))
      street = new Batch()
    }
  }
  for (const [i, [x, z, a]] of map.queue.entries()) {
    const o = detailed(i, false)
    o.position.set(x, 2.239, z)
    o.rotation.y = a
    o.scale.setScalar(1 + sin(i * 4) * 0.032)
    shoppers.push(o)
    scene.add(o)
  }
  if (street.p.length) crowds.push(street.add(scene, {}, false))
  for (const group of crowds) group.userData.skipMirror = true
  // Walk in local +Z, swing opposite arms and legs and lift the returning foot.
  const walkers = []
  for (let j = 0; j < 26; j++) {
    street = new Batch()
    person(0, 0, 0, false, true)
    const walker = street.add(scene, {}, false)
    walker.userData.skipMirror = true
    walker.material.onBeforeCompile = (s) => {
      s.uniforms.elapsed = env.clock
      s.vertexShader =
        'uniform float elapsed;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        float h=position.y-2.238;
        float stride=elapsed*5.6 + modelMatrix[3].x*.025;
        float leg=1.-smoothstep(0.,.87,h);
        float arm=smoothstep(.19,.257,abs(position.x))*smoothstep(.72,.86,h)*(1.-smoothstep(.89,1.39,h));
        transformed.z+=sign(position.x)*((.32*sin(stride)-.1)*leg-arm*.185*sin(stride));
        transformed.y+=.10*leg*max(0.,sign(position.x)*cos(stride))+.024*sin(2.*stride);
      `,
        )
    }
    const close = detailed((j + Math.floor(j / 4)) % 4, true)
    close.scale.setScalar(1 + 0.035 * sin(j * 3.27))
    scene.add(close)
    walkers.push({ walker, close, start: j * 16.87, side: j % 2 ? 1 : -1 })
  }
  function lowDetail() {
    const still = shore.add(scene),
      bobbing = water.add(scene, {}, false)
    for (const mesh of [still, bobbing]) mesh.userData.skipMirror = true
    bobbing.material.onBeforeCompile = (s) => {
      s.uniforms.seconds = env.clock
      s.vertexShader =
        'uniform float seconds;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      transformed.y+=.08*sin(seconds*1.65+position.z*.34)+.056*sin(seconds*1.32+position.x*.14);`,
        )
    }
    return () => {
      still.visible = bobbing.visible = env.light.value > 0.52
    }
  }
  const stable = profile.persistent
  const smooth = MathUtils.smoothstep
  if (stable)
    for (const body of [...shoppers, ...strand.map((s) => s.body), ...walkers.map((w) => w.close)]) {
      body.show = stable(body, 5 + body.userData.bodyIndex, profile.name === 'phone' ? 16 : 23)
    }
  // Follow a continuous centreline around benches, trees and entrances.
  // Choose offsets once, so passage near a post never removes a pedestrian.
  const lanes = new Map()
  if (stable)
    for (const side of [-1, 1]) {
      const offsets = []
      const base = side > 0 ? 9.33 : -9.18
      let prior = 0
      for (let i = 0; i <= 440; i++) {
        const u = i - 163
        let best = Infinity,
          choice = prior
        for (let j = -4; j <= 7; j++) {
          const offset = j * 0.37 * side
          const score = Math.abs(offset) + Math.abs(prior - offset) * 0.55
          if (score >= best) continue
          if ([-0.45, 0, 0.45].some((x) => map.blocked(...avenue(u + x, center(u + x) + base + offset))))
            continue
          choice = offset
          best = score
        }
        offsets.push(base + choice)
        prior = choice
      }
      lanes.set(
        side,
        offsets.map((v, i) => ((offsets[i - 1] ?? v) + 2 * v + (offsets[i + 1] ?? v)) / 4),
      )
    }
  const contacts = detailedBeach && sandContacts(scene, map, profile.surfStep, strand.length)
  const updateBeach = !detailedBeach
    ? lowDetail()
    : (camera) => {
        for (const { body, floating, stride, start, inset } of strand) {
          let edge = 1
          if (stride) {
            const u = ((((start + 185 + stride * env.clock.value * pace) % 412) + 412) % 412) - 185
            edge = smooth(Math.min(u + 185, 227 - u), 0, 9)
            const [x, z] = toWorld(u, map.beach(u) - inset)
            body.position.set(x, inset * 0.122, z)
            body.rotation.y =
              Math.atan2(0.8, 0.6) -
              Math.atan((map.beach(u + 1) - map.beach(u - 1)) * 0.5) +
              (stride < 0 ? Math.PI : 0)
          }
          const d = body.position.distanceTo(camera.position)
          if (stable) body.show(d, 0.96, floating ? 125 : 93, edge * smooth(env.light.value, 0.21, 0.43))
          else body.visible = env.light.value > 0.32 && d < (floating ? 125 : 93) && d > 0.74
          if (!floating && body.visible) contacts.place(body, stride, d)
          if (floating && body.visible) {
            const p = body.position
            p.y =
              -1.389 +
              0.126 * sin(env.clock.value * 1.62 + p.x * 0.24) +
              0.047 * sin(env.clock.value * 2.19 + p.z * 0.46)
            body.rotation.z = 0.079 * sin(env.clock.value + p.z)
          }
        }
        contacts.flush()
      }
  return (camera) => {
    for (const group of crowds) group.visible = camera.position.y < 38 && env.light.value > 0.16
    for (const o of shoppers) {
      const d = o.position.distanceTo(camera.position)
      o.castShadow = profile.name === 'desktop' && d < 38
      if (stable) o.show(d, 1.1, profile.name === 'phone' ? 45 : 62, smooth(env.light.value, 0.04, 0.21))
      else o.visible = env.light.value > 0.16 && d < range + 5 && d > 0.65 && camera.position.y < 13
    }
    for (const { walker, close, start, side } of walkers) {
      const u = MathUtils.euclideanModulo(start + side * env.clock.value * 1.22, 440) - 163
      if (stable) {
        const lane = lanes.get(side),
          i = Math.floor(u + 163)
        const offset = MathUtils.lerp(lane[i], lane[i + 1], u + 163 - i)
        const [x, z] = avenue(u, center(u) + offset)
        close.position.set(x, 2.238, z)
        const d = close.position.distanceTo(camera.position)
        close.rotation.y =
          angle + (side * PI) / 2 - Math.atan((center(u + 1) - center(u - 1) + lane[i + 1] - lane[i]) / 2)
        close.castShadow = profile.name === 'desktop' && d < 38
        walker.visible = false
        close.show(
          d,
          0.97,
          86,
          smooth(Math.min(u + 163, 277 - u), 0, 12) * (1 - smooth(camera.position.y, 24, 37)),
        )
        continue
      }
      const [x, z] = avenue(u, center(u) + (side > 0 ? 9.33 : -9.18))
      const distance = Math.hypot(camera.position.x - x, camera.position.z - z)
      const visible = camera.position.y < 26 && distance < 96 && distance > 0.58 && !map.blocked(x, z)
      close.castShadow = profile.name === 'desktop' && distance < 38
      close.visible =
        visible && distance < (detailedBeach ? 65 : range) && camera.position.y < (detailedBeach ? 25 : 13)
      walker.visible = visible && !close.visible && !detailedBeach
      if (visible) {
        const body = close.visible ? close : walker
        body.position.set(x, close.visible ? 2.238 : 0, z)
        body.rotation.y = angle + (side * PI) / 2 - Math.atan((center(u + 1) - center(u - 1)) / 2)
      }
    }
    updateBeach(camera)
  }
}
