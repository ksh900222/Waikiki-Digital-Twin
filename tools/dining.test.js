import test from 'node:test'
import assert from 'node:assert/strict'
import { coffeeFront, royalCoffee, beachCoffee, lobbyCoffee } from "../public/island/coffeeFront.js"
import { finishes, furnishDining } from '../public/island/dining.js'
import { fit } from '../public/island/tenants.js'
import { diningViews } from '../public/island/diningViews.js'
import { pool, spa } from '../public/island/hyattPlan.js'
import { deckCamera } from '../public/island/hyattWater.js'
import { edges, coastalView } from '../public/island/terrace.js'
import { projection } from '../public/island/showrooms.js'
import { PerspectiveCamera, Vector3 } from '../public/three.module.min.js'

// Use the widths of the actual apertures in the deployed island model.
const widths = {
  'Aloha Steak House': 18.14,
  'The Butcher Bar': 8.98,
  "Sam's Kitchen": 10.54,
  'Honolulu Skewer House': 10.54,
  'Big Island Burgers': 9.1,
  "Desi's Indian Curry": 6.48,
  "Leo's Taverna": 6.48,
  "Tsunami's Waikiki": 9.02,
  'Big Kahuna': 4.316,
  "Tiki's Meeting Spot": 4.316,
  'Hale Nui Tattoo Co.': 5.48,
  'Gyu-Kaku': 8.36,
  IHOP: 16.54,
  'Rivals Waikiki': 3.984,
  'Bario Ramen': 6.48, 'Honolulu Noodle & Co': 6.48,
  'Han no Daidokoro': 9.46,
  Mosa: 11.53,
  'Little Italy': 6.6,
  'Izakaya Harumi': 6.9,
  'Topped Waikiki': 17.04,
  'Cuckoo Coconuts': 17.04,
  "Hy's Steakhouse": 6.426,
  "Ululani's Shave Ice": 5.456,
  'Banzai Burger': 24.42,
  'La Piña Cantina': 24.42,
  'Nalu Health Bar': 7.74,
  'Ginza Bairin': 10.8,
  'Lahaina Shave Ice': 5.39,
  Arancino: 8.12,
  "P.F. Chang's": 12.38,
  Taormina: 8.84,
  'Yard House': 9.3,
  Target: 5.02,
  Starbucks: 6.9,
  'Ride and Grind': 3.44,
  'Brunch Spot': 3.52,
  'Blue Ocean Seafood & Steak': 9.6,
  "O'sun Grill": 8.78,
  'Me BBQ': 8.88,
  'Hanul BBQ': 11.53,
  "McDonald's": 10.84,
  'Kai Fresh': 4.18,
  'Honolulu Cookie Company Beach Walk': 5.84,
  'Honolulu Cookie Company Marriott': 4.91,
  'Honolulu Cookie Company Outrigger': 5.42,
  'Musubi Cafe Iyasume Monarch': 5.894,
  'Holoholo Café & Market': 7.92,
  Mikawon: 2.17,
  'Musubi & Bento IYASUME': 3.48,
  'Musubi Cafe Iyasume': 4.83,
  Jamba: 5.46,
  'Slice of Waikiki': 8.75,
  'Slice of Waikiki Pizza': 4.28,
  'Il Gelato Hawaii': 10.62,
  'Il Gelato': 9.05,
  'Waffle and Berry': 8.29,
  'Seoul Tofu House': 4.28,
  "Luigi's Pizza": 3.96,
  'Secret Spot': 7.5,
  'Dukes Lane Market & Eatery': 8.28,
  EbiNomi: 5.62,
  'SATO SEAFOOD': 4.12,
  'KONO’S NORTHSHORE': 4.42,
  'Donut King': 10.11,
  'Surf N Turf Tacos': 10.11,
  'Starbucks Reserve': 8.38,
  'Starbucks Royal Hawaiian': 5.16,
  'Starbucks A102': 8.64,
  'Starbucks Marriott Lobby': 7.68,
  'Nori Bar': 8.11,
  'Bikini Burger': 7.38,
  ShoreFyre: 12.469999999999999,
  'La Cucaracha Waikiki': 11.969999999999999,
  'The Capital Grille': 9.49,
  'Queensbreak Restaurant': 8.549999999999999,
  'Double Fat Ice Cream': 8.379999999999999,
  'Momosan Waikiki': 8.379999999999999,
  'Hammerhead Ice Cream Co.': 7.800000000000001,
  'Maguro Spot': 7.800000000000001,
  'TR Fire Grill': 6.9,
  'Appetito Craft Pizza & Wine Bar': 6.74,
  'Furusato Sushi': 6.36,
  'The Cheesecake Factory': 5.65,
  'Kirin Restaurant': 12.86,
  'Acai Republic': 11.809999999999999,
  Zigu: 14.16,
  "McDonald's Kuhio": 7.62,
  'ALOH Health Bar & Cafe': 6.32,
  'Tapas Restaurant & Lanai Bar': 6.32,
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
  SWIM: 8.526666666666666,
  SHOR: 8.526666666666666,
  "Kelley O'Neil's": 8.389999999999999,
  Hideout: 8.309999999999999,
  "Nana's Green Tea": 8.29,
  Umi: 8.28,
  'bb.q Chicken': 8.25,
  'Kaiwa teppan & sushi': 8.2,
  'Tim Ho Wan': 7.640000000000001,
  'Spada Bar & Restaurant': 7.32,
  'Aloha Greek': 2.26,
  Shingen: 9.1,
  'Tempura Kiki': 9.1,
  'Izakaya 855-ALOHA': 8.33,
  'Heavenly Island Lifestyle': 8.32,
  'Aloha Hot Dog & Banh Mi': 8.29,
  'Ribs & Broth': 8.29,
  'Camado Ramen Tavern': 8.16,
  'natuRe waikiki': 6.63,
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
        Math.abs(x) + dx < spec.width / 2 + 0.05 && z + dz < 0.01 && z - dz > -spec.depth - 0.055,
        name + ' ' + [x, z, dx, dz, spec.depth],
      )
      assert.ok(Math.abs(x - spec.entry) > dx + 0.2 || Math.abs(z + 0.37) > dz + 0.2, name + ' entry')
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

