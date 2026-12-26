import { env } from './environment.js'
import * as T from './three.module.min.js'
import { Batch, paint, cos, sin, PI, rand, lambert } from './geometry.js'
import { avenue, center, angle } from './avenue.js'

// Distant traffic uses these simplified meshes. Each body includes the
// wheel arches, window trim and lights, and carries a soft shadow below it.
function vehicle(col, bus) {
  const b = new Batch(),
    glass = 0x243540,
    tire = 0x1d1c20,
    steel = 0xc0c1ba
  function rect(x, y, z, w, h, d, c) {
    const l = x - w / 2,
      r = x + w / 2,
      a = y - h / 2,
      t = y + h / 2,
      f = z + d / 2,
      k = z - d / 2
    for (const i of [f, k]) b.quad([l, a, i], [r, a, i], [r, t, i], [l, t, i], c)
    for (const i of [l, r]) b.quad([i, a, f], [i, a, k], [i, t, k], [i, t, f], c)
    b.quad([l, t, f], [r, t, f], [r, t, k], [l, t, k], c)
    b.quad([l, a, f], [r, a, f], [r, a, k], [l, a, k], c)
  }
  const l = bus ? 5.48 : 2.27,
    w = bus ? 1.19 : 0.91
  if (bus) {
    rect(0, 1.65, 0, l * 2, 2.86, w * 2, col)
    rect(0, 2.12, 0, 2 * l + 0.03, 1.47, 2 * w + 0.04, glass)
    rect(0, 1.2, 0, 2 * l + 0.06, 0.13, 2 * w + 0.061, 0xeeb04d)
    rect(0, 3.19, 0, 7.3, 0.24, 1.96, 0xeeeeea)
    for (let j = -5; j <= 5; j++) rect(j, 2.12, 0, 0.074, 1.47, 2 * w + 0.12, tire)
    // Window seals, waist rail, luggage hatches, roof vents and mirrors.
    rect(0, 1.4, 0, 10.99, 0.064, 2.456, tire)
    rect(0, 2.63, 0, 10.99, 0.043, 2.46, 0x596366)
    rect(0, 2.865, 0, 11, 0.087, 2.46, tire)
    rect(0, 1.063, 0, 10.99, 0.074, 2.444, 0xc16a22)
    rect(0, 0.289, 0, 10.99, 0.124, 2.42, 0x626669)
    for (let i = 0; i < 18; i++) rect(i * 0.192 - 2.91, 3.32, 0, 0.111, 0.027, 1.74, 0x606668)
    for (const s of [-1, 1]) {
      rect(s * 5.5, 0.465, 0, 0.16, 0.204, 2.42, 0x32363b)
      for (const x of [-2.39, -1.42, 0, 1.54, 2.42, 4.17]) {
        rect(x, 0.676, 1.199 * s, 0.014, 0.66, 0.015, 0x707475)
        rect(x + 0.25, 0.925, 1.204 * s, 0.096, 0.042, 0.02, tire)
      }
      rect(5.24, 2.69, 1.362 * s, 0.052, 0.071, 0.41, tire)
      rect(5.24, 2.48, 1.531 * s, 0.139, 0.36, 0.084, tire)
      for (let k = 0; k < 8; k++) rect(-4.684, 0.508 + 0.061 * k, 1.201 * s, 1.016, 0.035, 0.017, 0x434749)
      for (const x of [-5, -1.5, 1.5, 5]) rect(x, 3.01, 1.205 * s, 0.142, 0.061, 0.032, 0xff9e26)
    }
    rect(5.51, 2.677, 0, 0.036, 0.285, 2.131, 0x141412)
    rect(-5.51, 1.81, 0, 0.036, 0.938, 2.09, col)
    for (let i = 0; i < 9; i++) rect(-5.537, 1.605 + i * 0.061, 0, 0.028, 0.028, 1.58, tire)
    for (const x of [-0.42, 4.31]) {
      rect(x, 1.53, 1.24, 1.06, 2.59, 0.04, tire)
      for (const i of [-1, 1]) rect(x + i * 0.25, 1.63, 1.28, 0.42, 2.23, 0.04, 0x435457)
    }
  } else {
    // Cross sections of the lower body and greenhouse.
    let prev
    for (const [y, x0, x1, d] of [
      [0.17, -2.1, 2.09, 0.79],
      [0.38, -2.28, 2.27, 0.914],
      [0.76, -2.19, 2.22, 0.94],
      [0.94, -2.14, 1.48, 0.88],
      [1, -1.93, 1.24, 0.86],
      [1.51, -1.36, 0.52, 0.72],
      [1.59, -1.23, 0.36, 0.66],
    ]) {
      const p = [
        [x0, y, d * 0.8],
        [x0 + 0.18, y, d],
        [x1 - 0.2, y, d],
        [x1, y, d * 0.8],
        [x1, y, -d * 0.8],
        [x1 - 0.2, y, -d],
        [x0 + 0.18, y, -d],
        [x0, y, -d * 0.8],
      ]
      if (prev)
        for (let i = 0; i < 8; i++) {
          const j = (i + 1) % 8
          b.quad(
            prev[i],
            prev[j],
            p[j],
            p[i],
            y === 1.51 ? glass : y === 0.38 ? tire : y === 1 ? 0x50545a : col,
          )
        }
      prev = p
    }
    rect(-0.44, 1.59, 0, 1.64, 0.03, 1.25, col)
    rect(2.22, 0.59, 0, 0.072, 0.28, 1.13, ironColor)
    for (const d of [-1, 1]) {
      for (const x of [-0.51, -1.5]) rect(x, 1.25, d * 0.792, 0.091, 0.54, 0.097, tire)
      rect(0.87, 1.05, d * 0.99, 0.19, 0.13, 0.29, col)
      rect(-0.76, 0.844, d * 0.911, 0.22, 0.039, 0.051, steel)
      rect(0.31, 0.844, d * 0.911, 0.22, 0.039, 0.051, steel)
    }
  }
  for (const side of [-1, 1]) {
    rect(side * l, 0.52, 0, 0.043, 0.168, 0.43, 0xf9eecc)
    for (const d of [-1, 1]) {
      rect(
        side * (l - 0.034),
        0.736,
        d * (w - 0.252),
        0.136,
        bus ? 0.29 : 0.152,
        0.39,
        side > 0 ? 0xfffbdc : 0xe1362a,
      )
      const x = side * l * 0.62,
        r = bus ? 0.48 : 0.349,
        z = d * (w + 0.026)
      const point = (i, R, Z) => [x + R * cos((i * PI) / 7), r + R * sin((i * PI) / 7), Z]
      for (let j = 0; j < 14; j++) {
        b.quad(
          point(j, r, z),
          point(j + 1, r, z),
          point(j + 1, r, z - 0.23 * d),
          point(j, r, z - 0.23 * d),
          tire,
        )
        b.quad(point(j, r, z), point(j + 1, r, z), point(j + 1, r * 0.58, z), point(j, r * 0.58, z), tire)
        b.quad(
          point(j, r * 0.58, z),
          point(j + 1, r * 0.58, z),
          point(j + 1, 0, z),
          point(j, 0, z),
          j % 2 === 0 ? steel : 0x717371,
        )
      }
    }
  }
  return b.geometry()
}
const ironColor = 0x222426

