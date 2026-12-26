import * as T from './three.module.min.js'
const V = T.Vector3
const { sin, cos, PI } = Math
const polar = (a, r, h) => new V(cos(a) * r, h, sin(a) * r)

// Independent of the placement RNG. Paint a branching spray once, then bend
// it through several planes in each crown. The top of the canvas is the stem.
function sprayMap() {
  let seed = 14817
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 768
  const c = canvas.getContext('2d')
  c.translate(384, 0)
  function twig(x, y, u, v, w) {
    c.strokeStyle = '#a78c59'
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.stroke()
  }
  function blade(x, y, a, size) {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    c.scale(size * (0.65 + 0.49 * rand()), size)
    const light = 0.63 + rand() * 0.36
    for (const side of [-1, 1]) {
      const k = light * (side < 0 ? 0.83 : 1)
      c.fillStyle = 'rgb(' + [255 * k, 251 * k, 199 * k].join(',') + ')'
      c.beginPath()
      c.moveTo(0, 0)
      c.bezierCurveTo(33 * side, 25, 36 * side, 65, 4, 105)
      c.quadraticCurveTo(-4, 48, 0, 0)
      c.fill()
    }
    c.strokeStyle = 'rgba(255,252,192,.55)'
    c.lineWidth = 1.7
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(-3, 47, 3, 94)
    c.stroke()
    c.restore()
  }
  let x = 0,
    y = 0
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1
    const u = 38 * sin(0.49 * i),
      v = 74 + 61 * i
    twig(x, y, u, v, 10 - i * 0.87)
    x = u
    y = v
    let p = x,
      q = y
    const spread = sin((i + 1) * 0.28)
    for (let j = 0; j < 5; j++) {
      const dx = side * (23 + 31 * spread) * (1.12 - 0.065 * j),
        dy = 15 + 16 * rand()
      twig(p, q, p + dx, q + dy, 5.3 - j * 0.84)
      p += dx
      q += dy
      for (const sign of [-1, 1])
        blade(p, q, -side * (0.99 + sign * (0.57 + rand() * 0.63)), 0.59 + 0.54 * rand())
    }
    blade(p, q, -side * 0.81, 0.89)
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function sprays(count) {
  const g = new T.BufferGeometry(),
    p = [],
    uv = [],
    rgb = [],
    idx = []
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      rise = 0.99 - (1.58 * (i + 0.5)) / count,
      reach = Math.sqrt(1 - rise * rise)
    const extent = 0.96 + 0.19 * sin(27.83 * i),
      twist = 0.87 * cos(i * 1.7)
    for (let j = 0; j <= 3; j++) {
      const t = j / 3,
        arc = sin(t * PI)
      for (let k = -1; k <= 1; k++) {
        const width = k * (0.42 + 0.1 * sin(i * 2.16))
        const mid = polar(a, 0.09 + reach * extent * t, rise * t * extent + 0.18 * arc - 0.08 * k * k)
        const point = mid.add(polar(a + PI / 2, width * cos(twist), width * sin(twist)))
        p.push(...point)
        uv.push(0.5 + 0.5 * k, 1 - t)
        const shade = (0.55 + 0.47 * t + 0.19 * rise) * (0.95 + 0.19 * sin(i * 3.7))
        rgb.push(shade * (1 + 0.1 * rise), shade, shade * 0.93)
        if (j && k > -1) {
          const b = p.length / 3 - 1
          idx.push(b - 4, b - 3, b, b - 4, b, b - 1)
        }
      }
    }
  }
  for (const [name, values, n] of [
    ['position', p, 3],
    ['uv', uv, 2],
    ['color', rgb, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(values, n))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

export function foliage(profile) {
  const g = sprays(profile.name === 'phone' ? 7 : profile.name === 'ipad' ? 10 : 14)
  g.material = new T.MeshLambertMaterial({
    map: sprayMap(),
    alphaTest: 0.37,
    side: T.DoubleSide,
    vertexColors: true,
  })
  return g
}