test('Interior viewpoints are reachable on foot from each entrance', () => {
  for (const [name, views] of Object.entries(diningViews)) {
    const { bounds, spec } = sample(name, widths[name])
    const free = (x, z) =>
      Math.abs(x) < spec.width / 2 - 0.23 &&
      z > -spec.depth + 0.29 &&
      z < -0.21 &&
      !bounds.some(([a, b, w, h]) => Math.abs(a - x) < w + 0.2 && Math.abs(b - z) < h + 0.2)
    const seen = new Set(),
      queue = [[0, 0]],
      points = []
    for (const [i, j] of queue) {
      const id = i + ',' + j
      if (seen.has(id)) continue
      seen.add(id)
      const x = spec.entry + i / 10,
        z = -0.37 + j / 10
      if (!free(x, z)) continue
      points.push([x, z])
      queue.push([i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1])
    }
    for (const [label, x, z] of Object.values(views)) {
      assert.ok(free(x, z) && points.some(([a, b]) => Math.hypot(a - x, b - z) < 0.15), name + ' ' + label)
    }
  }
})
test('Coastal projection stays aligned to the side opening while walking', () => {
  for (const [name, [x, y, z, nx, nz]] of Object.entries(edges)) {
    const { spec } = sample(name, widths[name]),
      cam = new PerspectiveCamera(),
      norm = Math.hypot(nx, nz)
    for (const [, u, v] of Object.values(diningViews[name])) {
      assert.ok(coastalView(cam, { name, spec, h: 3.11 }, new Vector3(u, 1.57, v), projection))
      for (const s of [-1, 1])
        for (const t of [-1, 1]) {
          const offset = (s * (spec.depth - 0.21)) / 2 / norm
          const p = new Vector3(x - nz * offset, y + ((1 + t) * (3.11 - 0.24)) / 2, z + nx * offset).project(
            cam,
          )
          assert.ok(Math.hypot(p.x - s, p.y - t) < 1e-6, name)
        }
    }
  }
})

test('Honolulu private dining rooms have 24, 12 and 24 seats on the floor plan', () => {
  const { parts } = sample('The Capital Grille', 9.49)
  const chairs = parts.filter((p) => p.kind === 'tube' && p.dx === 0.448)
  function seats(left, right, top, bottom) {
    return chairs.filter(({ x, z }) => {
      const u = 590 + x / 0.059
      const v = 580 + z / 0.059
      return u > left && u < right && v > top && v < bottom
    }).length
  }
  assert.equal(seats(460, 611, 146, 267), 24)
  assert.equal(seats(611, 708, 146, 267), 12)
  assert.equal(seats(708, 871, 481, 578), 24)
})

test('Kūhiō branch furniture includes working surfaces and independent display pieces', () => {
  const reserve = sample('Starbucks Reserve', 8.38)
  assert.equal(reserve.parts.filter((p) => p.kind === 'glass' && p.dx < 0.2).length, 4)
  const nori = sample('Nori Bar', 8.11)
  assert.equal(nori.parts.filter((p) => p.kind === 'jade' && p.dx < 1).length, 21)
  assert.equal(nori.parts.filter((p) => p.kind === 'jade' && p.dx > 7).length, 1)
  assert.equal(nori.parts.filter((p) => p.kind === 'breaker').length, 1)
})