// Packed Kenney meshes. Cache geometry per paint finish and share the shader
// between moving and parked cars. Material IDs come from tools/cars.py.
export function carKit(buffer, assets) {
  const models = [],
    view = new DataView(buffer)
  let offset = 0
  function read(type, count) {
    const a = new type(buffer, offset, count)
    offset += a.byteLength
    return a
  }
  const mat = lambert({ vertexColors: true })
  mat.onBeforeCompile = (s) => {
    s.uniforms.dayLevel = env.light
    s.uniforms.skyMap = { value: assets.sky }
    s.uniforms.solar = env.sunDir
    s.vertexShader =
      'attribute float surface; varying float finish;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n finish=surface;')
    s.fragmentShader =
      'varying float finish;uniform float dayLevel;uniform sampler2D skyMap;uniform vec3 solar;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec3 ray=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
      vec3 sky=texture2D(skyMap,vec2(.21+atan(ray.z,ray.x)/6.28318,.51+asin(clamp(ray.y,-1.,1.))/3.14159)).rgb;
      float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      float glass=1.-step(.35,abs(finish-2.));
      float paint=1.-step(.35,abs(finish-1.));
      vec3 reflected=mix(vec3(.05,.055,.06),sky,smoothstep(-.05,.49,ray.y));
      outgoingLight+=dayLevel*((.16+.58*fres)*glass+(.072+.31*fres)*paint)*reflected;
      outgoingLight+=dayLevel*(glass+.75*paint)*vec3(1.,.88,.68)*pow(max(0.,dot(ray,solar)),118.);
      outgoingLight+=step(2.8,finish)*diffuseColor.rgb*(1.62-dayLevel);
      #include <opaque_fragment>`,
      )
  }
  for (const tint of [0xe8edf0, 0x203951, 0xffba1c, 0xd7d5cb, 0xb32f27, 0x545960]) {
    const n = view.getUint32(offset, true),
      count = view.getUint32(offset + 4, true)
    offset += 8
    const g = new T.BufferGeometry()
    const pos = Float32Array.from(read(Int16Array, 3 * n), (v) => v * 0.001)
    g.setAttribute('position', new T.BufferAttribute(pos, 3))
    g.setAttribute('normal', new T.BufferAttribute(read(Int8Array, 3 * n), 3, true))
    const rgb = read(Uint8Array, 3 * n),
      role = read(Uint8Array, n)
    g.setAttribute('surface', new T.BufferAttribute(role, 1))
    offset += offset % 2
    g.setIndex(new T.BufferAttribute(read(Uint16Array, count), 1))
    for (const col of models.length === 4 ? [tint] : [tint, 0xf2f0e8]) {
      const geometry = g.clone(),
        tintColor = new T.Color(col).toArray()
      const colors = Float32Array.from(
        rgb,
        (value, i) => (value / 255) * (role[Math.floor(i / 3)] === 1 ? tintColor[i % 3] : 1),
      )
      geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
      geometry.material = mat
      geometry.userData.finish = col
      geometry.name = 'Kenney car'
      models.push(geometry)
    }
  }
  if (offset !== buffer.byteLength) throw Error('Invalid vehicle data')
  return models
}

