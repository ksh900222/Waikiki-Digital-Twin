import { hyattMarket, marketFloor, cornerOrigin } from '../public/island/hyattCorner.js'
import { promenade, changFront, tees, abc, chang } from '../public/island/plazaWest.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { storeFinishes } from '../public/island/stores.js'
import { furnish } from '../public/island/furnish.js'
import { wellnessViews } from '../public/island/wellnessViews.js'
import { chronoViews } from '../public/island/chronoViews.js'
import { gemsViews } from '../public/island/gemsViews.js'
import { fit } from '../public/island/tenants.js'

import { boutiqueViews } from '../public/island/boutiques.js'

// Actual shop openings along the walkable route.
const widths = {
  Noa: 5.5372,
  'Pakalolo Collective': 4.0894,
  "Honolua Surf & Co": 4.48,
  "Hawaiian Aroma Caffe Beachcomber": 7.32,
  "Earl’s": 4.22,
  'Ohana Tattoo Company': 5.7,
  "Eggs 'n Things": 5.46, "Arnold's Beach Bar & Grill": 7.98,
  'Side Street Inn': 5.532,
  Bills: 5.532,
  'Le Blank Art': 6.371,
  Yukizaki: 5.136,
  'Hard Rock Cafe': 10.94,
  'Tommy Bahamas Restaurant and Bar': 17.76,
  Ross: 15.48,
  Golf: 6.38,
  'Coco Mango': 6.372,
  'Breakout Waikiki': 2.144,
  'Crazy Shirts': 7.452, 'ABC Stores 78': 8.69,
  Dior: 17.6,
  'Bottega Veneta': 5.46,
  Carludovica: 3.14,
  'Lemuria Crystal Shop': 3.972,
  'Pull-In': 5.814,
  'Island Uplift': 4.54,
  'iDo Laundry': 2.26,
  Suzies: 2.24,
  'Alo Cafe': 3.74,
  'Hoku Wireless': 5.48,
  "Smokey's": 4.46,
  'Kings & Queens': 8.526666666666666,
  alo: 6.42,
  'Tori Richard': 6.54,
  'Kai Aloha Supply': 5.46,
  'Florence Marine X': 5.48,
  'Hawaii Swim Collective': 4.46,
  'Hawaii’s Gold & Gems': 6.72,
  ROLEX: 8.75,
  TUDOR: 8.985,
  '123 Body & Feet Relaxation': 3.87,
  'Kawaii Kawaii': 4.22,
  'Angels by the Sea': 4.72,
  'La Pure Spa & Cafe': 8.29,
  'Asana Spa': 9.18,
  'Shirley Foot & Body Massage': 9.83,
  'Waikiki Wind Foot Massage': 8.91,
  'Mānoa Chocolate': 7.74,
  'Island Slippery': 8.94,
  Kahala: 7.920000000000001,
  ROXY: 8.193333333333333,
  'Sand People': 8.693333333333333,
  'SoHa Living': 6.26,
  'Reyn Spooner': 8.526666666666666,
  Noanoa: 8.24,
  'Sunshine Swimwear': 9.049999999999999,
  '123 Waikiki Mart': 9.44,
  '123 Store': 7.550000000000001,
  'CHAPEL HATS': 4.72,
  'O’NEILL': 6.22,
  'AKELA JEWELRY': 3.72,
  'HI PARADISE': 3.72,
  'ABC STORES': 11.86,
  'Dean & Deluca': 8.44,
  'ABC Stores 17': 8.85,
  'ABC Stores 35': 13.01,
  'ABC Stores 52': 13.94,
  SEIKO: 4.86,
  'Nā Hōkū': 6.46,
  'Rip Curl': 9.86,
  'Best Hawaiian Ukulele': 7.96,
  'Under the Koa Tree': 8.2,
  'Blue Ginger': 10.77,
  'Kuhio Gift Outlet': 8.9,
  'Kira x miffy': 8.44,
}
function interiorReach(obstacles, w, d, views = {}, entry = 0, inside = (x) => Math.abs(x) <= w / 2 - 0.23) {
  const pending = new Set(Object.values(views))
  const free = (x, z) =>
    !obstacles.some(([a, b, dx, dz]) => Math.abs(a - x) < dx + 0.2 && Math.abs(b - z) < dz + 0.2)
  const visited = new Set(),
    todo = [[0, 0]]
  let reach = 0
  for (let i = 0; i < todo.length; i++) {
    const [u, v] = todo[i],
      key = u + ',' + v,
      x = entry + u * 0.12,
      z = -0.37 - v * 0.12
    if (visited.has(key) || !inside(x,z) || v < 0 || -z > d - 0.29) continue
    visited.add(key)
    if (!free(x, z)) continue
    for (const spot of pending) {
      const [label, u, v] = spot
      assert.ok(free(u, v), label + ' inside an obstacle')
      if (Math.hypot(u - x, v - z) < 0.12) pending.delete(spot)
    }
    reach = Math.max(reach, -z)
    todo.push([u + 1, v], [u - 1, v], [u, v + 1], [u, v - 1])
  }
  assert.deepEqual([...pending], [], 'Unreachable indoor position')
  return reach
}

