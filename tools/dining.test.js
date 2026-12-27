import test from 'node:test'
import assert from 'node:assert/strict'
import { finishes, furnishDining } from '../public/island/dining.js'
import { fit } from '../public/island/tenants.js'

// Use the widths of the actual apertures in the deployed island model.
const widths = {
  'Kirin Restaurant': 12.86,
  'Acai Republic': 11.809999999999999,
  Zigu: 11.18,
  'In Between': 10.85,
  Hapas: 10.27,
  'Kamakura Surf + Dine': 10.049999999999999,
  'Piko Kitchen + Bar': 10.049999999999999,
  'Green Lady Cocktail Room': 9.79,
  'Honolulu Tavern': 9.54,
  Basalt: 9.2,
  Baikohken: 9.1,
  'MAUI BREWING CO.': 8.985,
  'Sushi Sho': 8.959999999999999,
  'Kai Poke': 8.75,
  'Tanaka of Tokyo': 8.75,
  'Kuhio Beach Grill': 8.549999999999999,
  SHOR: 8.526666666666666,
  "Kelley O'Neil's": 8.389999999999999,
  Hideout: 8.309999999999999,
  "Nana's Green Tea": 8.29,
  Umi: 8.28,
  'bb.q Chicken': 8.25,
  'Kaiwa teppan & sushi': 8.2,
  'Tim Ho Wan': 7.640000000000001,
  'Spada Bar & Restaurant': 7.32,
  'Aloha Greek': 9.94,
  Shingen: 9.1,
  'Tempura Kiki': 9.1,
  'Izakaya 855-ALOHA': 8.33,
  'Heavenly Island Lifestyle': 8.32,
  'Aloha Hot Dog & Banh Mi': 8.29,
  'Ribs & Broth': 8.29,
  'Camado Ramen Tavern': 8.16,
  'natuRe waikiki': 7.5,
}
function sample(name, w, seed = 0) {
  const spec = fit(name, 3, w, seed)
  const parts = [],
    bounds = [],
    light = []
  function frame(x = 0, z = 0, a = 0) {
    const c = Math.abs(Math.cos(a)),
      s = Math.abs(Math.sin(a))
    function put(kind, u, y, v, dx, dy, dz, color, ...r) {
      assert.ok([x, z, a, u, y, v, dx, dy, dz, color, ...r].every(Number.isFinite), name + ' ' + kind)
      assert.ok(Math.min(dx, dy, dz) > 0, name)
      parts.push({ kind, x, z, a, u, y, v, dx, dy, dz, color })
    }
    function foot(width, depth) {
      bounds.push([x, z, (width * c + depth * s) / 2, (width * s + depth * c) / 2])
    }
    return { put, foot, box: (...data) => put('box', ...data) }
  }
  assert.ok(
    furnishDining(
      { name, h: 3.11, spec },
      {
        frame,
        white: 0xffffff,
        ink: 0x111111,
        gold: 0xa07542,
        wood: 0x865346,
        till() {},
        bounce: (...v) => light.push(v),
      },
    ),
    name,
  )
  return { spec, bounds, parts, light }
}
test('Each dining room has a branch plan, bounded furniture and a walkable arrival point', () => {
  assert.deepEqual(Object.keys(finishes).sort(), Object.keys(widths).sort())
  assert.equal(furnishDining({ name: 'Other' }, {}), false)
  for (const [name, w] of Object.entries(widths)) {
    const { spec, bounds, light } = sample(name, w)
    assert.ok(bounds.length > 0, name)
    for (const [x, z, dx, dz] of bounds) {
      assert.ok(
        Math.abs(x) + dx < w / 2 + 0.05 && z + dz < 0.01 && z - dz > -spec.depth - 0.055,
        name + ' ' + [x, z, dx, dz, spec.depth],
      )
      assert.ok(Math.abs(x) > dx + 0.2 || Math.abs(z + 0.37) > dz + 0.2, name + ' entry')
    }
    assert.ok(light.flat().every(Number.isFinite))
  }
})
test('Integral grills, angled sushi counter and refrigerated display are separate physical objects', () => {
  const grill = sample('Tanaka of Tokyo', 8.75)
  assert.equal(grill.parts.filter((p) => p.kind === 'metal' && p.dx > 1.5 && p.dz > 1).length, 4)
  assert.equal(grill.light.length, 4)
  const sushi = sample('Sushi Sho', 8.96)
  assert.ok(sushi.parts.some((p) => p.kind === 'board' && p.a === -Math.PI / 4))
  assert.ok(sample('Hapas', 10.27).parts.some((p) => p.kind === 'glass' && p.dx > 3))
})