test('Market Place service fronts fit the counter openings and published indoor area', () => {
  const taco = sample('Surf N Turf Tacos', 10.11)
  assert.ok(Math.abs(taco.spec.width * taco.spec.depth - 696 * 0.3048 ** 2) < 0.001)
  assert.equal(taco.parts.filter((p) => p.kind === 'glass' && p.dx > 4).length, 1)
  const sweets = sample('Donut King', 10.11)
  assert.ok(sweets.parts.filter((p) => p.kind === 'pastry').length > 300)
  assert.ok(sweets.parts.some((p) => p.kind === 'glass' && p.dx > 4 && p.dy > 1))
  for (const [name, w] of [
    ['SATO SEAFOOD', 4.12],
    ['KONO’S NORTHSHORE', 4.42],
    ['EbiNomi', 5.62],
  ]) {
    const { parts } = sample(name, w)
    assert.ok(parts.some((p) => p.kind === 'menu'))
    assert.equal(parts.filter((p) => p.kind === 'upholstery').length, 0)
  }
})

test('Kūhiō has a walk-up pizza hatch and a transverse case, Lewers has a return and pastry shelves', () => {
  const get = (name) => sample(name, widths[name])
  const hatch = get('Slice of Waikiki Pizza')
  assert.ok(hatch.bounds.some(([, , dx]) => dx === hatch.spec.width / 2))
  assert.ok(hatch.parts.some((p) => p.kind === 'glass' && p.y < 0.8 && p.dx > 1.6))
  const gelato = get('Il Gelato Hawaii')
  const lewers = get('Il Gelato')
  assert.ok(gelato.parts.some((p) => p.kind === 'glass' && p.a === 0 && p.dx > 3.8))
  assert.ok(lewers.parts.some((p) => p.kind === 'glass' && p.a === Math.PI / 2 && p.dx > 4.5))
  assert.equal(lewers.parts.filter((p) => p.kind === 'glass' && p.a === 0 && p.dx === 1.66).length, 3)
})

test('Cookie branches have individual footprints, two glazed exhibits and a clear centre entrance', () => {
  const plans = new Set()
  for (const [name, width] of Object.entries(widths)) {
    if (!name.startsWith('Honolulu Cookie Company')) continue
    const { parts, bounds } = sample(name, width)
    plans.add(JSON.stringify(bounds))
    assert.equal(parts.filter((p) => p.kind === 'glass').length, 4)
    assert.ok(parts.filter((p) => p.kind === 'carton').length > 100)
    assert.ok(bounds.every(([x, z, dx, dz]) => z + dz < -1.3 || Math.abs(x) - dx > 0.4))
  }
  assert.equal(plans.size, 3)
})

test('Kai Fresh has a full-width service counter but only the fruit display is shielded', () => {
  const { bounds, parts, spec } = sample('Kai Fresh', widths['Kai Fresh'])
  assert.ok(bounds.some(([x, z, half]) => x === 0 && half === spec.width / 2 && z === -2.09))
  const shield = parts.find((p) => p.kind === 'glass' && p.dx > 2)
  assert.ok(shield.u - shield.dx / 2 > -0.5 && shield.u + shield.dx / 2 < spec.width / 2)
  assert.equal(parts.filter((p) => p.kind === 'rind').length, 3)
  for (const [, , z] of Object.values(diningViews['Kai Fresh'])) assert.ok(z > -1.44)
})

test('Both Hyatt arrivals share one layout and keep visitors outside both basins', () => {
  const swim = sample('SWIM', widths.SWIM)
  const shor = sample('SHOR', widths.SHOR)
  assert.deepEqual(shor.bounds, swim.bounds)
  for (const { x, z } of [pool, spa]) {
    assert.ok(swim.bounds.some(([a, b, w, h]) => Math.abs(a - x) < w && Math.abs(b - z) < h))
  }
})

test('Hyatt exterior camera follows deck motion in metres and preserves viewing angle', () => {
  const cam = new PerspectiveCamera()
  const eye = new PerspectiveCamera(66, 0.58)
  eye.position.set(1, 1.57, -8)
  deckCamera(cam, eye)
  const start = cam.position.clone()
  const forward = cam.getWorldDirection(new Vector3())
  eye.position.z -= 72
  deckCamera(cam, eye)
  assert.ok(cam.position.distanceTo(start.addScaledVector(forward, 72)) < 1e-6)
  assert.equal(cam.aspect, eye.aspect)
  assert.equal(cam.fov, eye.fov)
})

