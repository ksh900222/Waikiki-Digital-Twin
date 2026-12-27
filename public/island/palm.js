import * as T from '../three.module.min.js'
import { Batch, lambert } from '../geometry.js'
import { env } from '../environment.js'

function sequence() {
  let seed = 3067
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}

// Two independent sprays of pinnae. Each leaflet has a raised midrib,
// tapered sides and a separate tip instead of one constant-width stripe.
function pinnae() {
  const rand = sequence()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const ctx = canvas.getContext('2d')
  for (const center of [256, 768]) {
    ctx.save()
    ctx.translate(center, 1024)
    ctx.scale(1, -1)
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 71; i++) {
        const t = (i + rand() * 0.6) / 71
        const y = 69 + 837 * t
        const w = sign * (182 + rand() * 64) * Math.pow(Math.sin(Math.PI * (0.03 + 0.95 * t)), 0.52)
        const h = 56 + rand() * 49 + Math.sin(t * 3) * 32
        const curl = rand() * 32
        const shade = 0.62 + rand() * 0.38
        for (const half of [-1, 1]) {
          const k = half < 0 ? shade : shade * 0.79
          ctx.fillStyle = 'rgb(' + [218 * k, 247 * k, 155 * k].join(',') + ')'
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.bezierCurveTo(w * 0.42, y + 14, w * 0.79, y + h * 0.44 - curl, w, y + h)
          ctx.bezierCurveTo(
            w * 0.79,
            y + h * 0.44 - curl + half * 13,
            w * 0.42,
            y + 14 + half * 9,
            0,
            y + half * 4,
          )
          ctx.fill()
        }
      }
    }
    ctx.beginPath()
    ctx.moveTo(-12, 0)
    ctx.lineTo(0, 1024)
    ctx.lineTo(12, 0)
    ctx.fillStyle = '#e0c473'
    ctx.fill()
    ctx.restore()
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// One continuous crown from the beach to the upper balconies. The two
// halves of each frond fold around a curved spine. Keep the world RNG intact.
export function fronds(phone) {
  const b = new Batch()
  const ribs = []
  const rand = sequence()
  const count = phone ? 16 : 21
  const segments = phone ? 5 : 7
  for (let i = 0; i < count; i++) {
    const age = i / count
    const a = 2.39996 * i + rand() * 0.26
    const length = 3.66 + 1.12 * rand() - 2.1 * age ** 4
    const rise = 1.62 + 6.09 * age + rand() * 0.55
    const arch = 5.03 - 0.88 * age + rand() * 0.5
    const twist = rand() - 0.5
    const sweep = rand() - 0.5
    const shade = i < 2 ? 0x998544 : i < 7 ? 0x628352 : i % 3 ? 0x8eb471 : 0x98be67
    for (let j = 0; j <= segments; j++) {
      const t = j / segments
      const wave = Math.sin(Math.PI * t)
      const tilt = twist * Math.sin(t * 3.6 + a)
      const l = length * t
      for (const side of [-1, 0, 1]) {
        const width = side * (0.77 - 0.18 * age)
        const cross = sweep * t * t + width
        const drop = Math.abs(width) * (0.48 + 0.27 * wave) + tilt * width
        const k = b.p.length / 3
        ribs.push(a)
        b.point(
          l * Math.cos(a) - cross * Math.sin(a),
          t * (rise - arch * t) - drop,
          l * Math.sin(a) + cross * Math.cos(a),
          shade,
          (i % 2) * 0.5 + 0.25 + side * 0.248,
          t,
        )
        if (j && side !== -1) b.idx.push(k - 4, k, k - 1, k - 4, k - 3, k)
      }
    }
  }
  const geometry = b.geometry()
  geometry.setAttribute('rib', new T.Float32BufferAttribute(ribs, 1))
  geometry.userData.fronds = true
  return geometry
}

export function palm(phone) {
  const g = fronds(phone)
  g.name = 'Coconut palms'
  g.distance = 975
  g.material = lambert({ vertexColors: true, map: pinnae(), alphaTest: 0.36 })
  g.material.shadowSide = T.DoubleSide
  const wind = (s) => {
    s.uniforms.gustTime = env.clock
    s.vertexShader =
      'uniform float gustTime; attribute float rib; varying float along; varying float ageTint;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        along=uv.y;
        float phase=dot(instanceMatrix[3].xz,vec2(.071,.123));
        // Stable variation by tree and frond, independent of batch order.
        float lean=sin(phase*3.27+rib*5.31);
        ageTint=cos(phase*6.17+rib*1.27);
        float wind=sin(gustTime*1.09+phase+lean*.25);
        float flutter=sin(gustTime*3.17+phase+position.z*1.64);
        transformed.xz*=1.+along*.093*ageTint;
        transformed+=along*along*vec3(.17*wind,.21*wind+.069*flutter+.69*lean,.047*flutter);
      `,
      )
  }
  g.customDepthMaterial = new T.MeshDepthMaterial({
    map: g.material.map,
    alphaTest: g.material.alphaTest,
    depthPacking: T.RGBADepthPacking,
  })
  g.customDepthMaterial.onBeforeCompile = wind
  g.material.onBeforeCompile = (s) => {
    wind(s)
    s.uniforms.solar = env.sunDir
    s.uniforms.sunUp = env.light
    s.fragmentShader =
      'uniform vec3 solar; uniform float sunUp; varying float along; varying float ageTint;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        // Backlit leaf tissue transmits warm light on the underside.
        vec3 sunView=mat3(viewMatrix)*solar;
        float through=max(0.,-dot(normal,sunView));
        float light=sunUp*smoothstep(-.02,.13,solar.y);
        outgoingLight*=.62+.38*smoothstep(.05,.56,along);
        outgoingLight+=diffuseColor.rgb*vec3(1.13,.98,.42)*(.07+through*light*.56);
        outgoingLight*=1.+vec3(.29,.18,.08)*ageTint;
        #include <opaque_fragment>`,
      )
  }
  return g
}
