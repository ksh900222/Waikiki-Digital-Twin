import * as T from '../three.module.min.js'
import { gore, pad, pillow } from './models.js'

// The entire beach is visible in the aerial view. Keep the wide silhouette,
// switching only the textile mesh. Cut the canopy down to six triangles
// per panel once its scallops span only a few pixels.
function simpleCanopy() {
  const g = new T.BufferGeometry(),
    points = [],
    indices = []
  const pos = gore.attributes.position
  // Two endpoints per row in the Blender canopy, ordered by distance
  // from the cap, with a vertical hem at the rim.
  const edge = new Map()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    if (z > 0 && z / x > 0.267) edge.set(y, [x, y, z])
  }
  const rows = [...edge.values()].sort((a, b) => b[1] - a[1])
  for (const j of [0, 4, 7, 9]) {
    const [x, y, z] = rows[j],
      n = points.length / 3
    points.push(x, y, z, x, y, -z)
    if (n > 0) indices.push(n - 2, n, n - 1, n - 1, n, n + 1)
  }
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
export function beachLod(scene) {
  const dummy = new T.Object3D()
  const make = (g, name, count) => {
    const o = new T.InstancedMesh(g, gore.material, count)
    o.name = name
    o.frustumCulled = false
    o.receiveShadow = true
    o.userData.skipMirror = true
    o.instanceMatrix.setUsage(T.DynamicDrawUsage)
    o.count = 0
    scene.add(o)
    return o
  }
  const groups = new Map([
    [gore, []],
    [pad, []],
    [pillow, []],
  ])

  const put = (shape, x, y, z, w, h, d, col, angle = 0, tilt = 0, roll = 0) => {
    dummy.position.set(x, y, z)
    dummy.rotation.set(tilt, angle, roll, 'YXZ')
    dummy.scale.set(w, h, d)
    dummy.updateMatrix()
    groups.get(shape).push({ x, y, z, matrix: dummy.matrix.clone(), color: new T.Color(col) })
  }
  function finish() {
    const farBox = new T.BoxGeometry()
    for (const [g, points] of groups) {
      const near = make(g, g.name, points.length)
      near.castShadow = true
      const far = make(g === gore ? simpleCanopy() : farBox, g.name + ' distant', points.length)
      groups.set(g, { points, near, far })
    }
    const last = new T.Vector3(10000, 10000, 10000)
    return (eye) => {
      if (last.distanceToSquared(eye) < 0.64) return
      last.copy(eye)
      for (const [g, { points, near, far }] of groups) {
        near.count = far.count = 0
        for (const { x, y, z, matrix, color } of points) {
          const d = (x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2
          if (d > (g === gore ? 830 : 390) ** 2) continue
          const o = d < (g === gore ? 61 : 34) ** 2 ? near : far
          o.setMatrixAt(o.count, matrix)
          o.setColorAt(o.count++, color)
        }
        for (const o of [near, far]) {
          o.visible = o.count > 0
          if (o.visible) {
            o.instanceMatrix.needsUpdate = true
            o.instanceColor.needsUpdate = true
          }
        }
      }
    }
  }
  return { put, finish }
}