test('retail interiors keep a walkable route past the window displays', (t) => {
  const ctx = { translate() {}, ellipse() {}, fill() {}, stroke() {}, fillRect() {}, fillText() {}, save() {}, beginPath() {}, rect() {}, clip() {}, restore() {} }
  const previous = globalThis.document
  t.after(() => {
    if (previous) globalThis.document = previous
    else delete globalThis.document
  })
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) }
  assert.deepEqual(Object.keys(storeFinishes).sort(), Object.keys(widths).sort())
  for (const [name, w] of Object.entries(widths)) {
    const spec = fit(name, 3, w),
      room = { name, w, h: 3.11, spec }
    const glass = { value: true }
    const model = furnish(room, { showrooms: { controls: { glass } } })
    try {
      const { width, depth } = spec
      if (name === 'ROLEX') {
        // The long counter is beside the green wall, clear of both
        // window chairs. The public aisle continues to the rear table.
        const [wall, desk, left, right, table] = room.obstacles
        assert.ok(wall[0] < desk[0] && desk[0] + desk[2] < -1.8)
        assert.ok(left[0] < table[0] && table[0] < right[0])
        for (const seat of [left, right]) assert.ok(seat[1] - seat[3] > desk[1] + desk[3])
        const cases = model.scene.children.filter((m) => m.material.defines.PLANTED_WALL)
        assert.equal(cases.length, 1)
        assert.equal(cases[0].count, 4)
      }
      if (name === 'Mānoa Chocolate') {
        // Both long racks must flank a continuous central aisle.
        const racks = room.obstacles.filter(([, , a, b]) => b > 3 && a < 0.3)
        assert.equal(racks.length, 2)
        assert.ok(racks[0][0] < 0 && racks[1][0] > 0)
        for (const [x, z, a, b] of room.obstacles) {
          if (z + b > -6.8) assert.ok(Math.abs(x) - a >= 1.25)
        }
      }
      if (name === 'Hawaii’s Gold & Gems') {
        const side = { ...room, returnView: true }
        const window = furnish(side, { showrooms: { controls: { glass } } })
        try {
          assert.equal(side.obstacles.length, 3)
          assert.deepEqual(side.obstacles, room.obstacles.slice(0, 3))
          assert.ok(room.obstacles.length > side.obstacles.length)
          for (const [x, , half] of side.obstacles) assert.ok(Math.abs(x + half - width / 2) < 0.01)
          assert.ok(window.scene.children.every((b) => b.instanceMatrix.array.every(Number.isFinite)))
        } finally {
          window.dispose()
        }
      }
      if (name === 'SEIKO') {
        assert.ok(room.obstacles.length >= 24)
        for (const [x, z, a, b] of room.obstacles)
          assert.ok(Math.abs(x) >= a + 0.2 || z + b < -2.7, 'Keep the door axis clear of the curved display')
      }
      assert.ok(
        interiorReach(
          room.obstacles,
          width,
          depth,
          wellnessViews[name] ?? chronoViews[name] ?? gemsViews[name] ?? boutiqueViews[name],
          spec.entry,
          name === hyattMarket ? marketFloor : undefined,
        ) >
          depth * 0.62,
        name,
      )
      for (const [x, z, a, b] of room.obstacles)
        assert.ok((name === hyattMarket
          ? marketFloor(x-a+.23,z+b-.23) && marketFloor(x+a-.23,z+b-.23)
          : Math.abs(x) + a <= width / 2 + 0.001) && z + b <= 0.001 && z - b >= -depth - 0.001, name)
      for (const batch of model.scene.children) {
        // Catch a missing dimension that shifts the colour into a scale slot.
        const matrix = batch.instanceMatrix.array
        assert.ok(matrix.every(Number.isFinite), name)
        assert.ok(matrix.every(v => Math.abs(v) <= Math.max(width, depth, 6) + 1), name)
        assert.ok(batch.instanceColor.array.every(Number.isFinite), name)
        assert.equal(batch.material.uniforms.reflections, glass)
      }
    } finally {
      model.dispose()
    }
  }
})

