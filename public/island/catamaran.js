import * as T from '../three.module.min.js'
import { Batch, mesh } from '../geometry.js'
import { env } from '../environment.js'
import { hull } from './models.js'
const { sin, cos, PI } = Math
const white = 0xfffaeb,
  aluminum = 0xaaa9a6,
  carbon = 0x2c3539

// Build one indexed batch for the deck, tubular rails, stays and winches.
function rig(boat, accent) {
  const frame = new Batch()
  function tube(a, b, r, c) {
    const d = new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
    const u = new T.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize()
    const v = new T.Vector3().crossVectors(d, u)
    const ring = (p, j) =>
      new T.Vector3(...p)
        .addScaledVector(u, r * cos(j * 0.2 * PI))
        .addScaledVector(v, r * sin(j * 0.2 * PI))
        .toArray()
    for (let j = 0; j < 10; j++) frame.quad(ring(a, j), ring(a, j + 1), ring(b, j + 1), ring(b, j), c)
  }
  const hullPaint = new T.MeshStandardMaterial({ color: white, roughness: 0.29 })
  hullPaint.onBeforeCompile = (s) => {
    s.uniforms.stripe = { value: new T.Color(accent) }
    s.vertexShader =
      'varying vec3 localHull;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalHull=position;')
    s.fragmentShader =
      'uniform vec3 stripe; varying vec3 localHull;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      float depth=localHull.y-.28*pow(clamp(localHull.x/11.8+.5,0.,1.),4.);
      if(depth<.075 || (depth>.54 && depth<.648)) diffuseColor.rgb=stripe;
      if(depth>.69 && depth<.716) diffuseColor.rgb*=.12;
    `,
      )
  }
  for (const side of [-1, 1]) {
    const z = side * 2.19
    mesh(boat, hull, hullPaint).position.z = z
    tube([-5.23, 0.92, z], [4.61, 1.09, z], 0.065, white)
    for (let i = -5; i <= 2; i++) tube([i, 0.92, z], [i, 1.785, z], 0.025, aluminum)
    for (let k = 0; k < 2; k++) {
      const y = 1.77 - k * 0.36
      tube([-5, y, z], [2, y, z], 0.018, aluminum)
      tube([2, y, z], [4.71, 1.12, z], 0.015, aluminum)
      tube([-4.61, y, side * 0.32], [-5, y, z], 0.023, aluminum)
    }
    tube([0.58, 14.03, 0], [-1.62, 0.977, z], 0.015, carbon)
    tube([0.58, 11.71, 0], [-4.01, 0.971, z], 0.012, aluminum)
    tube([0.58, 13.81, 0], [0.58, 7.4, z * 0.562], 0.015, aluminum)
    tube([0.58, 7.4, z * 0.562], [0.58, 7.4, 0], 0.034, aluminum)
    tube([0.58, 7.4, z * 0.562], [-0.31, 1, z], 0.014, aluminum)
    for (const x of [-3.69, -2.37, -1.15, -0.24])
      tube([x, 0.934, z * 0.78], [x, 1.438, z * 0.78], 0.04, aluminum)
    for (let i = 0; i < 6; i++)
      tube(
        [-3.96, 1.436, z * 0.87 - side * i * 0.095],
        [0.06, 1.436, z * 0.87 - side * i * 0.095],
        0.052,
        i === 0 ? accent : 0xe3b685,
      )
  }
  for (const x of [-5.14, -3.61, 0.52, 4.71]) tube([x, 0.958, -2.33], [x, 0.958, 2.33], 0.099, white)
  for (let j = 0; j < 35; j++) {
    const x = -4.96 + j * 0.17
    frame.quad(
      [x, 1, -2.16],
      [x, 1, 2.16],
      [x + 0.167, 1, 2.16],
      [x + 0.167, 1, -2.16],
      j % 2 ? 0xcdab7f : 0xc29b70,
    )
  }
  for (let j = -18; j <= 18; j++) {
    tube([0.989, 0.99, j * 0.112], [4.71, 0.99, j * 0.112], 0.016, white)
    tube([2.842 + j * 0.101, 0.99, -2.22], [2.842 + j * 0.101, 0.99, 2.22], 0.016, white)
  }
  tube([0.58, 0.93, 0], [0.58, 14.36, 0], 0.099, white)
  tube([0.58, 2.579, 0], [-4.75, 2.567, 0.447], 0.072, aluminum)
  tube([0.58, 14.19, 0], [5.79, 1.147, 0], 0.022, carbon)
  tube([0.58, 14.19, 0], [-5.36, 0.983, 0], 0.016, carbon)
  for (let i = 0; i <= 7; i++)
    tube([-5.8, 0.283 + 0.132 * i, -0.418], [-5.8, 0.283 + 0.132 * i, 0.418], 0.026, white)
  for (const z of [-0.42, 0.42]) tube([-5.8, 0.08, z], [-5.8, 1.34, z], 0.04, aluminum)
  frame.add(boat)
}
function canvas(boat, palette) {
  const panels = new Batch()
  for (const main of [true, false]) {
    const point = (u, t) => {
      const width = (main ? 5.08 : 4.49) * (1 - t) ** (main ? 0.81 : 1.06)
      const belly = sin(PI * u) * width * 0.138
      const x = main ? 0.452 - u * width : 5.346 - 4.48 * t - u * width
      const y = main ? 2.726 + t * 11.13 : 1.673 + t * 11.61 + u * 0.521 * (1 - t)
      return [x, y, belly + u * width * (main ? 0.081 : -0.036)]
    }
    for (let k = 0; k < 36; k++) {
      const t = k / 36,
        next = (k + 1) / 36
      const swatch = palette[Math.floor(k / 6)]
      for (let j = 0; j < 20; j++) {
        const u = j / 20,
          v = (j + 1) / 20
        panels.quad(point(u, t), point(v, t), point(v, next), point(u, next), swatch)
      }
    }
  }
  const o = panels.add(boat)
  o.material.onBeforeCompile = (s) => {
    s.uniforms.windTime = env.clock
    s.vertexShader =
      'varying vec3 cloth;uniform float windTime;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      cloth=position;
      float wind=sin(2.57*windTime+position.x*.8+position.y*.31);
      transformed.z+=.18*wind*position.z+.017*sin(5.1*windTime+11.*position.y);
    `,
      )
    s.fragmentShader =
      'varying vec3 cloth;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      float seam=abs(fract((cloth.y+.08*cloth.x)*1.52)-.5);
      float detail=1.-smoothstep(39.,105.,length(vViewPosition));
      outgoingLight*=1.-.23*detail*smoothstep(.46,.49,seam);
      outgoingLight+=diffuseColor.rgb*(gl_FrontFacing?.076:.19);
      #include <opaque_fragment>`,
      )
  }
}
export function sails(scene) {
  const boats = []
  const colors = [
    [0x262973, 0x26358c, 0x1f649a, 0x118764, 0xe8c545, 0xffb32c],
    [0x203448, 0x922d25, 0xb53a2d, 0xf17b33, 0xffb032, 0xffd575],
    [0x155287, 0x156881, 0x199a9a, white, white, 0x1d8583],
  ]
  for (const [x, z, angle, scale, tint] of [
    [-59, 205, -0.48, 1.22, 0],
    [28, 206, -1.16, 1.02, 1],
    [185, 374, 0.22, 1.15, 2],
    [-240, 347, -0.4, 0.93, 2],
    [-461, 260, -0.6, 1.4, 1],
    [58, 514, 0.2, 1.35, 0],
  ]) {
    const boat = new T.Group()
    rig(boat, colors[tint][1])
    canvas(boat, colors[tint])
    scene.add(boat)
    boat.scale.setScalar(scale)
    boat.position.set(x, 0, z)
    boat.rotation.order = 'YXZ'
    boats.push({ boat, angle })
  }
  return (t) =>
    boats.forEach(({ boat, angle }, i) => {
      boat.position.y = 0.117 * sin(t * 1.52 + i) + 0.054 * sin(t * 2.39 + 3 * i)
      boat.rotation.set(
        0.058 * sin(t * 1.279 + i),
        angle + 0.044 * sin(t * 0.23 + i),
        0.032 * sin(1.35 * t + 2 * i),
      )
    })
}
