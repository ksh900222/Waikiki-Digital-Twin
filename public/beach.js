import { coconut } from './coconut.js'
import { env } from './environment.js'
import { local, center } from './avenue.js'
import { foliage } from './foliage.js'
import * as T from './three.module.min.js'
import { pick, rand, PI, cos, sin, hypot, paint, mesh, lambert, Batch } from './geometry.js'
import { toWorld } from './map.js'

function palmCrown(profile) {
  const leaf = paint(256, 512, (c) => {
    c.lineCap = 'round'
    for (let i = 1; i < 62; i++) {
      const t = i / 63
      for (const s of [-1, 1]) {
        const x = 128 + s * (0.73 + rand() * 0.27) * 112 * Math.pow(sin(t * PI), 0.58),
          y = 506 - 437 * t
        c.fillStyle = pick(['#9db643', '#8eb446', '#b2c955', '#7f9135', '#c6d754', '#75a234'])
        c.beginPath()
        c.moveTo(128, y)
        const tip = y - 54 - rand() * 46
        c.bezierCurveTo(128 + (x - 128) * 0.45, y - 13, x, y - 24, x, tip)
        c.bezierCurveTo(x - s * 4, y - 24, 128 + (x - 128) * 0.44, y - 21, 128, y - 4.8)
        c.fill()
      }
    }
    c.strokeStyle = '#ac9c49'
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(128, 512)
    c.lineTo(128, 1)
    c.stroke()
  })
  const crown = new Batch()
  for (let i = 0; i < profile.fronds; i++) {
    const a = i * 2.4,
      m = i / profile.fronds,
      r = 3.5 + rand() * 1.6 - m ** 4 * 2
    for (let j = 0; j <= profile.segments; j++) {
      const t = j / profile.segments,
        l = r * t
      for (const s of [-1, 1]) {
        const w = 0.72 * s * (1 - m * 0.28)
        const k = crown.p.length / 3
        crown.point(
          l * cos(a) - w * sin(a),
          t * (1.9 + 5.5 * m) - t * t * (5.15 - m * 0.85) + w * sin(t * 3.2 + i * 1.8) * 0.41,
          l * sin(a) + w * cos(a),
          i < 6 ? 0x789274 : 0xb8db96,
          (s + 1) / 2,
          t,
        )
        if (j && s > 0) crown.idx.push(k - 3, k - 2, k, k - 3, k, k - 1)
      }
    }
  }
  const g = crown.geometry()
  g.material = lambert({ map: leaf, alphaTest: 0.47, vertexColors: true })
  g.material.onBeforeCompile = (s) => {
    s.uniforms.clock = env.clock
    s.vertexShader =
      'uniform float clock;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float gust=sin(clock*.97+dot(origin.xz,vec2(.065,.12)));
      float bend=uv.y*uv.y;
      transformed.y+=bend*(.13*gust+.068*sin(clock*1.95+position.z*1.8));
      transformed.x+=bend*.15*gust;
    `,
      )
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      outgoingLight+=diffuseColor.rgb*.095;
      #include <opaque_fragment>`,
    )
  }
  g.distance = 975
  g.name = 'Coconut palms'
  g.material.shadowSide = T.DoubleSide
  return g
}