test('Hyatt 113 separates the reflective glass from the open entry and the portrait pier', async () => {
  const { kingsFront, kingsViews } = await import('../public/island/kings.js')
  const calls = []
  kingsFront({ room: (...args) => calls.push(args), solid() {}, box() {}, sign() {} },
    widths['Kings & Queens'], 3.79, 3.11, 6.1)
  assert.equal(calls.length, 1)
  const [, , , span, , name, , panes, [centre, radius]] = calls[0]
  assert.equal(name, 'Kings & Queens')
  assert.equal(panes.length, 2)
  const onGlass = (x) => panes.some(([u, , , w]) => Math.abs(x - u) < w / 2)
  assert.ok(onGlass(kingsViews.glass[1]))
  assert.ok(!onGlass(kingsViews.mural[1]))
  assert.ok(Math.abs(kingsViews.entry[1] - centre) < radius)
  for (const [x, , , w] of panes) {
    assert.ok(Math.abs(x) + w / 2 <= span / 2)
    assert.ok(x + w / 2 < centre - radius)
  }
})

test('ABC markets keep branch-specific glazing and orient the Koa entrance to the crosswalk', async () => {
  const { marketBranch, marketFront, marketViews, koaFrame } = await import('../public/island/abcMarkets.js')
  const [a, b, yaw] = koaFrame({frame: (...args) => args})
  assert.equal(a, 271.05)
  assert.equal(b, 115.7)
  assert.ok(Math.sin(yaw) < -0.73 && Math.cos(yaw) > 0.67)
  assert.equal(marketBranch(79.38, -241.03), undefined)
  for (const [x, z, number] of [[170.35, 26.49, 17], [505.85, 444, 35], [290.45, 103.03, 52]]) {
    const name = marketBranch(x, z)
    assert.equal(name, 'ABC Stores ' + number)
    const calls = []
    const front = {sub() {return this}, room(...args) {calls.push(args)}, solid() {}, box() {}, beam() {}, sign() {}, pole() {}, plant() {}, lamp() {}}
    marketFront(front, name, widths[name] + 0.14, 4.1)
    assert.equal(calls.length, number === 17 ? 2 : 1)
    if (number === 17) {
      assert.deepEqual(calls[1][5], {main:name, returnOrigin:cornerOrigin})
      const {x,z,angle}=cornerOrigin
      assert.ok(!marketFloor(x,z))
      assert.ok(marketFloor(x-Math.sin(angle),z-Math.cos(angle)))
      assert.ok(calls[1][7].every(([u,,,w]) => Math.abs(u)-w/2 > 3.26))
    }
    const [, , , w, , title, , glass, [centre, radius]] = calls[0]
    assert.equal(title, name)
    assert.equal(w, widths[name])
    assert.ok(Math.abs(marketViews[name].entry[1] - centre) < radius)
    assert.ok(glass.some(([u,,,len]) => Math.abs(u - marketViews[name].glass[1]) < len/2))
    for (const [u,,,len] of glass) assert.ok(Math.abs(u - centre) >= radius + len/2)
  }
})

