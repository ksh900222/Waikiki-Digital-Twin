import { oldBay } from './centerPlan.js'
import { hyattBay } from './hyattCorner.js'
import { maliaBay } from './royal358.js'
import { replacedBay } from './kaiolu.js'
import { cooperBay } from './cooper.js'
import { marineBay } from './marineSurf.js'
import { gableBay } from './royalDining.js'
import { avenueBay } from './royal345.js'
import { emptyBay } from './seaside333.js'
import { hallBay } from './foodHall.js'
import { regencyBay } from './beachWest.js'
import { kaiulaniBay } from './kaiulani151.js'
import { lunchBay } from './plateLunch.js'
import { courtyardFinish } from './courtyard.js'
import { local } from '../avenue.js'
import { PRINCESS, HYATT, OFFICE, BANDS, SCREEN, SLAB, OUTRIGGER, AINAHAU, ARCADE } from './design.js'
import * as T from '../three.module.min.js'
import { env } from '../environment.js'
const { sin, cos, PI } = Math
const cube = new T.BoxGeometry(),
  tube = new T.CylinderGeometry(0.5, 0.5, 1, 12)
const leaf = new T.SphereGeometry(0.5, 7, 4)
const finish = new T.MeshLambertMaterial()
finish.onBeforeCompile = (s) => {
  s.uniforms.daySky = env.light
  s.vertexShader =
    'varying vec3 cityP;\n' +
    s.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\ncityP=(instanceMatrix*vec4(position,1.)).xyz;',
    )
  s.fragmentShader =
    'uniform float daySky; varying vec3 cityP;\n' +
    s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    float dirt=fract(sin(dot(floor(cityP*27.),vec3(43.74,57.12,2.913)))*737.34);
    outgoingLight*=1.+.12*(dirt-.5)*(1.-smoothstep(6.,18.,length(vViewPosition)));
    if(diffuseColor.r>.994 && diffuseColor.b<.49 && diffuseColor.g>.58){
      outgoingLight+=diffuseColor.rgb*(1.7-.55*daySky);
    }
    #include <opaque_fragment>`,
    )
}
courtyardFinish(finish)
const dummy = new T.Object3D(),
  color = new T.Color()
const stone = 0xe3dac6,
  bronze = 0x544739,
  oak = 0x9d6844,
  iron = 0x424842,
  cream = 0xf5ecdc
const foliage = [0x668030, 0x325940, 0x94a439, 0x3d732d, 0x537533]
const pots = [0x97715b, 0x5e4946, 0x96735a, 0x526562, 0x664434]
const shade = [0x285654, 0x915839, 0x683e30, 0xd2b582, 0x274956]
const glass = [0x324955, 0x44595b, 0x556774, 0x354455, 0x465553, 0x52696b, 0x335056]

