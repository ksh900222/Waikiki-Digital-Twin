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
let boutique
function displayCases(assets) {
  if (boutique) return boutique
  const stage = (boutique = new T.PlaneGeometry())
  const mat = (stage.material = new T.MeshLambertMaterial({ map: assets.shops }))
  mat.onBeforeCompile = (s) => {
    s.uniforms.sunUp = env.light
    s.uniforms.skyPane = { value: assets.sky }
    s.vertexShader =
      'varying vec3 roomCenter; varying vec3 normalAxis;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      roomCenter=instanceMatrix[3].xyz;
      normalAxis=normalize(instanceMatrix[2].xyz);`,
      )
    s.fragmentShader =
      'varying vec3 roomCenter; varying vec3 normalAxis; uniform float sunUp; uniform sampler2D skyPane;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      float pick=floor(fract(sin(dot(roomCenter.xz,vec2(18.946,87.215)))*910.132)*6.);
      vec2 offset=vec2(mod(pick,2.),floor(pick*.5));
      vec3 viewRay=normalize(cameraPosition-roomCenter);
      float angle=abs(dot(viewRay,normalAxis));
      vec2 parallax=vec2(dot(viewRay.xz,vec2(normalAxis.z,-normalAxis.x)),viewRay.y);
      vec2 room=clamp(vMapUv*.77+.115-.118*parallax,.02,.98);
      diffuseColor.rgb=texture2D(map,(room+offset)/vec2(2.,3.)).rgb;
    `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      vec3 dir=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
      vec3 sky=texture2D(skyPane,vec2(.21+atan(dir.z,dir.x)/6.28318,.51+asin(clamp(dir.y,-1.,1.))/3.14159)).rgb;
      vec3 reflection=mix(vec3(.039,.078,.089),sky,smoothstep(-.1,.5,dir.y));
      outgoingLight=mix(outgoingLight*.19+diffuseColor.rgb*(.52-.18*sunUp),reflection,(.17+.61*pow(1.-angle,2.))*sunUp);
      #include <opaque_fragment>`,
        )
  }
  return stage
}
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
export function buildTile(scene, map, assets, rows) {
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
    if (!chunk.parts.has(b)) chunk.parts.set(b, [b.src.length / 19, 0])
    chunk.parts.get(b)[1]++
    const [u, v] = at(x, z)
    dummy.position.set(u, y, v)
    dummy.rotation.set(tilt, a + turn, roll, 'YXZ')
    dummy.scale.set(w, h, d)
    dummy.updateMatrix()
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
  function shop(w, t, h, named) {
    const width = w - 0.55,
      top = 1.97 + h
    group(81, top + 1, w * 0.57 + 1)
    if (!named) {
      const shopWindow = rand() > 0.38
      if (shopWindow) {
        part(displayCases(assets), 0, 3.88, 0.235, width, 2.81, 1, 0xffffff)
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
    } else {
      box(0, top + 0.018, 0.535, width + 0.16, 0.079, 0.61, bronze)
      box(0, top - 0.793, 0.672, width, 0.034, 0.162, oak)
      if (t !== 3) {
        box(0, top + 0.126, 0.927, width, 0.11, 1.44, shade[Math.floor(rand() * 5)], 0, 0.076)
        for (let i = -1; i <= 1; i++) box(i * width * 0.34, top + 0.032, 1.13, 0.29, 0.036, 0.12, 0xffd399)
      }
    }
    group(37, top + 1, w * 0.57 + 1)
    // Store type comes from streets.json. Merchandise uses the same local
    // origin as the shop windows so that displays remain behind the sidewalk.
    const trim = shade[Math.floor(rand() * shade.length)]
    if (!named) {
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
    } else if (t === 3) {
      const count = Math.max(2, Math.floor(width / 1.52))
      for (let k = 0; k < count; k++) {
        const x = ((k + 0.5) / count - 0.5) * width
        part(tube, x, top - 0.14, 0.99, 0.026, 0.63, 0.026, bronze)
        part(tube, x, top - 0.566, 0.99, 0.287, 0.305, 0.287, trim)
        part(tube, x, top - 0.74, 0.99, 0.251, 0.083, 0.251, 0xffd778)
      }
      for (const s of [-1, 1]) {
        if (width < 5) continue
        const x = s * (width / 2 - 0.54)
        box(x, 3.78, 0.684, 0.669, 0.978, 0.082, oak)
        box(x, 3.78, 0.733, 0.604, 0.892, 0.023, 0x302f2c)
        for (let j = 0; j < 8; j++)
          box(
            x,
            4.079 - 0.086 * j,
            0.746,
            0.264 + rand() * 0.211,
            j === 0 ? 0.046 : 0.017,
            0.012,
            j === 0 ? 0xeac081 : cream,
          )
      }
    } else if (t === 2 || t === 0) {
      for (const s of [-1, 1]) {
        if (width < 4.42) continue
        const x = s * (width * 0.25 + 0.483)
        const color = [0x3a6672, 0x9cad9b, 0xeed3b1, 0xb55539, 0x2b3242][Math.floor(rand() * 5)]
        part(tube, x, 3.24, 0.716, 0.038, 1.88, 0.038, bronze)
        part(tube, x, 4.07, 0.716, 0.419, 0.624, 0.221, color)
        part(leaf, x, 4.586, 0.716, 0.218, 0.294, 0.242, 0xb68a6a)
        for (const j of [-1, 1]) box(x + j * 0.217, 4.212, 0.716, 0.177, 0.263, 0.178, color, 0, 0, j * 0.63)
        for (let j = 0; j < 3; j++) box(x, 3.898 + j * 0.067, 0.823, 0.259, 0.017, 0.02, cream)
      }
    } else if (t === 5) {
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++) {
          if (width < 5) continue
          const x = s * (1.234 + j * 0.266)
          part(
            leaf,
            x,
            3.67,
            0.729,
            0.251,
            2.065,
            0.136,
            [0xf4d88c, 0x4897a3, 0xb96042][j],
            0,
            -0.049,
            s * 0.09,
          )
        }
    }
    if (named && t >= 0 && t !== 2 && t !== 0) {
      for (const s of [-1, 1]) {
        const field = width * 0.5 - 1.19
        if (field < 0.65) continue
        const mid = s * (1.1 + field * 0.5)
        box(mid, 2.51, 0.45, field - 0.09, 0.34, 0.181, bronze)
        for (let i = 0; i < 2; i++) {
          const y = 2.724 + i * 1.09
          box(mid, y, 0.493, field - 0.08, 0.045, 0.22, oak)
          box(mid, y - 0.046, 0.554, field - 0.14, 0.023, 0.053, 0xffd591)
          for (let k = 0; k < Math.floor(field / 0.3); k++) {
            const x = s * (1.29 + k * 0.297)
            const tall = 0.105 + 0.25 * rand()
            const c = [0xb8986d, 0x534032, 0xedd7b2, 0x866645, 0x38322b, 0xa34126][Math.floor(rand() * 6)]
            if (t === 3 || t === 4) {
              part(tube, x, y + tall * 0.5, 0.45, 0.146, tall, 0.139, c)
              part(tube, x, y + tall + 0.055, 0.45, 0.062, 0.111, 0.062, 0xb99965)
            } else {
              box(x, y + tall * 0.5, 0.436, 0.219, tall, 0.134, c)
              box(x, y + tall * 0.63, 0.506, 0.148, 0.06, 0.012, 0xddcbaa)
              box(x, y + tall, 0.435, 0.23, 0.022, 0.146, 0xcdb9a0)
            }
          }
        }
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
    if (type === 'wall') wall(...args)
    if (type === 'shop') shop(...args)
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
    o.castShadow = g !== boutique
    o.receiveShadow = true
    scene.add(o)
    b.src = new Float32Array(b.src)
    bytes += b.src.byteLength
  }
  return {
    dispose() {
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
        for (const [b, [start, n]] of f.parts) {
          const m = b.o.instanceMatrix.array,
            c = b.o.instanceColor.array
          for (let i = start * 19; i < (start + n) * 19; i += 19) {
            const k = b.count++
            for (let j = 0; j < 16; j++) m[16 * k + j] = b.src[i + j]
            for (let j = 0; j < 3; j++) c[3 * k + j] = b.src[i + j + 16]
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
