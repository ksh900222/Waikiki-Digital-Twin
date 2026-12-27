import { mirrorLens } from '../public/island/wallMirror.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from '../public/three.module.min.js'
import { projection } from '../public/island/showrooms.js'
import { fit } from '../public/island/tenants.js'

test('The off-axis frustum maps every door corner exactly at eye level or off to one side', () => {
  const cam = new PerspectiveCamera()
  for (const x of [-7.4, 0, 3.2])
    for (const y of [0.35, 1.6, 4.2])
      for (const d of [0.17, 3.9, 33]) {
        projection(cam, x, y, d, 6, 3, 9)
        cam.updateMatrixWorld()
        for (const s of [-1, 1])
          for (const k of [-1, 1]) {
            const point = new Vector3(3 * s, 1.5 + 1.5 * k, 0).project(cam)
            assert.ok(point.distanceTo(new Vector3(s, k, -1)) < 1e-10)
          }
      }
})
test('Sideways walking reveals merchandise at different depths behind the same glass', () => {
  const cam = new PerspectiveCamera()
  const move = (x) => {
    projection(cam, x, 1.55, 3, 5, 3, 10)
    cam.updateMatrixWorld()
    return [0, -0.9, -6].map((z) => new Vector3(0, 1.55, z).project(cam).x)
  }
  const [glass, shelf, wall] = move(1.2)
  assert.ok(Math.abs(glass) < 1e-10 && shelf > 0 && wall > shelf)
  assert.deepEqual(move(0), [0, 0, 0])
})
test('The Kaʻiulani tenant schedule distinguishes all thirteen bays and the deeper sales floors', () => {
  const shops = {
    'HI PARADISE': 'bag',
    'Häagen-Dazs': 'gelato',
    'AKELA JEWELRY': 'jewel',
    'Angels by the Sea': 'dress',
    'Kawaii Kawaii': 'card',
    'O’NEILL': 'surf',
    'JUST FUN SOCKS': 'sock',
    'CHAPEL HATS': 'hat',
    crocs: 'shoe',
    'Hawaii’s Gold & Gems': 'jewel',
    'Kai Fresh': 'juice',
    'Hawaiian Casuals': 'corner',
    'ABC STORES': 'market',
  }
  for (const [name, type] of Object.entries(shops)) {
    const spec = fit(name, 0, 4)
    assert.equal(spec.type, type)
    assert.ok(spec.featured && spec.depth > 3.8 && spec.depth <= (type === 'corner' ? 24 : 13.2))
    assert.ok(spec.width >= 4 + 2 * Math.abs(spec.entry))
    assert.deepEqual(fit(name, 0, 4), spec)
  }
  assert.equal(fit('Häagen-Dazs', 3, 5).layout, 'right')
  assert.equal(fit('JUST FUN SOCKS', 2, 4).layout, 'island')
  assert.equal(fit('CHAPEL HATS', 2, 4).layout, 'round')
})
test('The door into Hy’s main room is offset from the lounge and bar', () => {
  const { entry, width, depth } = fit("Hy's Steakhouse", 3, 8.43)
  assert.ok(entry > width / 4 && entry + 8.43 / 2 < width / 2)
  assert.ok(Math.abs(width / depth - 409 / 346) < 0.0001)
})

test('A side mirror reflects the eye and aligns all four edges even off axis', () => {
  const center = new Vector3(-1.492, 1.747, -2.387),
    d = 0.616
  const lens = new PerspectiveCamera()
  for (const eye of [new Vector3(0.16, 1.57, -2.25), new Vector3(-0.82, 1.45, -1.48)]) {
    assert.ok(mirrorLens(lens, center, d, eye, projection))
    assert.ok(Math.abs(lens.position.x + eye.x - 2 * center.x) < 1e-9)
    for (const x of [-1, 1])
      for (const y of [-1, 1]) {
        const corner = center
          .clone()
          .add(new Vector3(0, (y * d) / 2, (x * d) / 2))
          .project(lens)
        assert.ok(Math.hypot(corner.x - x, corner.y - y) < 1e-6)
      }
  }
  assert.equal(mirrorLens(lens, center, d, center, projection), false)
})