export function vegetation(map, kit, assets, profile) {
  const { put, beam } = kit
  const crown = palmCrown(profile),
    bough = foliage(profile)
  const near = !kit.palmCrown && profile.name === 'desktop' ? coconut() : null
  const distant = crown.clone()
  distant.material = crown.material
  // BufferGeometry.clone shares userData. Only paired crowns should disappear up close.
  distant.userData = { ...crown.userData, palmLOD: 'far' }
  distant.distance = 975
  bough.distance = profile.trees
  bough.name = 'Leaf sprays'
  const trunk = new T.CylinderGeometry(0.13, 0.23, 1, profile.name === 'desktop' ? 18 : 8)
  trunk.distance = 975
  assets.bark.repeat.y = assets.barkNormal.repeat.y = 3.9
  trunk.material = new T.MeshStandardMaterial({
    map: assets.bark,
    normalMap: assets.barkNormal,
    normalScale: new T.Vector2(0.8, 0.8),
    roughness: 0.88,
  })
  const spots = []
  function plant(x, z, palm = true, h = 7 + rand() * 8, custom = false) {
    const [u, v] = local(x, z)
    if (!custom && map.inRoyalCourt?.(x,z)) return
    if (!custom && (map.managedCoast?.(u, v) || map.royalBeach?.(x, z))) return
    if (!custom && map.beachFurniture && u > 16 && u < 310 && v > 32) return
    if (!custom && map.openGround && u > -32 && u <= 16 && v > 95 && v < 134) return
    if (!custom && !map.clearOfRoad(x, z)) return
    if (!custom && u > -290 && u < 305 && Math.abs(v - center(u)) < 17) return
    if (x > 7 && x < 24 && z < -33 && z > -49) return
    if (
      (!custom && map.blocked(x, z)) ||
      map.distance(x, z) > -6 ||
      spots.some(([a, b]) => hypot(a - x, b - z) < 3.1)
    )
      return
    spots.push([x, z])
    // Adjust the rendered trunk after spacing and before lighting, preserving the seed sequence.
    if (map.treeZ) z = map.treeZ(x, z)
    map.lighting.shade(x, z, palm ? 2.15 : 5, 0.53)
    map.lighting.shade(x, z, 0.95, 0.84)
    const g = map.floor(x, z) - 0.1
    const dx = rand() * 2.9 - 1.45,
      dz = rand() * 2.9 - 1.45
    if (palm) {
      const q = h * 0.46
      beam([x, g, z], [x + dx * 0.78, g + q + 0.1, z + dz * 0.78], 1.2, 0xd8c7a8, trunk)
      beam([x + dx * 0.78, g + q - 0.1, z + dz * 0.78], [x + dx, g + h, z + dz], 0.93, 0xeed4ac, trunk)
      if (custom && map.groveLights && u > -241 && u < -210 && v > 20 && v < 82) {
        map.groveLights(beam, [x, g, z], [x + dx * .78, g + q, z + dz * .78], [x + dx, g + h, z + dz])
      }
      const size = 0.78 + rand() * 0.45
      const detail = near && u > -69 && u < 50 && Math.abs(v) < 24
      const args = [x + dx, g + h, z + dz, size, size, size, 0xffffff, rand() * 6, 0.15 * rand()]
      // Island crowns include a complete spine at every distance. The
      // comparison scene retains its separate near, far and hub meshes.
      if (kit.palmCrown) return put(kit.palmCrown, ...args)
      if (detail) put(near, ...args)
      put(detail ? distant : crown, ...args)
      put('orb', x + dx, g + h - 0.2, z + dz, 0.79, 1.07, 0.79, 0x574525)
    } else {
      beam([x, g, z], [x, g + h * 0.56, z], 1.31, 0xafa28c, trunk)
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4,
          r = rand() * h * 0.32
        const xx = x + r * cos(a),
          zz = z + r * sin(a)
        if (j < 4) beam([x, g + h * 0.32, z], [xx, g + h * 0.68, zz], 0.27, 0x67503b)
        const top = g + h * (0.65 + 0.24 * rand()),
          color = pick([0x657d34, 0x3c692f, 0x758a34, 0x39652b, 0x859d41])
        const close = hypot(x, z) < 740
        const size = close ? 0.51 : 0.76
        put('orb', xx, top, zz, h * size, h * size * 0.76, h * size, color, a, 0, 0, 950)
        if (close && j % 2 === 0)
          put(bough, xx, top - h * 0.13, zz, h * 0.69, h * 0.59, h * 0.69, 0x88b448, a)
      }
    }
  }
  for (const tree of map.streetTrees) plant(...tree, true)
  for (let u = -294; u < 510; u += 5 + rand() * 9) {
    const v = map.beach(u)
    plant(...toWorld(u, v - 16 - rand() * 6), true, 8 + rand() * 9)
    if (rand() < 0.73) plant(...toWorld(u, v - 25 - rand() * 10), rand() < 0.39, 5 + rand() * 8)
  }
  for (const [w, points, name] of map.roads) {
    if (w < 7) continue
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [a, b] = points[i],
        l = hypot(a - x, b - z)
      const main = name === 'Kalākaua Avenue'
      for (const s of [-1, 1])
        for (let t = 5; t < l; t += main ? 11 : 23) {
          const r = (w / 2 + (main ? 2.4 : 1.35)) * s
          plant(
            x + ((a - x) * t - (b - z) * r) / l,
            z + ((b - z) * t + (a - x) * r) / l,
            main || rand() < 0.22,
            6 + rand() * 7,
          )
        }
    }
  }
  for (const [x, z, p] of map.trees) plant(x, z, p, 5 + rand() * 8)
  for (let i = 0; i < 750; i++) {
    const x = rand() * 1200 - 510,
      z = x - 732 - rand() * 350
    if (z > -1100 && z < x * 0.93 - 778) {
      const h = 5 + rand() * 10
      put('orb', x, h * 0.5 + 1, z, h * 1.5, h, h * 1.5, pick([0x617f39, 0x527c39, 0x678736]))
    }
  }
  for (let i = 0; i < 120; i++) plant(-300 + rand() * 213, -99 + rand() * 130, rand() < 0.36, 6 + rand() * 7)
  for (let i = 0; i < 90; i++) plant(110 + rand() * 180, 115 + rand() * 215, rand() < 0.44, 7 + rand() * 8)
  if (map.maliaPalm) plant(...map.maliaPalm, true)
  // Tree line along the park at the foot of Diamond Head.
  const canopy = new T.IcosahedronGeometry(0.5, 0)
  canopy.name = 'Distant tree cover'
  canopy.material = lambert()
  canopy.material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 grove;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n grove=(instanceMatrix*vec4(position,1.)).xyz;',
      )
    s.fragmentShader =
      'varying vec3 grove;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec3 grain=floor(grove*.7);
      float twig=fract(sin(dot(grain,vec3(25.47,43.19,1.99)))*915.74);
      outgoingLight*=.36+twig*.55+.23*sin(grove.x*.61+grove.z*.37);
      #include <opaque_fragment>`,
      )
  }
  for (let i = 0; i < 1550; i++) {
    const x = 465 + rand() * 850,
      z = 560 + rand() * 775
    const h = 5 + rand() * 13
    if (map.distance(x, z) < -45)
      put(canopy, x, h * 0.37, z, h * 1.48, h, h * 1.42, pick([0x425a29, 0x35461e, 0x56672d]), 0, 0, 0, 1700)
  }
  plant(17, -85, false, 19)
  plant(13, 65, false, 15)
}