// Group by geometry, then by feature. Keep a single packed instance buffer
// per shape in each tile. Changing the LOD never rebuilds the source arrays.
export function buildTile(scene, map, assets, rows, compact) {
  // A tall hotel facade may straddle the entire viewport. Cull its rails,
  // chairs and plants in smaller runs without shortening sight distances.
  const partBounds = new T.Sphere()
  const release = []
  const batches = new Map(),
    features = []
  let chunk, cx, cz, a, seed
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  function at(x, z) {
    return [cx + x * cos(a) + z * sin(a), cz - x * sin(a) + z * cos(a)]
  }
  function group(range, top = 8, radius = 5) {
    chunk = {
      range,
      top,
      radius,
      x: cx,
      z: cz,
      parts: new Map(),
      sphere: new T.Sphere(new T.Vector3(cx, top / 2, cz), Math.hypot(radius, top / 2) + 3),
    }
    features.push(chunk)
  }
  function part(g, x, y, z, w, h, d, col, turn = 0, tilt = 0, roll = 0) {
    if (!batches.has(g)) batches.set(g, { g, src: [], count: 0 })
    const b = batches.get(g)
    if (!chunk.parts.has(b)) chunk.parts.set(b, [])
    const runs = chunk.parts.get(b)
    let run = runs.at(-1)
    if (!run || (compact && run.count === 24)) {
      run = { start: b.src.length / 19, count: 0, bounds: compact ? new T.Sphere() : null }
      runs.push(run)
    }
    run.count++
    const [u, v] = at(x, z)
    dummy.position.set(u, y, v)
    dummy.rotation.set(tilt, a + turn, roll, 'YXZ')
    dummy.scale.set(w, h, d)
    dummy.updateMatrix()
    if (run.bounds) {
      if (!g.boundingSphere) g.computeBoundingSphere()
      run.bounds.union(partBounds.copy(g.boundingSphere).applyMatrix4(dummy.matrix))
    }
    color.set(col)
    b.src.push(...dummy.matrix.elements, color.r, color.g, color.b)
  }
  const box = (...args) => part(cube, ...args)
  function planter(x, y, z, size) {
    const w = 0.56 * size,
      h = 0.53 * size
    const col = pots[Math.floor(rand() * pots.length)]
    part(assets.ceramic, x, y, z, w * 1.16, h * 1.095, w * 1.16, col)
    part(tube, x, y + h + 0.044, z, w * 0.88, 0.015, w * 0.88, 0x382922)
    for (let i = 0; i < 13; i++) {
      const theta = i * 2.4,
        l = (0.4 + rand() * 0.64) * size
      const lean = 0.28 + i * 0.081
      const radius = l * 0.38 * sin(lean)
      part(
        leaf,
        x + radius * sin(theta),
        y + h + l * 0.35 * cos(lean),
        z + radius * cos(theta),
        size * 0.123,
        l,
        0.041,
        foliage[i % 5],
        theta,
        lean,
        rand() * 0.17,
      )
    }
    for (let j = 0; j < 3; j++)
      part(
        leaf,
        x + 0.15 * sin(j * 2),
        y + h + size * (0.43 + rand() * 0.28),
        z + 0.17 * cos(j * 2),
        0.095,
        0.23,
        0.084,
        j ? 0xbc4837 : 0xe79548,
        j * 2,
        0.21,
      )
  }
  function wall(w, span, h, n, classic, style, kind) {
    // The two courtyard walls have continuous, permanently resident scalloped slabs.
    const [u, v] = local(cx, cz)
    if (kind === SLAB && h === 55 && u > -95 && u < -52 && v > 110 && v < 125) return
    if (kind === AINAHAU && u > 54 && u < 57 && v < -31 && v > -102) return
    if (kind === PRINCESS && Math.abs(v + 65.73) < 0.25 && u > 59 && u < 126) return
    const dy = (h - 4.1) / (n - 1),
      width = w * span
    if (dy < 1.5) return
    const trim =
      classic === 2
        ? 0xf4a38c
        : classic
          ? cream
          : [0xe4dbcb, 0xf5f0e7, 0xc7c4ba, 0xe8dfd3, 0xddd7cf, 0xf6e5ce, 0xd8cebe][style]
    const metal = style % 2 ? 0x4a5152 : 0xeae8dc
    const start = 6.1
    // Slender frames on office towers, continuous ribbon windows on the
    // hotel wings and deep reveals for the square punched openings.
    if (!classic && [OFFICE, BANDS, SCREEN, ARCADE].includes(kind)) {
      group(151, h + 2, width * 0.56 + 2)
      const office = kind === OFFICE,
        screen = kind === SCREEN,
        arcade = kind === ARCADE
      const color = office ? 0x414d50 : trim
      for (let j = 0; j < n - 1; j++) {
        const y = start + j * dy
        box(0, y + 0.1, 0.11, width, office ? 0.103 : 0.219, office ? 0.27 : 0.54, color)
        if (!office) box(0, y + dy * 0.91, 0.218, width, 0.102, screen ? 0.77 : 0.46, trim)
        if (kind === BANDS) box(0, y + dy * 0.146, 0.107, width, dy * 0.316, 0.39, trim)
        if (arcade) {
          box(0, y + 0.32, 0.56, width, 0.31, 1.22, 0xc8af89)
          box(0, y + 0.21, 1.16, width, 0.12, 0.18, oak)
        }
      }
      for (let col = 0; col < span; col++) {
        const x = (col - span * 0.5) * w
        if (!office)
          box(
            x,
            4.05 + h / 2,
            0.2,
            screen ? w * 0.257 : arcade ? 0.42 : 0.145,
            h - 4.1,
            screen ? 0.99 : 0.62,
            trim,
          )
        else
          for (let i = 0; i < 3; i++) box(x + (i * w) / 3, 4.05 + h / 2, 0.091, 0.058, h - 4.1, 0.19, color)
      }
      return
    }
    if (kind === PRINCESS) {
      // Bowed white balcony fascias on the pool-facing Princess wing.
      group(155, h + 2, width * 0.57 + 3)
      for (let j = 0; j < n - 1; j++)
        for (let i = 0; i < span; i++) {
          const x = (i - (span - 1) * 0.5) * w,
            y = start + j * dy
          box(x, y + 0.021, 0.67, w, 0.155, 1.38, 0xfffaf0)
          box(x - w * 0.5, y + dy * 0.49, 0.45, 0.123, dy, 0.986, 0xf7f6ed)
          const z = (t) => 1.28 + 0.393 * (1 - 4 * t * t)
          for (let k = 0; k < 6; k++) {
            const t = k / 6 - 0.5,
              dx = w / 6,
              dz = z(t + 1 / 6) - z(t)
            const a = -Math.atan2(dz, dx),
              len = Math.hypot(dx, dz) + 0.021
            const u = x + (t + 1 / 12) * w,
              v = z(t + 1 / 12)
            box(u, y + 0.044, v - 0.19, len, 0.24, 0.487, 0xfaf9f5, a)
            box(u, y + 0.711, v - 0.031, len, 0.801, 0.024, 0x68afbc, a)
            box(u, y + 1.138, v, len, 0.052, 0.075, 0xefeee9, a)
            box(u, y + 0.27, v, len, 0.04, 0.056, 0xeeeae2, a)
            box(x + t * w, y + 0.69, z(t), 0.038, 0.89, 0.046, 0xfdfbf2)
          }
          if (rand() > 0.36) {
            box(x - 0.98, y + 0.57, 0.758, 0.585, 0.067, 0.474, cream)
            box(x - 0.98, y + 0.824, 0.529, 0.585, 0.46, 0.05, cream)
            box(x - 0.98, y + 0.337, 0.758, 0.067, 0.49, 0.074, iron)
            part(tube, x, y + 0.747, 0.806, 0.598, 0.044, 0.598, bronze)
            part(tube, x, y + 0.419, 0.806, 0.071, 0.627, 0.071, cream)
          }
        }
      return
    }
    if (kind === HYATT || kind === AINAHAU || kind === SLAB || kind === OUTRIGGER) {
      const hyatt = kind === HYATT,
        solid = kind === SLAB
      const white = hyatt ? 0xf2d5a9 : kind === OUTRIGGER ? 0xebe0c8 : 0xfffdf7
      const reach = hyatt ? 1.56 : solid ? 1.24 : 1.38
      group(182, 2 + h, width * 0.55 + 3)
      for (let col = 0; col < span; col++) {
        const x = (col - span * 0.5) * w
        box(
          x,
          4.05 + h / 2,
          reach * 0.48,
          hyatt ? 0.426 : solid ? 0.094 : 0.209,
          h - 4.1,
          reach * 1.133,
          white,
        )
        if (hyatt)
          for (let i = -2; i <= 2; i++)
            box(x + i * 0.082, 4.05 + h / 2, 1.662, 0.042, h - 4.1, 0.064, 0xffe2b4)
      }
      for (let j = 0; j < n - 1; j++) {
        const y = start + j * dy
        box(0, y + 0.07, reach * 0.48, width, 0.23, reach * 1.166, white)
        box(0, y + 1.166, reach, width, 0.063, 0.081, hyatt ? bronze : cream)
        if (solid || kind === OUTRIGGER) box(0, y + 0.53, reach, width, solid ? 0.982 : 0.68, 0.139, white)
        else box(0, y + 0.296, reach, width, 0.047, 0.067, hyatt ? bronze : cream)
        if (kind === AINAHAU && j < 3) box(0, y + 0.7, reach, width, 1.236, 0.32, white)
      }
      if (!solid) {
        group(98, h + 2, width * 0.54 + 3)
        for (let i = 0; i < span; i++)
          for (let j = 0; j < Math.min(20, n - 1); j++) {
            const x = (i - span * 0.5) * w,
              y = start + j * dy
            for (let k = 0; k < 8; k++)
              box(
                x + (k * w) / 8,
                y + 0.719,
                reach,
                k % 4 ? 0.027 : 0.069,
                0.903,
                0.044,
                hyatt ? bronze : cream,
              )
            if (rand() > 0.73) planter(x + w * 0.66, y + 0.17, 0.794, 0.43)
          }
      }
      return
    }
    group(125, 2 + h, width * 0.53 + 2)
    for (let j = 0; j < n - 1; j++) {
      const y = start + j * dy
      if (classic) {
        box(0, y + 0.13, 0.39, width, 0.24, 0.27, trim)
        box(0, y + dy - 0.11, 0.27, width, 0.095, 0.41, cream)
      } else {
        box(0, y + 0.02, 0.734, width, 0.18, 1.136, trim)
        box(0, y - 0.084, 1.18, width, 0.052, 0.178, 0x776e5d)
        box(0, y + 1.13, 1.215, width, 0.054, 0.076, metal)
      }
    }
    box(0, h + 2.1, 0.34, width, 0.22, classic ? 0.91 : 1.6, trim)
    if (!classic)
      for (let col = 0; col < span; col++)
        box((col - span * 0.5) * w, 4.05 + h / 2, 0.46, 0.133, h - 4.1, 1.09, trim)
    group(70, h + 2, width * 0.53 + 2)
    for (let j = 0; j < Math.min(14, n - 1); j++) {
      const y = start + j * dy
      if (!classic) box(0, y + 0.23, 1.21, width, 0.042, 0.049, metal)
      for (let col = 0; col < span; col++) {
        const x = (col - (span - 1) * 0.5) * w
        if (classic) {
          box(x, y + dy * 0.5, 0.18, w * 0.61, dy * 0.76, 0.15, glass[style])
          for (const s of [-1, 1]) box(x + s * w * 0.314, y + dy * 0.5, 0.24, 0.11, dy * 0.83, 0.26, trim)
          for (const f of [0.13, 0.57, 0.86]) box(x, y + dy * f, 0.31, w * 0.68, 0.092, 0.16, cream)
          box(x, y + dy * 0.5, 0.31, 0.068, dy * 0.75, 0.087, cream)
          box(x, y + 0.27, 0.37, w * 0.74, 0.12, 0.51, trim)
        } else {
          for (let i = 0; i < 9; i++)
            box(x + (i / 9 - 0.5) * w, y + 0.665, 1.21, i % 3 ? 0.024 : 0.054, 0.933, 0.035, metal)
          if (rand() > 0.69) {
            box(x - 0.73, y + 0.48, 0.68, 0.59, 0.07, 0.46, oak)
            box(x - 0.73, y + 0.746, 0.457, 0.59, 0.5, 0.05, oak)
            for (const sign of [-1, 1]) box(x - 0.73 + sign * 0.23, y + 0.3, 0.71, 0.057, 0.4, 0.36, bronze)
          }
        }
      }
    }
  }
  function shop(w, h) {
    const width = w - 0.55,
      top = 1.97 + h
    group(81, top + 1, w * 0.57 + 1)
    const shopWindow = rand() > 0.38
    if (shopWindow) {
      // Register anonymous bays for the lifetime of this streamed block.
      const pos = (x, y, z) => {
        const [px, pz] = at(x, z)
        return [px, y, pz]
      }
      const tile = Math.floor(Math.abs(Math.sin(cx * 18.946 + cz * 87.215) * 910.132)) % 6
      if (width > 1.7 && assets.showrooms)
        release.push(assets.showrooms.open({ pos, box }, 0, 3.88, 0.235, width, 2.81, '', tile, 0))
      else box(0, 3.88, 0.215, width, 2.81, 0.04, glass[tile])
      box(0, 5.287, 0.38, width, 0.145, 0.49, oak)
      box(0, 5.18, 0.43, width - 0.08, 0.02, 0.067, 0xffd695)
      for (const sign of [-1, 1]) box(0.5 * sign * width, 3.88, 0.308, 0.167, 2.95, 0.41, stone)
    }
    const spacing = width / Math.ceil(width / 2.25)
    for (let i = 0; i < Math.ceil(width / 2.25); i++) {
      const x = (i + 0.5) * spacing - width * 0.5
      if (!shopWindow) box(x, 3.88, 0.145, spacing - 0.045, 2.91, 0.14, glass[Math.floor(rand() * 7)])
      box(x - spacing / 2, 3.88, 0.29, 0.079, 2.99, 0.2, bronze)
      box(x, 4.92, 0.29, spacing, 0.071, 0.118, bronze)
      if (i % 2 === 1) box(x, 3.88, 0.23, 0.045, 2.86, 0.063, bronze)
    }
    box(0, top - 0.39, 0.25, width, 0.38, 0.44, stone)
    box(0, 2.4, 0.26, width, 0.23, 0.44, bronze)
    group(37, top + 1, w * 0.57 + 1)

    const trim = shade[Math.floor(rand() * shade.length)]
    {
      const style = Math.floor(rand() * 6)
      if (style === 0) {
        for (let j = 0; j < Math.floor(width / 0.19); j++)
          box(-width / 2 + 0.12 + j * 0.19, top - 0.67, 0.445, 0.078, 0.83, 0.187, oak)
      } else if (style === 1) {
        const slats = Math.ceil(width / 0.37)
        for (let j = 0; j < slats; j++) {
          const x = ((j + 0.5) / slats - 0.5) * width,
            c = j % 2 ? trim : cream
          box(x, top - 0.398, 0.865, width / slats, 0.056, 1.209, c, 0, 0.255)
          box(x, top - 0.678, 1.445, width / slats, 0.249, 0.051, c)
        }
      } else if (style === 2 && width > 4) {
        for (const side of [-1, 1]) {
          const x = side * (width / 2 - 0.404)
          for (let j = -2; j <= 2; j++) box(x + j * 0.129, 3.78, 0.48, 0.086, 3.02, 0.183, bronze)
          box(x, 3.944, 0.591, 0.29, 0.555, 0.157, 0xffde99)
        }
      } else if (style === 3) {
        box(0, top - 0.18, 0.91, width + 0.08, 0.074, 1.31, 0x799295)
        for (let i = -1; i <= 1; i++) box(i * width * 0.37, top - 0.21, 0.91, 0.067, 0.13, 1.346, iron)
      }
    }
    if (w > 4.8 && rand() > 0.5) {
      const x = (w / 2 - 0.59) * (rand() > 0.5 ? 1 : -1)
      const [u, v] = at(x, 0.843)
      if (!map.blocked(u, v) && map.clearOfRoad(u, v)) planter(x, 2.238, 0.843, 0.9 + rand() * 0.29)
    }
  }
  function road(w) {
    group(47, 3, w * 0.5 + 1)
    const y = 2.093 + w * 0.002
    for (const s of [-1, 1]) {
      const z = s * (w * 0.5 - 0.31)
      box(0, y, z, 0.73, 0.025, 0.41, 0x625c50)
      for (let j = -5; j <= 5; j++) box(j * 0.061, y + 0.014, z, 0.039, 0.009, 0.33, 0x241f1c)
    }
    const z = (rand() - 0.5) * w * 0.39
    for (const [d, c, step] of [
      [0.706, 0x4d473e, 0],
      [0.627, 0x282727, 0.005],
      [0.58, 0x645c52, 0.012],
    ]) {
      part(tube, 1, y + step, z, d, 0.019, d, c)
    }
    for (let j = -4; j <= 4; j++)
      box(1 + j * 0.052, y + 0.026, z, 0.019, 0.01, 0.47 - 0.012 * j * j, 0x373535)
  }
  function sand(d) {
    group(32, 3, 5)
    for (let k = 0; k < 16; k++) {
      const x = rand() * 7 - 3.5,
        z = rand() * 2.2 - 1.1
      const [u, v] = at(x, z)
      const size = 0.018 + 0.076 * rand() ** 3
      part(
        leaf,
        x,
        map.floor(u, v) + 0.004,
        z,
        size,
        size * 0.43,
        size * 0.77,
        [0xf3e5d3, 0xa3917b, 0xeee1c3, 0x93725c][k % 4],
        rand() * 6,
      )
    }
    if (d > 7) return
    const side = rand() - 0.5
    for (let i = -4; i < 5; i++) {
      const x = i * 0.63,
        z = side + 0.16 * (i % 2) + 0.21 * sin(i * 0.63)
      const [u, v] = at(x, z)
      const y = map.floor(u, v)
      part(leaf, x, y + 0.012, z, 0.229, 0.016, 0.094, 0xad9074, 0.09 * (i % 2), 0.12)
      part(leaf, x + 0.088, y + 0.013, z, 0.1, 0.016, 0.113, 0xad9074, 0, 0.12)
    }
  }
  function bank(w, near) {
    group(133, 5, 4)
    box(0, 2.19, 0, w + 0.015, 0.39, 0.44, 0x928c79)
    box(0, 2.416, 0, w, 0.118, 0.53, 0xd8cbb0)
    if (!near) return
    for (const s of [-1, 1]) {
      box(s * w * 0.25, 2.763, 0, 0.114, 0.81, 0.13, 0x49554f)
      box(s * w * 0.25, 2.475, 0, 0.227, 0.156, 0.226, 0x535e59)
    }
    for (const y of [2.66, 2.91, 3.148]) box(0, y, 0, w + 0.01, 0.049, 0.061, 0x57645c)
    if (rand() > 0.73) {
      group(56, 6, 4)
      for (let j = -3; j <= 3; j++) box(0, 2.55, -1.05 + j * 0.071, 1.95, 0.072, 0.061, oak)
      for (let j = 0; j < 4; j++) box(0, 2.73 + j * 0.091, -0.831, 1.95, 0.078, 0.072, oak)
      for (const s of [-1, 1]) box(0.79 * s, 2.38, -1.04, 0.098, 0.409, 0.49, iron)
    }
  }
  for (const [type, x, z, angle, ...args] of rows) {
    cx = x
    cz = z
    a = angle
    seed = (x * 91393 + z * 883043) >>> 0
    // The original tile still carries opaque shops under Sheraton's curved canopy.
    if (type === 'shop' && x > -300 && x < -283 && z > -160 && z < -112) continue
    if (type === 'shop' && x > -290 && x < -288 && z > -65 && z < -39) continue
    if (type === 'shop' && oldBay(x, z)) continue
    if (type === 'wall') wall(...args)
    // Named units are fitted separately in shops.js.
    // Fixed stucco arcades face the west arrival court instead of striped awnings.
    if (type === 'shop' && x > -266 && x < -237 && z > -16 && z < -11) continue
    if (type === 'shop' && !args[3] && !hyattBay(x, z) && !maliaBay(x, z) && !replacedBay(x, z) && Math.hypot(x + 146.9, z + 511) > 0.1 && !cooperBay(x, z) && !marineBay(x, z) && Math.hypot(x + 410.61, z + 274.64) > 0.1 && !gableBay(x, z) && !avenueBay(x, z) && !emptyBay(x, z) && !hallBay(x, z) && !regencyBay(x, z) && !lunchBay(x, z) && !kaiulaniBay(x, z)) {
      const [u, v] = local(x, z)
      if (!(u > 110 && u < 136 && v < -54 && v > -140)) shop(args[0], args[2])
    }
    if (type === 'sand') sand(...args)
    if (type === 'bank') bank(...args)
    if (type === 'road') road(...args)
    if (type === 'button') {
      group(35, 3, 2)
      box(0, 2.246, 0, 1.96, 0.026, 0.56, 0xc69855)
      for (let i = -10; i <= 10; i++)
        for (let j = -2; j <= 2; j++) part(tube, i * 0.091, 2.264, j * 0.101, 0.042, 0.016, 0.042, 0xe7bd79)
    }
    if (type === 'garden') {
      group(44, 5, 3)
      const y = map.floor(x, z)
      for (let k = 0; k < 12; k++) {
        const t = k * 2.4
        part(
          leaf,
          0.41 * sin(t),
          y + 0.41,
          0.41 * cos(t),
          0.22,
          0.95 + rand() * 0.66,
          0.054,
          foliage[k % 5],
          t,
          0.42 + rand() * 0.81,
        )
      }
    }
  }
  let bytes = 0
  for (const [g, b] of batches) {
    const o = (b.o = new T.InstancedMesh(g, g.material || finish, b.src.length / 19))
    o.name = 'Street tile'
    o.frustumCulled = false
    o.userData.skipMirror = true
    o.setColorAt(0, color)
    o.instanceMatrix.setUsage(T.DynamicDrawUsage)
    o.instanceColor.setUsage(T.DynamicDrawUsage)
    o.visible = false
    o.castShadow = true
    o.receiveShadow = true
    scene.add(o)
    b.src = new Float32Array(b.src)
    bytes += b.src.byteLength
  }
  return {
    dispose() {
      for (const remove of release) remove()
      for (const { o } of batches.values()) {
        scene.remove(o)
        o.dispose()
      }
    },
    visible(eye, frustum, walls, hidden, stats) {
      stats.bytes += bytes
      for (const b of batches.values()) b.count = 0
      for (const f of features) {
        const dx = f.x - eye.x,
          dz = f.z - eye.z
        if (
          dx * dx + dz * dz + Math.max(0, eye.y - f.top) ** 2 > (f.range + f.radius) ** 2 ||
          !frustum.intersectsSphere(f.sphere)
        )
          continue
        if (hidden(walls, dx, dz, f.radius + 1, f.top)) {
          stats.occluded++
          continue
        }
        for (const [b, runs] of f.parts) {
          const m = b.o.instanceMatrix.array,
            c = b.o.instanceColor.array
          for (const { start, count, bounds } of runs) {
            if (bounds) {
              // Allow movement between updates, near shadows and a small turn.
              partBounds.copy(bounds)
              partBounds.radius += 5 + 0.05 * partBounds.center.distanceTo(eye)
              if (!frustum.intersectsSphere(partBounds)) continue
              const { x, y, z } = bounds.center
              if (hidden(walls, x - eye.x, z - eye.z, bounds.radius + 1.5, y + bounds.radius)) continue
            }
            for (let i = start * 19; i < (start + count) * 19; i += 19) {
              const k = b.count++
              for (let j = 0; j < 16; j++) m[16 * k + j] = b.src[i + j]
              for (let j = 0; j < 3; j++) c[3 * k + j] = b.src[i + j + 16]
            }
          }
        }
      }
      for (const { o, count } of batches.values()) {
        o.count = count
        o.visible = count > 0
        stats.instances += count
        if (!count) continue
        for (const attr of [o.instanceMatrix, o.instanceColor]) {
          attr.clearUpdateRanges()
          attr.addUpdateRange(0, count * attr.itemSize)
          attr.needsUpdate = true
        }
      }
    },
  }
}
