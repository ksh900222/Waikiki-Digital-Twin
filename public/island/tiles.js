import { diningRoom } from './dukesPlan.js'
import { occluders, hidden } from './culling.js'
import * as T from '../three.module.min.js'
import { buildTile } from './details.js'

async function read(name, size, signal) {
  const response = await fetch('island/' + name + '.bin', { signal })
  if (!response.ok) throw Error(name + ' ' + response.status)
  const raw = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  return [
    new Uint8Array(raw, 0, size * size),
    JSON.parse(new TextDecoder().decode(new Uint8Array(raw, size * size))),
  ]
}
function field(bytes, side) {
  const t = new T.DataTexture(bytes, side, side, T.RedFormat)
  t.magFilter = t.minFilter = T.LinearFilter
  t.needsUpdate = true
  return t
}
const [light, { keys, barriers: shells }] = await read('base', 512)
// The baked tower outline predates the walk-through beach entrance.
const barriers = shells.filter(([x, z, u, v]) => !diningRoom((x + u) / 2, (z + v) / 2))
const available = new Set(keys)
const page = field(new Uint8Array(640 * 640), 640)
export const indirect = {
  wide: { value: field(light, 512) },
  localSky: { value: page },
  anchor: { value: new T.Vector2() },
}
const key = (i, j) => i + '_' + j

// A 5x5 page table centred on the eye. Zero means missing and falls back
// to the full city field until the corresponding 80 m cell arrives.
function upload(cache, i, j) {
  const data = page.image.data
  data.fill(0)
  for (let x = 0; x < 5; x++)
    for (let y = 0; y < 5; y++) {
      const src = cache.get(key(i + x - 2, j + y - 2))?.light
      if (!src) continue
      for (let r = 0; r < 128; r++)
        data.set(src.subarray(128 * r, 128 * r + 128), (128 * y + r) * 640 + 128 * x)
    }
  page.needsUpdate = true
  indirect.anchor.value.set((i - 2) * 80, (j - 2) * 80)
}

export function stream(scene, map, assets, compact) {
  const cache = new Map(),
    pending = new Map(),
    retries = new Map()
  let dirty = true,
    lastX = 1e5,
    lastZ = 1e5,
    oldI,
    oldJ,
    oldY = 0,
    farView = false,
    stamp = 0
  const stats = {
    loaded: 0,
    disposed: 0,
    errors: 0,
    resident: 0,
    pending: 0,
    occluded: 0,
    instances: 0,
    bytes: 0,
  }
  const dir = new T.Vector3(),
    lastDir = new T.Vector3(),
    frustum = new T.Frustum(),
    matrix = new T.Matrix4()
  let wanted = []
  function pump() {
    while (wanted.length && pending.size < 5) {
      const id = wanted.shift()
      if (pending.has(id) || cache.has(id) || performance.now() < retries.get(id)) continue
      const controller = new AbortController()
      pending.set(id, controller)
      read('tiles/' + id, 128, controller.signal)
        .then(([light, rows]) => {
          if (controller.signal.aborted) return
          const cell = buildTile(scene, map, assets, rows, compact)
          cache.set(id, { ...cell, light })
          stats.loaded++
          dirty = true
          retries.delete(id)
        })
        .catch((e) => {
          if (controller.signal.aborted) return
          stats.errors++
          retries.set(id, performance.now() + 4000)
          console.warn('Detail tile', id, e)
        })
        .finally(() => {
          pending.delete(id)
          pump()
        })
    }
  }
  function update(camera) {
    const { x, z, y } = camera.position
    const i = Math.floor(x / 80),
      j = Math.floor(z / 80),
      now = performance.now()
    camera.getWorldDirection(dir)
    const moved = Math.hypot(x - lastX, z - lastZ)
    const turn = dir.dot(lastDir)
    const air = y > 155
    if (
      air !== farView ||
      i !== oldI ||
      j !== oldJ ||
      Math.abs(y - oldY) > 14 ||
      now - stamp > 900 ||
      turn < 0.8 ||
      moved > 6
    ) {
      farView = air
      const speed = moved > 0.1 && moved < 40 ? 22 / moved : 0
      const fx = x + dir.x * 37 + (x - lastX) * speed,
        fz = z + dir.z * 37 + (z - lastZ) * speed
      const candidates = []
      if (!air)
        for (let u = i - 3; u <= i + 3; u++)
          for (let v = j - 3; v <= j + 3; v++) {
            const id = key(u, v)
            if (!available.has(id)) continue
            const a = 80 * u + 40,
              b = 80 * v + 40
            const here = Math.hypot(a - x, b - z),
              ahead = Math.hypot(a - fx, b - fz)
            if (here < 183 || ahead < 158) candidates.push([id, here * 0.68 + ahead * 0.32])
          }
      candidates.sort((a, b) => a[1] - b[1])
      wanted = candidates.map((row) => row[0])
      for (const [id, cell] of cache) {
        const [u, v] = id.split('_').map(Number)
        if (!air && Math.hypot(80 * u + 40 - x, 80 * v + 40 - z) < 228) continue
        cell.dispose()
        cache.delete(id)
        stats.disposed++
        dirty = true
      }
      for (const [id, c] of pending) if (!wanted.includes(id)) c.abort()
      pump()
      stamp = now
      if (i !== oldI || j !== oldJ) dirty = true
      oldI = i
      oldJ = j
    }
    stats.pending = pending.size + wanted.length
    if (
      !dirty &&
      moved < 0.9 &&
      Math.abs(y - oldY) < 1.2 &&
      turn > 0.9992 &&
      camera.fov === stats.fov &&
      camera.aspect === stats.aspect
    )
      return
    if (dirty) upload(cache, i, j)
    dirty = false
    lastX = x
    lastZ = z
    oldY = y
    lastDir.copy(dir)
    Object.assign(stats, {
      resident: cache.size,
      fov: camera.fov,
      aspect: camera.aspect,
      instances: 0,
      occluded: 0,
      bytes: 0,
    })
    frustum.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    const walls = occluders(barriers, x, z, y)
    for (const tile of cache.values()) tile.visible(camera.position, frustum, walls, hidden, stats)
    stats.bytes += cache.size * 16384
  }
  return { update, stats }
}