export function beach(scene, map, kit, profile) {
  const { put, beam } = kit
  const canopies = new Batch()
  function shade(x, z, color, angle) {
    const y = map.floor(x, z)
    map.lighting.shade(x, z, 2.7, 0.57)
    put('pole', x, y + 1.19, z, 0.064, 2.38, 0.064, 0xb48452, 0, 0, 0, 640)
    put('ball', x, y + 2.49, z, 0.17, 0.19, 0.17, color)
    const count = profile.name === 'phone' ? 12 : 24
    const panel = count / 12
    const p = (j, r, h) => {
      const a = angle + (j * 2 * PI) / count
      return [x + r * cos(a), y + h, z + r * sin(a)]
    }
    for (let i = 0; i < count; i++) {
      const c = Math.floor(i / panel) % 2 || color === 0xd9ae7d ? color : 0xfff5e4
      const sag = (j) => (j % panel === 0 ? 0 : 0.059)
      const edge = (j) => p(j, 1.59, 1.97 - sag(j))
      const middle = (j) => p(j, 0.79, 2.34 - 0.47 * sag(j))
      const hem = (j) => p(j, 1.59, 1.86 - 1.55 * sag(j))
      canopies.quad(edge(i), edge(i + 1), middle(i + 1), middle(i), c)
      canopies.quad(middle(i), middle(i + 1), p(i + 1, 0.04, 2.48), p(i, 0.04, 2.48), c)
      canopies.quad(edge(i), hem(i), hem(i + 1), edge(i + 1), c)
      if (i % panel === 0 && profile.name !== 'phone')
        beam(p(i, 0.015, 2.445), p(i, 1.58, 1.93), 0.026, 0x9e805d, 'box')
    }
    for (const s of [-1, 1]) {
      const pt = (d, h, w = 0) => [
        x + (s * 0.56 + w) * cos(angle) + d * sin(angle),
        y + h,
        z - (s * 0.56 + w) * sin(angle) + d * cos(angle),
      ]
      const base = pt(0.56, 0)
      map.lighting.shade(base[0], base[2], 1.28, 0.75)
      const fabric = color === 0xd9ae7d ? 0xfff9e6 : color
      put('box', ...pt(0.81, 0.315), 0.68, 0.082, 1.49, fabric, angle)
      put('box', ...pt(-0.29, 0.61), 0.68, 0.082, 0.93, fabric, angle, 0.61)
      put('box', ...pt(-0.52, 0.846), 0.56, 0.12, 0.211, 0xfbf5e4, angle, 0.61)
      for (const w of [-0.35, 0.35]) {
        put('box', ...pt(0.81, 0.286, w), 0.041, 0.074, 1.57, 0xe5dcc5, angle)
        put('box', ...pt(-0.3, 0.597, w), 0.041, 0.068, 0.94, 0xe5dcc5, angle, 0.61)
        for (const d of [0.14, 1.34])
          beam(pt(d, 0.29, w), pt(d + (d > 0.5 ? 0.12 : -0.12), -0.42, w), 0.056, 0xdecdb1, 'box')
      }
    }
  }
  for (let u = -188; u < 388; u += 3.9 + rand() * 1.65) {
    if (rand() < 0.085 || (u > 90 && u < 151) || (u > 221 && u < 273)) continue
    const d = map.beach(u) - 9.2 - rand() * 3
    const [x, z] = toWorld(u, d)
    if (map.blocked(x, z) || (map.beachFurniture && !map.beachFurniture(x, z))) continue
    const angle = Math.atan2(map.beach(u + 3) - map.beach(u - 3), 6)
    const hue =
      u < -144
        ? 0xe6436d
        : u < -96
          ? 0xd9ae7d
          : u < -32
            ? 0x1168b0
            : u < 74
              ? 0x3f99b3
              : u < 214
                ? 0xf1b33a
                : 0xe95c40
    const turn = -0.64 - angle + rand() * 0.19
    shade(x, z, hue, turn)
    if (u < -34 || (u > 170 && u < 220)) {
      const [a, b] = toWorld(u + 1.4, d - 5.1)
      if (!map.blocked(a, b) && !map.royalBeach?.(a, b)) shade(a, b, hue, turn)
    }
  }
  canopies.add(scene)
  for (const [x, z, a] of [
    [-188, 50, 0],
    [-38, 76, -0.32],
    [58, 123, -0.55],
    [145, 184, -0.78],
    [225, 255, -0.83],
  ]) {
    for (let i = -3; i <= 3; i++) {
      const color = pick([0xf4e9d0, 0xf78e36, 0xef5160, 0x2f9ca4, 0xf8c833])
      if (map.royalBeach?.(x, z)) continue
      put(
        'ball',
        x + i * 0.49 * cos(a),
        map.floor(x, z) + 1.31,
        z - i * 0.49 * sin(a),
        0.51,
        2.65,
        0.15,
        color,
        a,
        0.26,
        i * 0.062,
      )
    }
  }
  for (const segment of [
    [
      [-283, 41],
      [-289, 93],
      [-281, 114],
      [-259, 134],
    ],
    [
      [184, 228],
      [170, 266],
      [184, 289],
    ],
    [
      [287, 416],
      [247, 435],
      [193, 304],
    ],
  ]) {
    for (let i = 1; i < segment.length; i++) {
      const [x, z] = segment[i - 1],
        [a, b] = segment[i],
        length = hypot(x - a, z - b)
      for (let d = 0; d < length; d += 0.31) {
        put(
          'orb',
          x + ((a - x) * d) / length + rand() * 4 - 2,
          rand() * 0.84,
          z + ((b - z) * d) / length + rand() * 4 - 2,
          1 + rand() * 2,
          1 + rand(),
          1 + rand() * 2,
          pick([0x575652, 0x6c5d52, 0x383f43, 0x807367]),
          rand() * 5,
          0,
          0,
          980,
        )
      }
    }
  }
  for (const [x, z, angle] of [
    [-94, 57, -0.3],
    [156, 185, -0.88],
    [258, 301, -1.1],
  ]) {
    const g = map.floor(x, z)
    map.lighting.lamp(x, g + 3, z, 11)
    for (const s of [-1, 1])
      for (const k of [-1, 1]) put('pole', x + s * 0.94, g + 1, z + k * 0.94, 0.15, 2.16, 0.15, 0xf4e3bf)
    put('box', x, g + 2, z, 3.25, 0.26, 3.15, 0xe8d5b9, angle)
    put('box', x, g + 2.67, z, 2.64, 1.15, 2.51, 0xf8ead4, angle)
    put('box', x, g + 3.59, z, 2.57, 0.74, 2.44, 0x477381, angle)
    put('box', x, g + 4.04, z, 3.14, 0.23, 3.11, 0xf9f6e8, angle)
    put('pole', x, g + 5, z, 0.063, 2.1, 0.063, 0xeae4cc)
    put('box', x + 0.42, g + 5.71, z, 0.84, 0.46, 0.04, 0xfa6534)
  }
}

