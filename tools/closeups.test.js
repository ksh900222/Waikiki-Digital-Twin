import { gunzipSync } from 'node:zlib'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { unpack } from '../public/closeups.js'

for (const [file, heights] of [
  ['pedestrians', [1.79, 1.66, 1.73, 1.81]],
  ['sedan', [1.45]],
  ['fleet', [2, 1.61, 1.88, 1.62]],
]) {
  test(file + ' packed meshes have valid indices, UVs and ground contact', () => {
    const bytes = readFileSync(new URL('../public/assets/' + file + '.bin', import.meta.url))
    const models = unpack(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length))
    assert.equal(models.length, heights.length)
    models.forEach((g, i) => {
      const { normal, position, uv } = g.attributes
      assert.equal(normal.count, position.count)
      assert.equal(uv.count, position.count)
      assert.ok(g.index.array.every((k) => k < position.count))
      assert.equal(g.index.count % 3, 0)
      assert.ok(g.index.count > 54000)
      g.computeBoundingBox()
      assert.equal(g.boundingBox.min.y, 0)
      assert.ok(Math.abs(g.boundingBox.max.y - heights[i]) < 0.015)
      if (file === 'sedan') assert.ok(Math.abs(g.boundingBox.max.x - g.boundingBox.min.x - 4.79) < 0.003)
    })
  })
}

test('Distant fleet and pedestrian triangles use the matching full-size vertex streams', () => {
  const bytes = gunzipSync(readFileSync(new URL('../public/island/distant.bin', import.meta.url)))
  let offset = 0
  for (const file of ['sedan', 'fleet', 'pedestrians']) {
    const buffer = readFileSync(new URL('../public/assets/' + file + '.bin', import.meta.url))
    for (const g of unpack(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength))) {
      const n = bytes.readUInt32LE(offset)
      assert.ok(n > 0 && n % 3 === 0 && n < g.index.count / 3)
      const indices = new Uint16Array(bytes.buffer, bytes.byteOffset + offset + 4, n)
      assert.ok(indices.every((k) => k < g.attributes.position.count))
      g.computeBoundingBox()
      const full = g.boundingBox.clone()
      const point = full.min.clone()
      const simplified = full.clone().makeEmpty()
      for (const k of indices) simplified.expandByPoint(point.fromBufferAttribute(g.attributes.position, k))
      assert.ok(full.min.distanceTo(simplified.min) < 0.09)
      assert.ok(full.max.distanceTo(simplified.max) < 0.09)
      offset += n * 2 + 4
    }
  }
  assert.equal(offset, bytes.length)
})
