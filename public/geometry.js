import { visibility } from './visibility.js'
import * as T from './three.module.min.js'
export const { sin, cos, PI, hypot } = Math
let seed = 42917
export const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
export function reseed(n) {
  seed = n
}
export const pick = (a) => a[Math.floor(rand() * a.length)]
export const V = T.Vector3
export function texture(tex, linear = false) {
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.colorSpace = linear ? T.NoColorSpace : T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}
export function paint(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  return texture(new T.CanvasTexture(c))
}
export function lambert(options = {}) {
  return new T.MeshLambertMaterial({ side: T.DoubleSide, ...options })
}
export function mesh(scene, g, m, cast = true, receive = true) {
  const o = new T.Mesh(g, m)
  o.castShadow = cast
  o.receiveShadow = receive
  scene.add(o)
  return o
}
const temp = new T.Color()
export class Batch {
  p = []
  uv = []
  colors = []
  idx = []
  point(x, y, z, color, u = 0, v = 0) {
    this.p.push(x, y, z)
    this.uv.push(u, v)
    temp.set(color)
    this.colors.push(temp.r, temp.g, temp.b)
  }
  quad(a, b, c, d, color, w = 1, h = 1) {
    const i = this.p.length / 3
    this.point(...a, color, 0, 0)
    this.point(...b, color, w, 0)
    this.point(...c, color, w, h)
    this.point(...d, color, 0, h)
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  flat(ring, y, color, holes = [], scale = 5) {
    const vec = (path) => path.map((p) => new T.Vector2(...p))
    const tris = T.ShapeUtils.triangulateShape(vec(ring), holes.map(vec))
    const base = this.p.length / 3
    for (const path of [ring, ...holes]) {
      for (let i = 0; i < path.length; i++) {
        const [x, z] = path[i]
        if (i === path.length - 1 && x === path[0][0] && z === path[0][1]) continue
        this.point(x, y, z, color, x / scale, z / scale)
      }
    }
    for (const [a, b, c] of tris) this.idx.push(base + a, base + c, base + b)
  }
  geometry() {
    const g = new T.BufferGeometry()
    for (const [key, array, size] of [
      ['position', this.p, 3],
      ['uv', this.uv, 2],
      ['color', this.colors, 3],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(array, size))
    g.setIndex(this.idx)
    g.computeVertexNormals()
    return g
  }
  add(scene, options = {}, cast = true) {
    return mesh(scene, this.geometry(), lambert({ vertexColors: true, ...options }), cast)
  }
}
export function instances(scene, profile, close = false) {
  const manager = visibility(scene, close, close && !!profile.persistent)
  const groups = new Map(),
    dummy = new T.Object3D(),
    unit = new V(0, 1, 0)
  const shapes = {
    box: new T.BoxGeometry(),
    pole: new T.CylinderGeometry(0.46, 0.54, 1, profile.name === 'phone' ? 5 : 8),
    orb: new T.IcosahedronGeometry(0.5, 0),
    ball: new T.SphereGeometry(0.5, 10, 7),
  }
  function put(shape, x, y, z, w, h, d, col, angle = 0, tilt = 0, roll = 0, range = 0) {
    const g = shapes[shape] || shape
    if (!groups.has(g)) groups.set(g, [])
    dummy.position.set(x, y, z)
    dummy.scale.set(w, h, d)
    if (angle.isQuaternion) dummy.quaternion.copy(angle)
    else dummy.rotation.set(tilt, angle, roll, 'YXZ')
    dummy.updateMatrix()
    const size = Math.max(w, h, d)
    const limit =
      range ||
      (close && (size < 1.4 ? 32 : size < 6 ? 68 : 118)) ||
      g.distance ||
      (size < 1.2
        ? profile.detail * 0.65
        : size < 5
          ? profile.detail
          : size < 10
            ? profile.detail * 2.2
            : 1450)
    groups.get(g).push([dummy.matrix.clone(), new T.Color(col), limit])
  }
  function beam(a, b, r, color, shape = 'pole') {
    const start = new V(...a),
      end = new V(...b),
      mid = start.clone().lerp(end, 0.5)
    put(
      shape,
      ...mid,
      r,
      start.distanceTo(end),
      r,
      color,
      new T.Quaternion().setFromUnitVectors(unit, end.sub(start).normalize()),
    )
  }
  function flush() {
    for (const [g, items] of groups) {
      const material = g.material || lambert()
      manager.add(g, material, items, !!profile.showrooms)
      profile.onBatch?.(g, material, items)
    }
    groups.clear()
  }
  return { put, beam, flush, update: manager.update }
}