export function sails(scene) {
  const boats = []
  for (const [x, z, a, size, hue] of [
    [-59, 205, -1.01, 1.26, 0xf55134],
    [28, 206, -1.24, 1, 0x1779b0],
    [185, 374, 0.22, 1.2, 0xefa62c],
    [-240, 347, -0.4, 0.93, 0x12a89b],
    [-461, 260, -0.6, 1.4, 0xe06522],
    [58, 514, 0.2, 1.35, 0xdb5f31],
  ]) {
    const boat = new T.Group(),
      sail = new Batch()
    for (let i = 0; i < 7; i++) {
      const point = (j, k) => [k * (1 - j / 7) * 5, 1.55 + j * 1.72, k * 0.24 * sin(j * 0.48)]
      for (const s of [-0.78, 1])
        sail.quad(
          point(i, 0),
          point(i, s),
          point(i + 1, s),
          point(i + 1, 0),
          i === 1 || i === 4 || i === 6 ? hue : i === 5 ? 0xffbf3b : 0xfff9e9,
        )
    }
    sail.add(boat)
    for (const s of [-1, 1]) {
      const hull = mesh(boat, new T.SphereGeometry(1, 16, 6), lambert({ color: 0xfff9ed }))
      hull.scale.set(6, 0.75, 0.57)
      hull.position.set(0, 0.36, s * 1.84)
    }
    mesh(boat, new T.BoxGeometry(8, 0.22, 3.7), lambert({ color: 0xc8aa81 })).position.y = 0.91
    mesh(boat, new T.CylinderGeometry(0.07, 0.1, 14, 6), lambert({ color: 0x524e45 })).position.y = 7
    scene.add(boat)
    boat.scale.setScalar(size)
    boat.rotation.y = a
    boat.position.set(x, 0, z)
    boats.push(boat)
  }
  return (t) =>
    boats.forEach((b, i) => {
      b.rotation.x = 0.065 * sin(t + i)
      b.position.y = 0.14 * sin(1.5 * t + i)
    })
}