test('Kuhio grill opens toward the beach with an unobstructed door and a perpendicular side window', async () => {
  const { beachGrill, grillWidth, grillDepth, grillEdge, sitePoint, kuhioBeachShop } =
    await import('../public/island/kuhioGrill.js')
  const calls = []
  const stub = new Proxy({
    sub: () => stub,
    room: (...args) => calls.push(args),
  }, { get: (o, k) => o[k] ?? (() => {}) })
  kuhioBeachShop({ frame: () => stub })
  assert.equal(calls.length, 2)
  assert.equal(calls[0][5], beachGrill)
  assert.equal(calls[1][5].main, beachGrill)
  for (const [u, y, , w, h] of calls[0][7]) {
    assert.ok(Math.abs(u - 1.35) - w / 2 >= 1 || y - h / 2 > 0.8)
  }
  assert.deepEqual(sitePoint(0, 0), [288.05, 266.1])
  assert.ok(sitePoint(0, 5)[0] < 285)
  const [x, , z] = grillEdge
  assert.deepEqual(sitePoint(grillWidth / 2, -grillDepth / 2), [x, z])
  const { bounds } = sample(beachGrill, widths[beachGrill])
  for (let z = -0.35; z > -11.9; z -= 0.1) {
    assert.ok(bounds.every(([a, b, w, d]) => Math.abs(1.35 - a) > w + 0.2 || Math.abs(z - b) > d + 0.2))
  }
})

test('coffee shop apertures match the interiors and glazing clears each entrance', () => {
  for (const name of [royalCoffee, beachCoffee, lobbyCoffee]) {
    const rooms = []
    const frame = {
      sub() { return this },
      solid() {}, box() {}, sign() {}, pane() {}, pole() {}, block() {}, beam() {}, plant() {},
      room(...args) { rooms.push(args) },
    }
    coffeeFront(frame, name, {})
    assert.equal(rooms.length, 1)
    const [, , , width, , title, , panes, [door, radius]] = rooms[0]
    assert.equal(title, name)
    assert.equal(width, widths[name])
    assert.equal(panes.length, name === lobbyCoffee ? 0 : name === royalCoffee ? 3 : 5)
    for (const [x, y, , w, h] of panes) {
      assert.ok(y - h / 2 > 0 || Math.abs(x - door) - w / 2 >= radius)
    }
  }
})

test('Uluniu corner restaurants share a single interior between aligned front and return views', async () => {
  const { lunchEdges, lunchSites, lunchFronts, plateFront } = await import('../public/island/plateLunch.js')
  const { readFileSync } = await import('node:fs')
  const { fronts } = JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url)))
  const relocated = lunchFronts(fronts)
  assert.deepEqual(lunchFronts(relocated), relocated)
  assert.ok(!relocated.some(r => r[4] === "Me's Bar-B-Que"))
  for (const [name, site] of Object.entries(lunchSites)) {
    const rows = relocated.filter(r => r[4] === name)
    assert.equal(rows.length, 1)
    assert.deepEqual(rows[0].slice(0, 3), [site.x, site.z, site.a])
    const rooms = []
    function frame(x, z, a) {
      return {
        sub(u, v, b = 0) {
          return frame(x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a), a + b)
        },
        room(u, y, v, w, h, title) { rooms.push({ x, z, a, u, v, w, title }) },
        box() {}, pole() {}, block() {}, sign() {}, plant() {}, beam() {}, solid() {}, lamp() {},
      }
    }
    plateFront({ frame }, name, {})
    assert.equal(rooms.length, 2)
    const [front, side] = rooms
    assert.equal(front.title, name)
    assert.equal(front.w, widths[name])
    assert.equal(side.title.main, name)
    assert.equal(side.a - front.a, Math.PI / 2)
    const [x, , z, nx, nz] = lunchEdges[name]
    const shift = site.side + site.depth / 2
    assert.ok(Math.hypot(side.x - x + nz * shift, side.z - z - nx * shift) < 1e-6)
    assert.ok(sample(name, front.w).parts.some(p => p.kind === 'glass' && p.dx > 2))
  }
})

test('Liliuokalani food truck has an open hatch between two sliding panes facing along the street', () => {
  const truck = sample("O'sun Grill", 8.78)
  const panes = truck.parts.filter((p) => p.kind === 'glass')
  assert.equal(panes.length, 2)
  assert.ok(panes.every((p) => p.a === -Math.PI / 2 && Math.abs(p.u) - p.dx / 2 > 0.43))
  assert.ok(panes[0].u * panes[1].u < 0)
  assert.ok(truck.parts.some((p) => p.kind === 'metal' && p.v < -2 && p.dy > 0.4))
  assert.ok(truck.parts.some((p) => p.kind === 'menu' && p.y < 1))
  assert.equal(truck.light.length, 3)
})

