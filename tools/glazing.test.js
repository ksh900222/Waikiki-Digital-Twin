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

test('209 Kaiulani side pane reflects from the same aisle as the street pane', async () => {
  const { corner209, uplift } = await import('../public/island/kaiulani209.js')
  const rooms = []
  function frame(x = 0, z = 0, a = 0) {
    return new Proxy(
      {
        sub: (u, v, r = 0) =>
          frame(x + Math.cos(a) * u + Math.sin(a) * v, z + Math.cos(a) * v - Math.sin(a) * u, a + r),
        room: (u, y, v, w, h, name, tile, glass) =>
          rooms.push({
            x: x + u,
            z: z + v,
            a,
            w,
            h,
            name,
            panels: panes(glass, w, h),
            spec: { entry: 0, depth: 5.92 },
          }),
      },
      { get: (obj, key) => obj[key] ?? (() => {}) },
    )
  }
  corner209(frame())
  const [front, side] = rooms
  assert.equal(front.name, uplift)
  assert.equal(side.name.main, uplift)
  assert.equal(side.a, Math.PI / 2)
  assert.equal(front.panels.length, 4)
  assert.equal(side.panels.length, 3)
  const origin = (side.returnOrigin = side.name.returnOrigin)
  assert.ok(Math.abs(side.x - front.x - front.w / 2) < 1e-9)
  assert.ok(Math.abs(side.z - front.z + side.w / 2) < 1e-9)
  assert.deepEqual(origin, { x: front.w / 2, z: -side.w / 2 })
  const cam = new PerspectiveCamera()
  for (const visitor of [new Vector3(-0.68, 1.57, -2.042), new Vector3(1.33, 1.57, -0.392)]) {
    const eye = new Vector3(origin.z - visitor.z, visitor.y, visitor.x - origin.x)
    reflectedView(projection, cam, side, eye, 0, side.w, 0, side.h)
    const offset = side.panels[0][2]
    assert.ok(
      cam.position.distanceTo(new Vector3(2 * (origin.x + offset) - visitor.x, visitor.y, visitor.z)) < 1e-8,
    )
    for (const u of [0, 0.5, 1]) {
      const target = new Vector3(origin.x, 1.57, origin.z + side.w * (u - 0.5))
      const ray = target.sub(visitor).normalize()
      const hit = visitor.clone().addScaledVector(ray, (offset - eye.z) / ray.x)
      const uv = hit.addScaledVector(ray.reflect(new Vector3(1, 0, 0)), 1.2).project(cam)
      assert.ok(Math.abs(uv.x - (1 - 2 * u)) < 1e-8)
    }
  }
})

test('345 Royal Hawaiian opens both suites onto the avenue and reflects the corner on the left', async () => {
  const { avenueFront, noa, collective, noaDepth, galleryDepth } = await import('../public/island/royal345.js')
  const rooms = []
  function frame(x = 0, z = 0, a = 0) {
    return new Proxy({
      sub(u, v, r = 0) {
        return frame(x + Math.cos(a) * u + Math.sin(a) * v, z + Math.cos(a) * v - Math.sin(a) * u, a + r)
      },
      room(u, y, v, w, h, name, tile, glass, trim) {
        rooms.push({ x, z, a, w, h, name, trim, panels: panes(glass, w, h), spec: { entry: 0, depth: noaDepth } })
      },
    }, { get: (obj, key) => obj[key] ?? (() => {}) })
  }
  avenueFront({ frame: () => frame() })
  const [front, side, gallery] = rooms
  assert.equal(front.name, noa)
  assert.equal(gallery.name, collective)
  assert.equal(front.z, gallery.z)
  assert.ok(front.x + front.w / 2 < gallery.x - gallery.w / 2)
  assert.ok(Math.abs(gallery.w * galleryDepth - 568 * 0.3048 ** 2) < 1e-8)
  for (const room of [front, gallery]) {
    for (const [x, y, , w] of room.panels) if (y < 0) assert.ok(Math.abs(x) - w / 2 > room.trim[1])
  }
  assert.equal(side.name.main, noa)
  assert.equal(side.a, -Math.PI / 2)
  const origin = (side.returnOrigin = side.name.returnOrigin)
  assert.ok(Math.abs(side.x - front.x - origin.x) < 1e-8)
  assert.ok(Math.abs(side.z - front.z - origin.z) < 1e-8)
  const cam = new PerspectiveCamera()
  for (const visitor of [new Vector3(-1.11, 1.57, -3.01), new Vector3(1.27, 1.57, -10.45)]) {
    const eye = new Vector3(visitor.z - origin.z, visitor.y, origin.x - visitor.x)
    reflectedView(projection, cam, side, eye, 0, side.w, 0, side.h)
    const offset = side.panels[0][2]
    assert.ok(cam.position.distanceTo(new Vector3(2 * (origin.x - offset) - visitor.x, visitor.y, visitor.z)) < 1e-8)
    assert.ok(cam.getWorldDirection(new Vector3()).x > 0.9999)
  }
})

test('Hyatt 136 corner glass reflects the same sales floor at the mapped street angle', async () => {
  const { cornerOrigin } = await import('../public/island/hyattCorner.js')
  const { x, z, angle } = cornerOrigin
  const n = new Vector3(Math.sin(angle), 0, Math.cos(angle))
  const tangent = new Vector3(n.z, 0, -n.x)
  const side = { w: 8.94, h: 3.11, spec: { entry: 0, depth: 13.45 }, returnOrigin: cornerOrigin,
    panels: [[3.88, 0, 0.063, 1.11, 3.11]] }
  const cam = new PerspectiveCamera()
  for (const visitor of [new Vector3(8.36, 1.57, -5.18), new Vector3(1.5, 1.57, -3.73)]) {
    const rel = visitor.clone().sub(new Vector3(x, 0, z))
    const eye = new Vector3(rel.dot(tangent), visitor.y, rel.dot(n))
    reflectedView(projection, cam, side, eye, 0, side.w, 0, side.h)
    const expected = visitor.clone().addScaledVector(n, 2 * (0.063 - eye.z))
    assert.ok(cam.position.distanceTo(expected) < 1e-7)
  }
})