export function traffic(scene, profile, models, fleet) {
  const cars = []
  const shade = paint(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 6, 64, 64, 63)
    g.addColorStop(0, '#000e')
    g.addColorStop(0.64, '#000a')
    g.addColorStop(1, '#0000')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
  const shadow = new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false })
  const plane = new T.PlaneGeometry(1, 1)
  const mat = lambert({ vertexColors: true })
  const coach = vehicle(0xe5e5dd, true)
  const simplified = profile.persistent
    ? null
    : new Map(models.map((g) => [g, vehicle(g.userData.finish, false)]))
  for (let lane = 0; lane < 4; lane++) {
    const n = [7, 9, 8, 6][lane]
    for (let j = 0; j < n; j++) {
      const bus = lane === 3 && j % 3 === 0
      const identity = (j + lane * 3) % fleet.length
      const model = bus
        ? coach
        : profile.persistent
          ? fleet[identity]
          : models[(j + lane * 3) % models.length]
      const o = new T.Mesh(model, bus ? mat : model.material)
      o.name = bus ? 'City bus' : 'Street traffic'
      o.receiveShadow = true
      o.userData.skipMirror = true
      const s = new T.Mesh(plane, shadow)
      s.rotation.x = -PI / 2
      s.scale.set(bus ? 15 : 7, bus ? 4.2 : 3.5, 1)
      s.position.y = 0.064
      o.add(s)
      scene.add(o)
      cars.push({
        lane,
        o,
        bus,
        model,
        close: fleet[identity],
        show: profile.persistent?.(o, bus ? null : identity, profile.name === 'desktop' ? 43 : 29),
        start: ((j + 0.4 * rand()) * 700) / n + lane * 63,
      })
    }
  }
  return (camera, t) => {
    for (const { o, lane, bus, start, model, close, show } of cars) {
      const u = ((start + [8.5, 9, 8, 6.9][lane] * t) % 700) - 380
      const [x, z] = avenue(u, center(u) + 3.41 * (lane - 1.5))
      const dist = Math.hypot(x - camera.position.x, z - camera.position.z)
      o.castShadow = profile.name === 'desktop' && camera.position.y < 12 && dist < 50
      if (show) {
        const edge = Math.min(u + 321, 320 - u)
        const weight =
          T.MathUtils.smoothstep(edge, 0, 22) * (1 - T.MathUtils.smoothstep(camera.position.y, 34, 51))
        show(
          Math.hypot(dist, camera.position.y - 3),
          bus ? 5.8 : 2.65,
          Math.min(242, profile.detail + 60),
          weight,
        )
        if (!o.visible) continue
      } else {
        o.visible =
          dist < profile.detail + 60 && dist > (bus ? 6 : 2.76) && camera.position.y < 44 && u > -321
        if (!o.visible) continue
        const near = dist < Math.min(105, profile.detail * 0.48)
        const detail = !bus && camera.position.y < 14 && dist < (profile.name === 'desktop' ? 78 : 32)
        o.geometry = detail ? close : near || bus ? model : simplified.get(model)
        o.material = o.geometry.material || mat
      }
      o.position.set(x, 2.113, z)
      o.rotation.y = angle - Math.atan((center(u + 3) - center(u - 3)) / 6)
    }
  }
}