test('Blue Ocean opens four partial sliders into one galley with a clear customer aisle', async () => {
  const { oceanFront, oceanSite, oceanParking, ocean } = await import('../public/island/blueOcean.js')
  const openings = [], blocks = []
  const frame = (x, z, a) => new Proxy({
    room(...args) { openings.push(args) },
    block(u, v, radius) { blocks.push([x + u, z + v, radius]) },
    sub(u, v) { return frame(x + u, z + v, a) },
  }, { get: (obj, k) => obj[k] || (() => {}) })
  oceanFront({ frame: () => frame(0, 0, 0) }, {})
  assert.equal(openings.length, 1)
  const [, y, , w, h, name, , panes] = openings[0]
  assert.equal(name, ocean)
  assert.equal(w, widths[ocean])
  assert.ok(Math.abs(y - h / 2 - 2.235) < 1e-6)
  assert.equal(panes.length, 4)
  assert.ok(panes.every(([u, v, , dx, dy]) => Math.abs(u) + dx / 2 < w / 2 && v + dy / 2 < h / 2 && dx < 0.8))
  for (let u = -9; u < 5; u += 0.1)
    assert.ok(blocks.every(([x, z, r]) => Math.hypot(x - u, z - 1.9) > r + 0.3))
  for (const [x, z] of oceanParking()) {
    const depth = (x - oceanSite.x) * Math.sin(oceanSite.a) + (z - oceanSite.z) * Math.cos(oceanSite.a)
    assert.ok(depth > 9.9 && depth < 10.6)
  }
})

test('Liliuokalani uses one raised two-pane opening and changes signs without replacing the room', async () => {
  const { brunchFront, grindFront, setDiningHour, grind, brunch, site204 } = await import('../public/island/kuhioBreakfast.js')
  const rooms = [], changes = []
  const face = new Proxy({
    sub: () => face,
    room: (x,y,z,w,h,name,tile,panes) => rooms.push({name,w,panes}),
    variantSign: () => (index) => changes.push(index),
  }, {get: (o,key) => o[key] ?? (()=>{})})
  brunchFront({ frame(x,z,a) {
    assert.deepEqual({x,z,a},site204)
    return face
  } })
  grindFront(face)
  assert.deepEqual(rooms.map(r=>r.name),[brunch,grind])
  for (const {w,name,panes} of rooms) {
    assert.equal(w,widths[name])
    assert.equal(panes.length,3)
    assert.ok(panes.every(([x,,,dx])=>Math.abs(x)+dx/2 <= w/2))
  }
  const [door,...windows] = rooms[0].panes
  const bottom = p => 1.555 + p[1] - p[4] / 2
  assert.ok(bottom(door)<0.15 && windows.every(p=>bottom(p)>.78))
  for (const h of [9,11,15.99,16,20,23,0,6]) setDiningHour(h)
  assert.deepEqual(changes,[0,0,0,1,1,1,0,0,0])
  assert.equal(rooms.length,2)
})

test('IMP ground floor has two glazed zones with flanking windows and accessible paired doors', async () => {
  const { targetFront, targetViews } = await import('../public/island/targetCafe.js')
  const rooms = []
  const face = new Proxy({
    room: (x, y, z, w, h, name, tile, panes) => rooms.push({ w, name, panes }),
  }, { get: (o, key) => o[key] ?? (() => {}) })
  targetFront(face, true)
  targetFront(face, false)
  assert.deepEqual(rooms.map(r => r.name), Object.keys(targetViews))
  for (const { w, name, panes } of rooms) {
    assert.equal(w, widths[name])
    assert.equal(panes.length, 4)
    assert.ok(panes.every(([x, y, , dx, dy]) => Math.abs(x) + dx / 2 <= w / 2 && 1.555 + y - dy / 2 < 0.08))
    assert.equal(panes.filter(([x]) => Math.abs(x) < 1).length, 2)
  }
})

test('Beach Walk dining terraces reflect the sidelights but leave the central walk-in aperture open', async () => {
  const { walkFront, walkPlans } = await import('../public/island/beachWalkDining.js')
  const face = new Proxy({
    room(x, y, z, w, h, name, tile, panes) {
      assert.equal(w, widths[name])
      assert.equal(panes.length, 3)
      assert.equal(panes.filter(([, , , , dy]) => dy > 2).length, 2)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2)
        assert.ok(Math.abs(u) - dx / 2 > 2.7 || h / 2 + v - dy / 2 > 2.45)
      }
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  for (const name of Object.keys(walkPlans)) walkFront(face, name)
})

test('Regency restaurant entrances share a street edge and the shave ice hatch stays open', async () => {
  const { beachRows, westFront, gin, ara, ice } = await import('../public/island/beachWest.js')
  const { readFileSync } = await import('node:fs')
  const rows = beachRows(JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url))).fronts)
  const units = [gin, ara, ice].map(name => {
    const matches = rows.filter(r => r[4] === name)
    assert.equal(matches.length, 1)
    return matches[0]
  })
  const [a, b] = units
  assert.equal(a[2], b[2])
  assert.ok(Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1]) - (a[3] + b[3]) / 2) < .04)
  const portals = []
  const face = new Proxy({
    room(x, y, z, w, h, name, tile, panes) {
      assert.equal(w, widths[name])
      const { entry } = fit(name, tile, w)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2 && Math.abs(v) + dy / 2 <= h / 2)
        if (name === ice) assert.ok(Math.abs(u) - dx / 2 > 1.29)
      }
      assert.equal(panes.filter(([u]) => Math.abs(u - entry) < 1.09).length, name === ice ? 0 : 2)
      portals.push(name)
    },
  }, { get: (o, key) => o[key] ?? (() => {}) })
  for (const row of units) westFront(face, row[4])
  assert.deepEqual(portals, [gin, ara, ice])
})