test('Royal Hawaiian deli keeps the entry left of its pier and the tote display behind glass', async () => {
  const { deli, deliFront, deliViews } = await import('../public/island/delicatessen.js')
  const calls = []
  const cart = { pole() {}, box() {}, block() {}, plant() {} }
  deliFront({ room: (...args) => calls.push(args), solid() {}, box() {}, sign() {}, sub: () => cart },
    widths[deli], 3.79, 3.11, 6.1)
  const [, , , width, , name, , [[x, , , span]], [centre, radius]] = calls[0]
  assert.equal(name, deli)
  assert.equal(fit(name, 3, width).entry, 0)
  assert.ok(centre + radius < x - span / 2)
  assert.ok(Math.abs(deliViews.entry[1] - centre) < radius)
  assert.ok(Math.abs(deliViews.glass[1] - x) < span / 2)
})

test('159 Kaiulani splits the Kuhio frontage and keeps all three entrance paths clear of glass', async () => {
  const { units, aloCafe, hoku, smoke, laneFront, laneViews } = await import('../public/island/kaiulani159.js')
  const { panes } = await import('../public/island/glazing.js')
  const rooms = []
  function facade(offset) {
    return {
      sub(x) { return facade(offset + x) },
      room(...args) { rooms.push([offset, ...args]) },
      box() {}, solid() {}, sign() {}, pole() {}, pane() {},
    }
  }
  laneFront(facade(0), hoku, 9.63)
  assert.deepEqual(rooms.map(r => r[6]), [hoku, aloCafe])
  assert.ok(rooms[0][0] + rooms[0][4] / 2 < rooms[1][0] - rooms[1][4] / 2)
  laneFront(facade(0), aloCafe, 9.15)
  laneFront(facade(0), smoke, 9.15)
  assert.deepEqual(rooms.map(r => r[6]), [hoku, aloCafe, smoke])
  for (const [, , , , w, h, name, , panels, [x, radius]] of rooms) {
    assert.equal(w, widths[name])
    assert.equal(x, units[name][1])
    assert.ok(Math.abs(laneViews[name].entry[1] - x) < radius)
    const windows = panes(panels, w, h).filter(([, y, , , height]) => y < height / 2)
    assert.ok(windows.every(([u, , , span]) => Math.abs(u - x) >= radius + span / 2))
    assert.ok(windows.some(([u, , , span]) => Math.abs(u - laneViews[name].glass[1]) < span / 2))
  }
})

