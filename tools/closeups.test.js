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