test('Kuhio counters share a continuous dining room with an open street entrance and service hatch', async () => {
  const { readFileSync } = await import('node:fs')
  const { burger, pina, hallViews, hallFront, hallRows, hallWidth } = await import('../public/island/foodHall.js')
  const rows = hallRows(JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url))).fronts)
  assert.deepEqual(rows.filter(r => [burger, pina].includes(r[4])).map(r => r[4]), [burger])
  let count = 0
  const face = new Proxy({
    room(x, y, z, w, h, title, tile, panes) {
      count++
      assert.deepEqual(title.variants, [burger, pina])
      assert.equal(w, hallWidth)
      assert.equal(panes.length, 15)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2)
        if (v - dy / 2 < 0) {
          assert.ok(Math.abs(u) - dx / 2 >= 1.36)
          assert.ok(u + dx / 2 <= -10.66 || u - dx / 2 >= -6.01)
        }
      }
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  hallFront(face, 'parasol')
  assert.equal(count, 1)
  const a = sample(burger, hallWidth), b = sample(pina, hallWidth)
  assert.deepEqual(a.bounds, b.bounds)
  assert.deepEqual(a.parts, b.parts)
  assert.ok(a.parts.filter(p => p.kind === 'stallSign').length >= 4)
  assert.deepEqual(hallViews[burger].case, hallViews[pina].burger)
  assert.deepEqual(hallViews[pina].case, hallViews[burger].cantina)
})

test('Ululani keeps the central doorway clear and models the cold case and queue', async () => {
  const { ululani, iceFront } = await import('../public/island/ululani.js')
  const { bounds, parts } = sample(ululani, widths[ululani])
  assert.ok(bounds.some(([x, z, w, d]) => x === 1.25 && z < -3 && w < 0.03 && d > 1))
  assert.equal(parts.filter(p => p.kind === 'glass').length, 4)
  let openings = 0
  const facade = new Proxy({
    sub() { return facade },
    room(x, y, z, w, h, name, tile, panes) {
      openings++
      assert.equal(name, ululani)
      assert.equal(w, widths[name])
      assert.equal(panes.length, 4)
      for (const [u, v, , dx, dy] of panes) {
        assert.ok(Math.abs(u) + dx / 2 <= w / 2)
        assert.ok(Math.abs(u) - dx / 2 > 1 || v - dy / 2 > 0.8)
      }
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  iceFront(facade)
  assert.equal(openings, 1)
})

test('Hy’s connects both dining rooms to the raised lounge and keeps the reception opening clear', async () => {
  const { hys, hysLevel, hysFront } = await import('../public/island/hys.js')
  const { parts, spec } = sample(hys, widths[hys])
  assert.equal(hysLevel(spec.entry, -0.87), 0)
  assert.equal(hysLevel(0, -7.11), 0.306)
  assert.equal(hysLevel(-7.03, -11.54), 0)
  for (const [x, z] of [[6.233, -2.7], [2.993, -13.09], [-3.883, -14.23]])
    assert.ok(Math.abs(hysLevel(x, z) - 0.153) < 1e-6)
  assert.equal(parts.filter(p => p.kind === 'light' && p.dx === 1.137).length, 20)
  assert.equal(parts.filter(p => p.kind === 'tube' && p.dx === 0.421).length, 5)
  let portals = 0
  hysFront(new Proxy({
    room(x, y, z, width, height, name, tile, panes) {
      portals++
      assert.equal(name, hys)
      assert.equal(width, widths[hys])
      for (const [u, v, , dx, dy] of panes)
        assert.ok(Math.abs(u) - dx / 2 > 1.12 || v - dy / 2 > 0.94)
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) }))
  assert.equal(portals, 1)
})

test('Royal Hawaiian 333 has two street targets and one open seating court', async () => {
  const { topped, cuckoo, laneRows, laneFront, laneWidth, laneViews } = await import('../public/island/royalLane.js')
  const { readFileSync } = await import('node:fs')
  const { fronts } = JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url)))
  assert.equal(laneRows(fronts).filter(r => r[4] === topped || r[4] === cuckoo).length, 1)
  let doors = 0
  laneFront(new Proxy({
    room(x, y, z, width, height, title, tile, panes) {
      doors++
      assert.equal(width, laneWidth)
      assert.equal(panes, 0)
      assert.equal(title.variants[title.pick(-5.36)], topped)
      assert.equal(title.variants[title.pick(2.65)], cuckoo)
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) }), 'parasol')
  assert.equal(doors, 1)
  const a = sample(topped, laneWidth), b = sample(cuckoo, laneWidth)
  assert.deepEqual(a.bounds, b.bounds)
  assert.deepEqual(a.parts, b.parts)
  assert.equal(a.parts.filter(p => p.kind === 'tablecloth').length, 2)
  assert.equal(a.parts.filter(p => p.kind === 'glass' && p.dx > 1 && p.x < 0).length, 4)
  assert.deepEqual(laneViews[topped].case, laneViews[cuckoo].pickup)
  assert.deepEqual(laneViews[cuckoo].case, laneViews[topped].court)
})

