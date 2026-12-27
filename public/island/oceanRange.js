import * as T from '../three.module.min.js'

// Separate the sparse horizon. Its 18 km end points would otherwise make
// almost every strip intersect the lens, even when looking down a side street.
export function oceanRange(water, rows, nearRows) {
  const g = water.geometry
  const pos = g.attributes.position
  const columns = pos.count / rows
  const indices = g.index.array
  const stride = (rows - 1) * 6
  const nearStride = (nearRows - 1) * 6
  const farStride = stride - nearStride
  const near = new Uint32Array((columns - 1) * nearStride)
  const far = new Uint32Array((columns - 1) * farStride)
  const strips = []
  const point = new T.Vector3()
  let next = 0
  for (let i = 0; i < columns - 1; i++) {
    const start = i * stride
    near.set(indices.subarray(start, start + nearStride), i * nearStride)
    far.set(indices.subarray(start + nearStride, start + stride), i * farStride)
    if (i === next) {
      // The widely spaced end columns must not enlarge a dense beach strip.
      const end = i < 6 || columns - i <= 8 ? i + 1 : Math.min(columns - 8, i + 24)
      next = end
      const box = new T.Box3()
      // Include both boundary columns. Intermediate rows lie on the segment.
      for (let u = i; u <= end; u++) {
        box.expandByPoint(point.fromBufferAttribute(pos, u * rows))
        box.expandByPoint(point.fromBufferAttribute(pos, u * rows + nearRows - 1))
      }
      // Swell, horizontal displacement and swash combined stay below 1 m.
      strips.push({ box: box.expandByScalar(1), start: i * nearStride, end: end * nearStride })
    }
  }
  g.setIndex(new T.BufferAttribute(near, 1))
  const horizon = new T.BufferGeometry()
  horizon.setAttribute('position', pos)
  horizon.setAttribute('uv', g.attributes.uv)
  horizon.setIndex(new T.BufferAttribute(far, 1))
  const offshore = new T.Mesh(horizon, water.material)
  offshore.name = 'Open Pacific'
  water.add(offshore)
  const frustum = new T.Frustum()
  const matrix = new T.Matrix4()
  // This also runs for reflected and through-window views. Never reuse the
  // main camera's range or change the mesh visibility for the next camera.
  water.onBeforeRender = (_, __, camera) => {
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(water.matrixWorld)
    frustum.setFromProjectionMatrix(matrix)
    let first = near.length, last = 0
    for (const strip of strips) {
      if (!frustum.intersectsBox(strip.box)) continue
      first = Math.min(first, strip.start)
      last = strip.end
    }
    g.setDrawRange(first, Math.max(0, last - first))
  }
}
