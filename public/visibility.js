import * as T from './three.module.min.js'

// Pack visible instances into a contiguous range for each shared mesh.
// Cull tiles rather than individual props. The guard band covers nearby
// shadow casters, the longest balconies and motion before the next refresh.
export function visibility(scene, close, compact = false) {
  const batches = []
  const projection = new T.Matrix4(),
    frustum = new T.Frustum()
  const origin = new T.Vector3(1e6, 0, 0),
    look = new T.Vector3(),
    direction = new T.Vector3()
  let fov, aspect
  function add(g, material, items, detailed = false) {
    const object = new T.InstancedMesh(g, material, items.length)
    object.name = g.name || g.type
    if (g.customDepthMaterial) object.customDepthMaterial = g.customDepthMaterial
    object.frustumCulled = false
    object.castShadow = object.receiveShadow = !g.userData.noShadow
    object.instanceMatrix.setUsage(T.DynamicDrawUsage)
    object.setColorAt(0, items[0][1])
    object.instanceColor.setUsage(T.DynamicDrawUsage)
    object.userData.skipMirror = close
    const bed = g.userData.smallPlants
    // Small, dense meshes can share a 48 m tile with a visible object
    // while lying entirely behind the eye. Keep the original range and
    // broad phase, then test only those expensive instances individually.
    const refine = detailed && (bed || g.userData.fronds || ['Basalt', 'Lounger cushion', 'Headrest', 'Pool parasol'].includes(g.name))
    const bounds = refine ? [] : null
    if (refine && !g.boundingSphere) g.computeBoundingSphere()
    const tile = bed || g.userData.palmLOD ? 10 : compact ? 14 : 48
    const cells = new Map()
    for (const [m, c, distance] of items) {
      const x = Math.floor(m.elements[12] / tile),
        z = Math.floor(m.elements[14] / tile)
      const key = x + ':' + z + ':' + distance
      if (!cells.has(key))
        cells.set(key, {
          center: new T.Vector3((x + 0.5) * tile, bed ? 4 : compact ? 5 : 14, (z + 0.5) * tile),
          distance,
          items: [],
        })
      cells.get(key).items.push([m, c])
    }
    const matrices = new Float32Array(items.length * 16),
      colors = new Float32Array(items.length * 3)
    let i = 0
    for (const cell of cells.values()) {
      cell.start = i
      let radius = bed ? 8 : compact ? 12 : 36
      const pos = new T.Vector3()
      for (const [m, c] of cell.items) {
        if (refine) bounds.push(g.boundingSphere.clone().applyMatrix4(m))
        m.toArray(matrices, i * 16)
        c.toArray(colors, i * 3)
        radius = Math.max(
          radius,
          pos.setFromMatrixPosition(m).distanceTo(cell.center) + m.getMaxScaleOnAxis(),
        )
        i++
      }
      cell.end = i
      cell.sphere = new T.Sphere(cell.center, radius + (bed ? 7 : compact ? 12 : 30))
      delete cell.items
    }
    batches.push({ object, cells: [...cells.values()], matrices, colors, bounds })
    scene.add(object)
  }
  const test = new T.Sphere()
  function update(camera) {
    camera.getWorldDirection(direction)
    if (
      origin.distanceToSquared(camera.position) < 36 &&
      direction.dot(look) > 0.9986 &&
      fov === camera.fov &&
      aspect === camera.aspect
    )
      return
    origin.copy(camera.position)
    look.copy(direction)
    fov = camera.fov
    aspect = camera.aspect
    frustum.setFromProjectionMatrix(
      projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    for (const { object, cells, matrices, colors, bounds } of batches) {
      let count = 0
      for (const { sphere, center, distance, start, end } of cells) {
        const lod = object.geometry.userData.palmLOD
        if (lod) {
          const nearby = origin.y < 21 && center.distanceToSquared(origin) < 48 * 48
          if (nearby !== (lod === 'near')) continue
        }
        // Keep the previous viewing distance while tightening the frustum around small details.
        const range =
          distance +
          (object.geometry.userData.smallPlants
            ? sphere.radius - 7
            : compact
              ? Math.max(43, sphere.radius - 23)
              : sphere.radius - (close ? 23 : 0))
        if (center.distanceToSquared(origin) > range * range || !frustum.intersectsSphere(sphere)) continue
        if (bounds) {
          for (let i = start; i < end; i++) {
            test.copy(bounds[i])
            // Six metres of travel, a 3° turn, wind and nearby shadows.
            test.radius += 10 + 0.062 * origin.distanceTo(test.center)
            if (!frustum.intersectsSphere(test)) continue
            object.instanceMatrix.array.set(matrices.subarray(i * 16, i * 16 + 16), count * 16)
            object.instanceColor.array.set(colors.subarray(i * 3, i * 3 + 3), count * 3)
            count++
          }
          continue
        }
        object.instanceMatrix.array.set(matrices.subarray(16 * start, 16 * end), count * 16)
        object.instanceColor.array.set(colors.subarray(3 * start, 3 * end), count * 3)
        count += end - start
      }
      object.count = count
      object.visible = count > 0
      if (count)
        for (const attr of [object.instanceMatrix, object.instanceColor]) {
          attr.clearUpdateRanges()
          attr.addUpdateRange(0, count * attr.itemSize)
          attr.needsUpdate = true
        }
    }
  }
  return { add, update }
}
