import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../public/three.module.min.js'
import { visibility } from '../public/visibility.js'
import { oceanRange } from '../public/island/oceanRange.js'
import { contactPass } from '../public/contact.js'

test('Ocean range preserves every triangle and reopens after a reverse view', () => {
  const g = new T.PlaneGeometry(10, 160, 10, 160)
  g.rotateX(-Math.PI / 2)
  const original = g.index.array
  const water = new T.Mesh(g)
  oceanRange(water, 11, 8)
  const far = water.children[0].geometry
  assert.equal(far.attributes.position, g.attributes.position)
  assert.equal(far.attributes.uv, g.attributes.uv)
  for (let i = 0; i < 160; i++) {
    const strip = [...g.index.array.slice(i * 42, (i + 1) * 42), ...far.index.array.slice(i * 18, (i + 1) * 18)]
    assert.deepEqual(strip, [...original.slice(i * 60, (i + 1) * 60)])
  }
  const camera = new T.PerspectiveCamera(45, 1, 0.1, 500)
  function draw(x, y, z) {
    camera.position.set(x, y, z)
    camera.lookAt(x, 0, z)
    camera.updateMatrixWorld()
    water.onBeforeRender(null, null, camera)
    return { ...g.drawRange }
  }
  assert.equal(draw(100, 5, 0).count, 0)
  const close = draw(0, 4, 0)
  assert.ok(close.count > 0 && close.count < g.index.count)
  assert.deepEqual(draw(0, 240, 0), { start: 0, count: g.index.count })
  assert.deepEqual(draw(0, 4, 0), close)
})

test('The shop shares the main color target but uses its own depth range', () => {
  const scene = new T.Scene(), room = new T.Scene()
  const street = new T.PerspectiveCamera(60, 1, 0.15, 16500)
  const inside = new T.PerspectiveCamera(83, 1, 0.025, 60)
  const frames = []
  let ratio = 1.4
  const renderer = {
    capabilities: { maxSamples: 4 },
    info: { autoReset: true },
    getPixelRatio: () => ratio,
    getDrawingBufferSize: (size) => size.set(546, 968),
    setRenderTarget(target) { this.target = target },
    render(world, camera) {
      frames.push([this.target, world, camera, world.children[0]?.material.uniforms.clip.value.toArray()])
    },
  }
  const show = contactPass(renderer, scene, street, { name: 'phone' }, { distance: () => -50 }, 0.49)
  show()
  show(room, inside)
  assert.ok(frames[0][0].depthTexture)
  assert.equal(frames[0][0], frames[2][0])
  assert.equal(frames[2][1], room)
  assert.deepEqual(frames[1][3], [0.15, 16500])
  assert.deepEqual(frames[3][3], [0.025, 60])
  ratio = 0.85
  show()
  assert.equal(frames.length, 5)
  assert.equal(frames[4][0], null)
  assert.equal(frames[4][1], scene)
})


test('Dense props in one tile return when turning around without replacing their colors', () => {
  const scene = new T.Scene()
  const manager = visibility(scene, false)
  const geometry = new T.BoxGeometry()
  geometry.userData.smallPlants = true
  const items = [1, 9].map((z) => [new T.Matrix4().makeTranslation(4, 2, z), new T.Color(z, 0, 0), 40])
  const camera = new T.PerspectiveCamera(45, 1, 0.1, 100)
  manager.add(geometry, new T.MeshBasicMaterial(), items, true)
  const mesh = scene.children[0]
  camera.position.set(4, 2, 24)
  manager.update(camera)
  assert.equal(mesh.count, 2)
  camera.rotation.y = Math.PI
  manager.update(camera)
  assert.equal(mesh.count, 0)
  camera.rotation.y = 0
  manager.update(camera)
  assert.equal(mesh.count, 2)
  assert.equal(mesh.instanceColor.getX(1), 9)
})