test('Plaza 102 connects the Seaside entrance and Lauula panes to a single dining room', async () => {
  const { islandBurger, islandFront, plaza102 } = await import('../public/island/bigIsland.js')
  const rooms = []
  const facade = new Proxy({
    sub: () => facade,
    room(x, y, z, w, h, title, tile, panels) {
      rooms.push({ w, h, title, panels })
    },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  islandFront(facade)
  assert.equal(rooms.length, 2)
  const [front, side] = rooms
  assert.equal(front.title, islandBurger)
  assert.equal(front.w, widths[islandBurger])
  assert.equal(side.title.main, front.title)
  assert.deepEqual(side.title.returnOrigin, { x: front.w / 2, z: -side.w / 2 })
  for (const [u, v, , dx, dy] of front.panels)
    if (v - dy / 2 < 0) assert.ok(Math.abs(u) - dx / 2 >= 0.903)
  const [neighbor] = plaza102([[0, 0, 0, 8.43, 'Honolulu Souvenirs']])
  assert.ok(Math.abs(neighbor[0] + neighbor[3] / 2 - 8.43 / 2) < 0.001)
  assert.ok(Math.abs(8.43 - neighbor[3] - side.w) < 0.005)
  assert.ok(side.panels.some(([u, v, , dx, dy]) => Math.abs(u) < dx / 2 && Math.abs(v) < dy / 2))
})

test('Royal Hawaiian 353 switches between two independent layouts behind the same open frontage', async () => {
  const { royalFront, sam, skewer } = await import('../public/island/royal353.js')
  let opening, selected
  royalFront({
    box() {}, solid() {}, lamp() {},
    variantSign(x, y, z, w, h, signs) { return i => { selected = signs[i][0] } },
    room(...args) { opening = args },
  })
  const [, , , width, , selection, , glass] = opening
  assert.deepEqual(selection.variants, [skewer, sam])
  assert.equal(glass, 0)
  for (const [i, name] of selection.variants.entries()) {
    selection.change(i)
    assert.equal(selected.replace(/ +/g, ' ').replace('’', "'"), name.toUpperCase())
    const { parts, light } = sample(name, width)
    const panes = parts.filter(p => p.kind === 'glass')
    assert.equal(panes.length, name === sam ? 2 : 7)
    assert.equal(light.length, 4)
    assert.ok(panes.every(p => {
      const z = p.z + p.v * Math.cos(p.a) - p.u * Math.sin(p.a)
      return z + (Math.abs(Math.sin(p.a)) * p.dx + Math.abs(Math.cos(p.a)) * p.dz) / 2 < -0.65
    }))
    assert.ok(panes.slice(0, 2).every(p => Math.abs(p.u) > p.dx / 2 + 0.32))
  }
})

test('MOSA keeps glass on both sides of the open service slot and the prep bench behind it', async () => {
  const { mosa, icePane: pane } = await import('../public/island/lauulaIce.js')
  const { parts, bounds } = sample(mosa, widths[mosa])
  const dividers = parts.filter((p) => p.x === pane.x && p.kind === 'box' && Math.abs(p.u) === pane.gap)
  assert.equal(dividers.length, 2)
  for (const part of dividers) assert.ok(Math.abs(part.z + part.v + pane.door) < part.dz / 2)
  const blocked = (x, z) => bounds.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)
  assert.equal(blocked(pane.x, -pane.door - 0.2), true)
  assert.equal(blocked(pane.x, -pane.door + 0.45), false)
  assert.ok(parts.some((p) => p.kind === 'laneMenu' && p.u > pane.gap && p.u < pane.width / 2))
})

test('Ohia shares a stepped entry across eras while the studio and pub have separate fit-outs', async () => {
  const { wave, meet, kahuna, hale, hotelFront } = await import('../public/island/kuhioBars.js')
  const rooms = []
  const facade = new Proxy({
    sub: () => facade,
    room: (...args) => rooms.push(args),
  }, { get: (target, key) => target[key] ?? (() => {}) })
  hotelFront(facade)
  assert.equal(rooms.length, 1)
  assert.deepEqual(rooms[0][5].variants, [meet, kahuna])
  const modern = sample(meet, widths[meet])
  const original = sample(kahuna, widths[kahuna])
  assert.deepEqual(modern.spec.stairs, original.spec.stairs)
  assert.deepEqual(modern.spec.stairs.flights.map(([, count]) => count), [1, 3])
  assert.notDeepEqual(modern.bounds, original.bounds)
  const studio = sample(hale, widths[hale])
  assert.equal(studio.parts.filter(p => p.kind === 'flashPrint').length, 81)
  assert.ok(Math.abs(studio.spec.width * studio.spec.depth - 32.52) < 0.1)
  assert.equal(sample(wave, widths[wave]).spec.depth, 14.64)
})

test('307 Lewers aligns its off-centre doorway with the aisle and has twelve inset grills', async () => {
  const { gyu, lewers307 } = await import('../public/island/gyu.js')
  const { spec, parts } = sample(gyu, widths[gyu])
  let portal
  const facade = new Proxy({
    sub: () => facade,
    room: (...args) => { portal = args },
  }, { get: (target, key) => target[key] ?? (() => {}) })
  lewers307({ frame: () => facade })
  assert.equal(portal[5], gyu)
  assert.equal(portal[3], spec.width)
  const [x, gap] = portal[8]
  assert.equal(x, spec.entry)
  assert.ok(portal[7].every(([u, , , width]) => Math.abs(u - x) > gap + width / 2))
  assert.equal(parts.filter(p => p.kind === 'tube' && p.dx === 0.502).length, 12)
  assert.equal(parts.filter(p => p.kind === 'metal' && p.dy === 0.005).length, 12 * 30)
})

test('Malia keeps the dining windows beyond the stairs and the lounge screens above the bar', async () => {
  const { ihop, rivals } = await import('../public/island/malia.js')
  const { floorAt } = await import('../public/island/laylow.js')
  const diner = sample(ihop, widths[ihop])
  const pub = sample(rivals, widths[rivals])
  for (const { spec } of [diner, pub]) {
    assert.equal(floorAt(spec.stairs, -0.25), 0)
    assert.equal(floorAt(spec.stairs, -spec.stairs.door), spec.stairs.rise)
  }
  assert.equal(diner.spec.stairs.glassWidth, widths[ihop])
  assert.ok(diner.spec.stairs.width < diner.spec.stairs.glassWidth)
  assert.equal(pub.parts.filter(p => p.kind === 'stallSign').length, 11)
  assert.ok(pub.parts.some(p => p.kind === 'glass' && p.dx > 8))
  assert.ok(diner.parts.some(p => p.kind === 'glass' && p.dz > 1.3))
})

test('Lilia 104 leaves a clear centre door and separates the seven grills from the host counter', async () => {
  const { han, hanFront, hanViews } = await import('../public/island/han.js')
  const { parts, spec } = sample(han, widths[han])
  let portal
  const facade = new Proxy({
    sub: () => facade,
    room: (...args) => { portal = args },
  }, { get: (target, key) => target[key] ?? (() => {}) })
  hanFront(facade)
  assert.equal(portal[5], han)
  assert.equal(portal[3], spec.width)
  const [x, gap] = portal[8]
  assert.equal(x, spec.entry)
  assert.equal(portal[7].length, 6)
  assert.ok(portal[7].every(([u, , , width]) => Math.abs(u - x) > gap + width / 2))
  const tops = parts.filter(p => p.kind === 'granite' && p.dy === 0.078)
  assert.equal(tops.length, 7)
  assert.equal(tops.filter(p => p.z < -10).length, 3)
  for (const { x, z } of tops) {
    const wires = parts.filter(p => p.kind === 'metal' && p.dy === 0.005 && p.x === x && p.z === z)
    assert.equal(wires.length, 30)
  }
  assert.ok(hanViews[han].grill[2] < -15)
})

import { stixFloor, stixPane, bario, noodle } from '../public/island/stix.js'
test('Seaside entrance descends to both noodle counters and the glazed sill', () => {
  const a = fit(bario, 1, 6.48)
  const b = fit(noodle, 1, 6.48)
  assert.equal(a.entry, b.entry)
  assert.equal(a.entry, -11)
  for (let i = 0; i <= 22; i++) {
    assert.ok(Math.abs(stixFloor(a.entry, -.65 - i * .3) + .153 * i) < 1e-6)
  }
  assert.equal(stixFloor(stixPane.x, -stixPane.door) + .22, stixPane.rise)
})
