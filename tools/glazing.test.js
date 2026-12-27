import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3, WebGLRenderTarget } from '../public/three.module.min.js'
import { panes, glazing, reflectedView } from '../public/island/glazing.js'
import { projection } from '../public/island/showrooms.js'

test('cropped reflection meets the actual pane for offset entrances and oblique visitors', () => {
  const cam = new PerspectiveCamera()
  for (const entry of [0, 0.87, 7.83])
    for (const setback of [0.024, 0.101, 0.56, 2.453]) {
      const room = { w: 8, spec: { entry, depth: 11 }, panels: panes(setback, 8, 3) }
      for (const eye of [new Vector3(entry, 1.57, -0.37), new Vector3(entry - 1.29, 1.57, -4.16)]) {
        const left = 0.87,
          right = 6.7,
          bottom = 0.45,
          top = 2.79
        reflectedView(projection, cam, room, eye, left, right, bottom, top)
        for (const u of [left, 2, right])
          for (const v of [bottom, 1.6, top]) {
            const point = new Vector3(entry + room.w * 0.5 - u, v, 0)
            const incident = point.sub(eye).normalize()
            const pane = eye.clone().addScaledVector(incident, (setback - eye.z) / incident.z)
            const reflected = incident.clone().reflect(new Vector3(0, 0, 1))
            for (const t of [0, 2.1]) {
              const uv = pane.clone().addScaledVector(reflected, t).project(cam)
              assert.ok(Math.abs(uv.x - (1 - (2 * (u - left)) / (right - left))) < 1e-10)
              assert.ok(Math.abs(uv.y - ((2 * (v - bottom)) / (top - bottom) - 1)) < 1e-10)
              if (!t) assert.ok(Math.abs(uv.z + 1) < 1e-10)
            }
          }
      }
    }
})
test('open door rays bypass the mirror, moving and changing light refresh it, failures restore state', () => {
  const { outside, capture } = glazing(new WebGLRenderTarget(16, 16), true, projection)
  const room = {
    w: 4,
    h: 3,
    spec: { entry: 0, depth: 8 },
    panels: panes(
      [
        [-1.5, 0, 0.08, 1, 3],
        [1.5, 0, 0.08, 1, 3],
      ],
      4,
      3,
    ),
  }
  const eye = new Vector3(0, 1.57, -1.4),
    sun = new Vector3(0, 1, 0),
    space = {}
  let calls = 0,
    target = 'main'
  const renderer = {
    shadowMap: { needsUpdate: true },
    getRenderTarget: () => target,
    setRenderTarget: (t) => {
      target = t
    },
    render() {
      assert.equal(outside.visible, false)
      this.shadowMap.needsUpdate = false
      calls++
    },
  }
  function draw(left = 0, right = 4, on = true) {
    capture(renderer, room, space, eye, left, right, 0, 3, on, sun, 1)
    return outside.material.uniforms.count.value
  }
  assert.equal(draw(1.5, 2.5), 0)
  assert.equal(draw(0, 4, false), 0)
  assert.equal(calls, 0)
  assert.equal(draw(), 2)
  draw()
  assert.equal(calls, 1)
  eye.x += 0.24
  draw()
  sun.z = 0.13
  draw()
  assert.equal(calls, 3)
  renderer.render = () => {
    throw Error('interrupted')
  }
  assert.throws(() => draw(0.1, 3.91), /interrupted/)
  assert.equal(outside.visible, true)
  assert.equal(target, 'main')
  assert.equal(renderer.shadowMap.needsUpdate, true)
  assert.deepEqual(panes(0, 4, 3), [])
  assert.throws(
    () =>
      panes(
        [
          [1, 0, 0.2, 2, 3],
          [-1, 0, 0.1, 2, 3],
        ],
        4,
        3,
      ),
    RangeError,
  )
})
