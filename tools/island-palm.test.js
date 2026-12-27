import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../public/three.module.min.js'
import { fronds } from '../public/island/palm.js'
import { visibility } from '../public/visibility.js'
import { rand, reseed } from '../public/geometry.js'

for (const phone of [false, true]) {
  test(
    (phone ? 'Mobile' : 'Desktop') +
      ' keeps a folded crown on the trunk through distance and altitude changes',
    () => {
      reseed(314)
      const expected = rand()
      reseed(314)
      const g = fronds(phone)
      assert.equal(rand(), expected)
      assert.deepEqual(g.attributes.position.array, fronds(phone).attributes.position.array)
      const { position, uv, normal, rib } = g.attributes
      assert.equal(g.userData.palmLOD, undefined)
      assert.equal(rib.count, position.count)
      assert.equal(uv.count, position.count)
      const bases = new Set()
      for (let i = 1; i < position.count; i += 3) {
        assert.ok(normal.getY(i) > 0)
        assert.ok(position.getY(i) > (position.getY(i - 1) + position.getY(i + 1)) / 2)
        if (uv.getY(i) === 0) {
          assert.equal(new T.Vector3().fromBufferAttribute(position, i).length(), 0)
          bases.add(rib.getX(i))
        }
      }
      assert.ok(bases.size >= 16)
      assert.ok(g.index.count / 3 <= (phone ? 320 : 600))
      const scene = new T.Scene()
      const manager = visibility(scene, false)
      const root = new T.Vector3(24, 15, 6)
      const placement = new T.Matrix4().setPosition(root)
      manager.add(g, new T.MeshLambertMaterial(), [[placement, new T.Color(0xffffff), 975]], true)
      const camera = new T.PerspectiveCamera(65, 1.5, 0.15, 16000)
      const mesh = scene.children[0]
      for (const height of [3.8, 20.9, 21.1, 46]) {
        for (const distance of [121, 80, 55, 49, 46, 35, 15, 6]) {
          camera.position.set(root.x, height, root.z + distance)
          camera.lookAt(root)
          camera.updateMatrixWorld()
          manager.update(camera)
          assert.equal(mesh.count, 1)
          assert.equal(mesh.visible, true)
          assert.deepEqual([...mesh.instanceMatrix.array], placement.elements)
        }
      }
    },
  )
}