test('151 Kaʻiulani reserves the north frontage, with two clear doors inset behind privacy glazing', async () => {
  const { reserve151, suziesFront } = await import('../public/island/kaiulani151.js')
  const bays = [[230.33,-32.15],[238.2,-32.65],[246.07,-33.15],[233.95,-17.95]]
    .map(([x,z]) => [x,z,0,7,'',-1,4.1])
  assert.deepEqual(reserve151(bays).map((r) => r[4]), ['corner return','corner return','corner return',''])
  const rooms = [], panes = [], origins = []
  const f = new Proxy({
    room(...args) { rooms.push(args) },
    pane(...args) { panes.push(args) },
    sub() { return f },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  suziesFront({ frame(...args) { origins.push(args); return f } }, f)
  assert.deepEqual(origins[0], [238.2, -32.65, -3.0781])
  assert.equal(rooms.length, 1)
  const [, y, , w, h, name, , glass] = rooms[0]
  assert.equal(name, 'Suzies')
  assert.equal(w, widths.Suzies)
  assert.equal(glass.length, 2)
  assert.ok(glass.every(([u, v, , dx, dy]) => Math.abs(u) + dx / 2 < w / 2 && v + dy / 2 < h / 2))
  assert.ok(Math.abs(y - h / 2 - 2.235) < 1e-5)
  assert.equal(panes.filter(([,y]) => y === 3.716).length,12)
})

test('Paradise Hotel uses one entrance with a selectable historical interior and matching facade', async () => {
  const { paradiseFront, greek, wash } = await import('../public/island/paradise.js')
  const switched = []
  const mock = new Proxy({
    variantSign: () => (i) => switched.push(i),
    sub: () => mock,
    room(x, y, z, width, height, tenant, tile, panes) {
      assert.deepEqual(tenant.variants, [greek, wash])
      assert.equal(width, widths[wash])
      assert.ok(panes.every(([u, , , w]) => u + w / 2 < 0.145))
      tenant.change(1)
      tenant.change(0)
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  paradiseFront(mock)
  assert.deepEqual(switched, [1, 1, 1, 0, 0, 0])
})

test('Lewers shops keep a clear centre for Pull-In and glazed doors at the two narrow storefronts', async () => {
  const { lewersPlans, lewersFront } = await import('../public/island/lewers.js')
  const seen = []
  const face = new Proxy({
    room(x, y, z, w, h, name, tile, panes) {
      seen.push(name)
      assert.equal(w, widths[name])
      assert.ok(panes.every(([u, v, , dx, dy]) => Math.abs(u) + dx / 2 <= w / 2 && Math.abs(v) + dy / 2 < h / 2))
      const doors = panes.filter(([u, v, , , dy]) => Math.abs(u) < 0.55 && v - dy / 2 < -1.4)
      assert.equal(doors.length, name === 'Pull-In' ? 0 : 2)
      assert.ok(panes.every(p => p[2] === panes[0][2]))
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  for (const name of Object.keys(lewersPlans)) lewersFront(face, name)
  assert.equal(seen.length, 3)
})

test('Kalakaua glazing stays within the two new openings and the B wing entrance faces the avenue', async () => {
  const { bagFront } = await import('../public/island/kalakauaBags.js')
  const rooms = []
  const face = new Proxy({
    sub: () => face,
    room(x, y, z, w, h, name, tile, panes) {
      assert.equal(w, widths[name])
      assert.ok(Math.abs(y - h / 2 - 2.235) < 0.001)
      assert.ok(panes.every(([u, v, , dx, dy]) => Math.abs(u) + dx / 2 <= w / 2 && Math.abs(v) + dy / 2 <= h / 2))
      rooms.push([name, panes.length])
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  const work = {
    shop(f, w, name) { assert.equal(name, '') },
    frame(x, z, angle) {
      assert.ok(Math.sin(angle) > 0.69 && Math.cos(angle) < -0.68)
      assert.ok(Math.hypot(x + 228.7, z + 221.62) < 0.1)
      return face
    },
  }
  bagFront(work, face, 'Dior')
  bagFront(work, face, 'Bottega Veneta')
  assert.deepEqual(rooms, [['Dior', 8], ['Bottega Veneta', 6]])
})

test('Beach Walk displays flank the open entrances and the terrace has a glazed door pair', () => {
  const rooms = []
  const face = new Proxy({
    sub: () => face,
    room(x, y, z, w, h, name, tile, panes) {
      assert.equal(w, name === chang ? 12.38 : widths[name])
      assert.ok(Math.abs(y - h / 2 - 2.235) < 0.001)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2 && Math.abs(v) + dy / 2 <= h / 2)
        if (name !== chang && v - dy / 2 < 0) assert.ok(Math.abs(u) - dx / 2 >= (name === tees ? 1.21 : 2.644))
      }
      rooms.push([name, panes.length])
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  promenade(face, tees)
  promenade(face, abc)
  changFront(face, 'parasol')
  assert.deepEqual(rooms, [[tees, 3], [abc, 3], [chang, 10]])
})

test('Lewers court faces the public paths with a clear boutique doorway and two glazed entrances', async () => {
  const { courtSites, courtRows, courtFront, courtVisitor, coco } = await import('../public/island/lewersCourt.js')
  const { readFileSync } = await import('node:fs')
  const rows = courtRows(JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url))).fronts)
  const face = new Proxy({
    sub: () => face,
    room(x, y, z, w, h, tenant, tile, panes) {
      const name = tenant.variants?.[0] ?? tenant
      const [, , , , width, door] = courtSites[name]
      assert.equal(width, w)
      const doors = panes.filter(([u]) => Math.abs(u) < door)
      assert.equal(doors.length, name === coco ? 0 : 2)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2 && Math.abs(v) + dy / 2 <= h / 2)
        if (name === coco) assert.ok(Math.abs(u) - dx / 2 >= door)
      }
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  for (const [name, [x, z, a]] of Object.entries(courtSites)) {
    assert.equal(rows.filter(r => r[4] === name).length, 1)
    courtFront(face, name)
    const p = [x + Math.sin(a) * 1.68, z + Math.cos(a) * 1.68, a + Math.PI]
    const q = courtVisitor(p, { blocked: () => false })
    assert.ok(Math.hypot(q[0] - p[0], q[1] - p[1]) > 1.5)
    assert.equal(q[2], p[2])
    assert.equal(courtVisitor(p, { blocked: () => true }), p)
  }
})

test('Seaside 333 keeps both shop entrances clear and merges the vacant bay into Ross', async () => {
  const { seasideFront, seasideRows, ross, golf } = await import('../public/island/seaside333.js')
  const rows = seasideRows([[-66, -281.8], [-72, -275.24, 0, 8.89, ross], [-78, -268.68, 0, 8.89, golf]])
  assert.equal(rows.length, 2)
  assert.equal(rows[0][3], 17.78)
  for (const name of [ross, golf]) {
    let rooms = 0
    const facade = new Proxy({
      sub: () => facade,
      room(x, y, z, w, h, title, tile, panes, [center, gap]) {
        rooms++
        assert.equal(title, name)
        assert.equal(w, widths[name])
        assert.equal(center, fit(name, tile, w).entry)
        assert.equal(panes.length, name === ross ? 23 : 9)
        for (const [u, v, , dx, dy] of panes) {
          assert.ok(Math.abs(u) + dx / 2 <= w / 2)
          if (v - dy / 2 < 0) assert.ok(Math.abs(u - center) - dx / 2 >= gap - .001)
        }
      },
    }, { get: (o, k) => o[k] ?? (() => {}) })
    seasideFront(facade, name)
    assert.equal(rooms, 1)
  }
})

test('Beach Walk has two distinct ground-floor shops and the display glass clears both doors', async () => {
  const { rock, tommy, beachRowsNorth, northFront, northCeiling } = await import('../public/island/beachWalkNorth.js')
  const [unchanged, moved] = beachRowsNorth([[1, 2, 0, 11.7, rock], [-390.3, -444.95, 1.5344, 5.5, tommy]])
  assert.equal(unchanged[0], 1)
  assert.deepEqual(moved, [-383.4, -461.8, 1.5809, 19.8, tommy, 0, 4.1])
  for (const name of [rock, tommy]) {
    const panes = []
    const facade = new Proxy({
      sub: () => facade,
      room(x, y, z, w, h, title, tile, glass, [, gap]) {
        assert.equal(w, widths[name])
        assert.equal(title, name)
        assert.equal(fit(title, tile, w).type, 'surf')
        for (const [u, v, , dx, dy] of glass) {
          assert.ok(Math.abs(u) - dx / 2 >= gap && Math.abs(u) + dx / 2 <= w / 2)
          assert.ok(Math.abs(v) + dy / 2 <= h / 2)
          panes.push(u)
        }
        const [cx, cz] = name === rock ? [2.298, -13] : [4.821, -4.024]
        northCeiling({ name, h, spec: fit(title, tile, w) }, {
          put() {},
          box(a, b, c, width, height, depth) {
            if (b < h + 0.1) assert.ok(Math.abs(a - cx) > width / 2 || Math.abs(c - cz) > depth / 2)
          },
        })
      },
    }, { get: (obj, key) => obj[key] ?? (() => {}) })
    northFront(facade, name)
    assert.equal(panes.length, name === rock ? 2 : 6)
  }
})

test('280 Beach Walk keeps the two eras of 107 behind one entrance and separates neighboring storefronts', async () => {
  const { walkRows, walkFront, walkTree, inn, bills, gallery, gem } = await import('../public/island/walk280.js')
  const rows = walkRows([[-395.15, -404.65, 1.5867, 6.3, bills], [-393.95, -411.35, 1.5849, 7.1, '', -1, 4.1]])
  assert.deepEqual(rows.map(row => row[4]), [bills, gallery, gem])
  assert.ok(Math.abs(walkTree(-391.418, -404.631) + 404.631) > 3)
  assert.equal(walkTree(-388.06, -414.64), -414.64)
  let active
  const rooms = []
  const facade = new Proxy({
    sub: () => facade,
    variantSign: (x, y, z, w, h, signs) => i => { active = signs[i][0] },
    room(x, y, z, w, h, title, tile, panes, [, gap]) {
      rooms.push(title)
      assert.equal(widths[title.variants?.[0] ?? title], w)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2)
        assert.ok(Math.abs(v) + dy / 2 <= h / 2)
        if (title !== gem && v - dy / 2 < 0) assert.ok(Math.abs(u) - dx / 2 >= gap)
      }
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  for (const row of rows) walkFront(facade, row[4])
  assert.equal(rooms.length, 3)
  assert.deepEqual(rooms[0].variants, [inn, bills])
  for (const i of [0, 1, 0]) {
    rooms[0].change(i)
    assert.equal(active.toLowerCase(), rooms[0].variants[i].toLowerCase())
  }
})

test('Saratoga keeps glass on the shop leaves and the alley open through to the bar', async () => {
  const { eggs, arnold, saratogaFront } = await import('../public/island/saratoga.js')
  const rooms = []
  const facade = new Proxy({
    sub: () => facade,
    room(x, y, z, w, h, name, tile, panes, [, gap]) {
      rooms.push(name)
      assert.equal(w, widths[name])
      assert.equal(panes.length, name === eggs ? 2 : 0)
      for (const [u, , , dx] of panes) assert.ok(Math.abs(u) - dx / 2 >= gap)
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  for (const name of [eggs, arnold]) saratogaFront(facade, name)
  assert.deepEqual(rooms, [eggs, arnold])
})

test('339 Saratoga places the studio before the green storefront and keeps the left doorway open', async () => {
  const { studioRows, studioFront, ohana, studioViews } = await import('../public/island/ohana.js')
  const { eggs } = await import('../public/island/saratoga.js')
  const other = [12, 24, 0, 6, eggs]
  const rows = studioRows([[-432.3, -489.7, -2.2404, 12.24, eggs], [-438.03, -481.17, -2.0478, 8.39, 'Sacred Art Tattoo'], other], eggs)
  assert.deepEqual(rows.map(r => r[4]), [ohana, eggs, eggs])
  assert.equal(rows[2], other)
  let opening
  const facade = new Proxy({
    sub: () => facade,
    room(...args) { opening = args },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  studioFront(facade)
  const [, , , w, h, name, , panels, [center, radius]] = opening
  assert.equal(name, ohana)
  assert.ok(Math.abs(studioViews.entry[1] - center) < radius)
  assert.equal(panels.length, 2)
  for (const [x, y, , dx, dy] of panels) {
    assert.ok(x - dx/2 > center + radius)
    assert.ok(x + dx/2 <= w/2 && Math.abs(y) + dy/2 <= h/2)
  }
})
