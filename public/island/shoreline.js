import { centerGround } from './centerPlan.js'
import { inLobby, level, lobbyGround } from './sheratonLobbyPlan.js'
import { plaza, lilyPond, landingRise } from './sheratonPlan.js'
import { outriggerDeck, royalDeck, passage, managedCoast } from './resortPlan.js'
import { court, courtGround } from './royalCourtPlan.js'
import { poolDeck, westBeach, spanHeight, spaRings, sandHeight } from './helumoaPlan.js'
import { pinkTerrace, lawnEdge, onRoyalBeach } from './royalShorePlan.js'
import { galleryApron } from './hyattCorner.js'
import { flag, flagNormal, caustics } from './water.js'
import { diningFloor, diningRoom, patio, upper, veranda } from './dukesPlan.js'
import * as T from '../three.module.min.js'
import { avenue, local } from '../avenue.js'
import { Batch } from '../geometry.js'
import { contains } from '../map.js'
import { env } from '../environment.js'
import {
  towerEnd,
  station,
  concession,
  shopEaves,
  moanaPool,
  terrace,
  lawn,
  beachClub,
  diamond,
  forecourt,
  paths,
  wall,
} from './site.js'
const world = (points) => points.map((p) => avenue(...p))
const xyz = ([u, v], y) => {
  const [x, z] = avenue(u, v)
  return [x, y, z]
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
export const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
export function span(f, a, b) {
  return f.sub(...mix(a, b, 0.5), Math.atan2(a[1] - b[1], b[0] - a[0]))
}
function enlarge(points, amount) {
  const center = points.reduce((s, p) => s.map((t, i) => t + p[i] / points.length), [0, 0])
  return points.map((p) => mix(center, p, 1 + amount / length(center, p)))
}
function skirt(batch, path, bottom, top, color, loop = true) {
  for (let i = 0; i < path.length - (loop ? 0 : 1); i++) {
    const a = path[i],
      b = path[(i + 1) % path.length]
    batch.quad(
      xyz(a, bottom),
      xyz(b, bottom),
      xyz(b, top),
      xyz(a, top),
      color,
      length(a, b) / 2,
      (top - bottom) / 2,
    )
  }
}
// Course-by-course hipped roofs. Each eave terminates on a ridge, or on
// a valley shared with its neighbour at the inside of the L-shaped arcade.
function roof(batch, points, peaks, y, rise, rows = 29) {
  for (let k = 0; k < points.length; k++) {
    const j = (k + 1) % points.length
    const corner = (i, t) => xyz(mix(points[i], peaks[i], t), y + rise * t)
    for (let i = 0; i < rows; i++) {
      const a = i / rows,
        b = (i + 1) / rows
      const p = corner(k, a),
        q = corner(j, a),
        r = corner(j, b),
        s = corner(k, b)
      const color = [0x995f49, 0x945c48, 0x8f5640, 0x975f4d][(i + 3 * k) % 4]
      batch.quad(p, s, r, q, color, length(points[k], points[j]) / 3, 0.12)
      p[1] -= 0.04
      q[1] -= 0.04
      batch.quad(p, corner(k, a), corner(j, a), q, 0x482c25)
    }
  }
}
function buildRoofs(scene, assets) {
  const tiles = new Batch()
  const [west, east] = shopEaves
  const a = [30, -22.47],
    b = [73.7, -22.47],
    c = [95.4, -23.52],
    d = [111, -23.52],
    e = [115.5, -33.76]
  roof(tiles, west, [a, b, b, a], 6.2, 4.04)
  roof(tiles, east, [c, d, e, e, d, c], 6.2, 4.04)
  const peak = [196.92, 25.2]
  roof(
    tiles,
    enlarge(station, 1.42),
    station.map(() => peak),
    5.65,
    3.22,
    24,
  )
  const r = [198.26, 39.58],
    s = [197.5, 48.9]
  roof(tiles, enlarge(concession, 1.44), [r, r, s, s], 5.68, 3.04, 24)
  const o = tiles.add(scene, { map: assets.wood })
  o.material.color.setScalar(2.2)
  o.name = 'Hipped roofs · Kaiulani and Kuhio'
}
export function shoreline(scene, map, assets) {
  const pavers = new Batch(),
    stone = new Batch(),
    grass = new Batch(),
    water = new Batch()
  // Meet the existing sidewalk just below its paving to avoid coplanar seams.
  pavers.flat(galleryApron, 2.222, 0xede3d4, [], 5.6)
  pavers.flat(
    world([
      [-31.58, 95.05],
      [-4.32, 95.05],
      [-4.32, veranda],
      [-31.58, veranda],
    ]),
    upper + 0.005,
    0xf6dabb,
    [],
    3.3,
  )
  courtGround(map, grass, pavers, stone)
  const deck = world(patio)
  // Irregular stone flags below the six risers, continuous through the
  // palm wells. Reuse the courtyard texture pair with a finer repeat.
  const terraceStone = new Batch()
  terraceStone.flat(deck, 2.2, 0xfff9ed, [], 4.65)
  // Reuse the mapped pool rings for holes, edging, water and collision.
  const resortPools = []
  for (const [outline, cx, cz, tone] of [
    [outriggerDeck, -35, 119, 0xf3e3cc],
    [royalDeck, -60, 127, 0xffefda],
  ]) {
    const ring = map.pools.find((p) => contains(p, ...avenue(cx, cz)))
    if (!ring) continue
    const uv = ring.slice(0, -1).map((p) => local(...p))
    const apron = enlarge(uv, 0.255)
    terraceStone.flat(world(outline), 2.2, tone, [world(apron)], 5.8)
    skirt(stone, outline, 1.93, 2.196, 0xc4ae8c)
    stone.flat(world(apron), 2.215, 0xffffff, [ring], 3.1)
    skirt(stone, uv, 2.15, 2.216, 0x33759a)
    water.flat(ring, 2.186, cx === -35 ? 0x146490 : 0x238c9c)
    resortPools.push(ring)
  }
  const lagoon = map.pools.find((p) => contains(p, -300, 14))
  if (lagoon) {
    const pools = [lagoon, ...spaRings]
    terraceStone.flat(poolDeck, 2.2, 0xffebd2, pools, 5.1)
    for (const ring of pools) {
      water.flat(ring, 2.187, ring === lagoon ? 0x11769c : 0x4eaaac)
      resortPools.push(ring)
    }
  }
  pavers.flat(world(passage), 2.183, 0xf4e6cd, [], 3.65)
  skirt(stone, passage, 1.9, 2.182, 0xb59b7a)
  terraceStone.flat(pinkTerrace, 2.2, 0xffe8d3, [lawnEdge], 5.5)
  grass.flat(lawnEdge, 2.206, 0x87a849, [], 1.98)
  terraceStone.flat(plaza, 2.255, 0xffecd6, [lilyPond], 5.45)
  water.flat(lilyPond, 2.186, 0x133f32)
  resortPools.push(lilyPond)
  map.openGround = diningRoom
  const lobby = new Batch()
  lobbyGround(map, lobby)
  centerGround(map, terraceStone, grass, water)
  const marble = lobby.add(scene, { map: assets.concrete }, false)
  // Limestone joints and reflected pools of light under the covered arcade.
  marble.material.onBeforeCompile = (shader) => {
    shader.uniforms.lobbySun = env.sunDir
    shader.uniforms.flagstone = { value: flag }
    shader.fragmentShader = 'uniform vec3 lobbySun; uniform sampler2D flagstone;\n' +
      shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 sitePos=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 grid=mat2(.894,.447,-.447,.894)*sitePos.xz/vec2(.88,.63);
      vec2 grout=abs(fract(grid)-.5);
      float groutEdge=smoothstep(.48,.5,max(grout.x,grout.y));
      float tile=fract(sin(dot(floor(grid),vec2(72.2,8.11)))*3958.);
      vec3 limestone=vec3(.48,.374,.253)*(.69+.2*tile-.16*groutEdge);
      vec2 reflection=sitePos.xz+(sitePos.xz-cameraPosition.xz)*1.62;
      vec2 pool=fract(reflection/vec2(3.8,4.2))-.5;
      float lamp=exp(-dot(pool,pool)*48.);
      outgoingLight=outgoingLight*.49+limestone*(.73+.35*lamp)+vec3(.135,.091,.04)*lamp;
      if(sitePos.z < -113.){
        vec2 lightPos=sitePos.xz+2.62*lobbySun.xz/max(.17,lobbySun.y);
        float row=(-lightPos.y-124.6)/1.91;
        float centre=-303.86+max(0.,4.-round(row))*.91+max(0.,round(row)-8.)*.53;
        vec2 frame=abs(fract(vec2((lightPos.x-centre)/1.48,row)+.5)-.5);
        float beam=(1.-smoothstep(.42,.495,max(frame.x,frame.y)))*
           (1.-smoothstep(2.08,2.24,abs(lightPos.x-centre)))*
           step(-.5,row)*step(row,11.5)*smoothstep(.05,.65,lobbySun.y);
        vec3 slab=texture2D(flagstone,sitePos.xz*.209).rgb;
        outgoingLight=mix(outgoingLight,slab*(.82+beam*2.16)+vec3(.12,.083,.056),smoothstep(113.,119.,-sitePos.z));
      }
      #include <opaque_fragment>`)
  }
  marble.name = 'Sheraton lobby limestone'
  map.lighting.attach(marble)
  const lanai = terraceStone.add(
    scene,
    { map: flag, normalMap: flagNormal, normalScale: new T.Vector2(0.85, 0.85) },
    false,
  )
  lanai.name = 'Duke’s · beach flagstone'
  map.lighting.attach(lanai)
  skirt(stone, patio, 0.1, 2.2, 0xa69881)
  // Extend the dry part of the sand to the end of the breakwater.
  const apron = new Batch()
  for (let x = -286; x <= -249; x++) {
    for (let z = 35; z <= 56; z++) {
      const i = apron.p.length / 3
      apron.point(x, sandHeight(x, z), z, 0xfff4e6, x / 4, z / 4)
      if (x > -286 && z > 35) apron.idx.push(i - 23, i - 22, i, i - 23, i, i - 1)
    }
  }
  scene.add(new T.Mesh(apron.geometry(), map.sandMaterial))
  const floor = map.floor
  map.floor = (x, z) => {
    const [u, v] = local(x, z)
    if (inLobby(x, z)) return level(z) - 0.18
    if (map.inRoyalCourt(x, z) && contains(court, x, z)) return 2.103
    if (westBeach(x, z) && contains(poolDeck, x, z)) return 2.03 + (spanHeight(x, z) ?? 0)
    if (x < -284 && z < -4 && contains(plaza, x, z)) return 2.08 + landingRise(x, z)
    if (x >= -286 && x <= -249 && z >= 35 && z <= 56) return Math.max(floor(x, z), sandHeight(x, z))
    if (onRoyalBeach(x, z) && contains(pinkTerrace, x, z)) return 2.03
    if (u < -29 && u > -100 && v > 88 && v < 158) {
      if (contains(passage, u, v)) return 2.013
      if (contains(royalDeck, u, v) || contains(outriggerDeck, u, v)) return 2.03
    }
    if (u < -32 || u > 13 || v < 94 || v > 130) return floor(x, z)
    const y = diningFloor(u, v)
    return y ? y - 0.17 : contains(deck, x, z) ? 2 : floor(x, z)
  }
  const shorelinePool = world(moanaPool)
  const curb = enlarge(moanaPool, 0.415)
  pavers.flat(world(terrace), 2.205, 0xe5dfcb, [world(curb)], 3.2)
  pavers.flat(world(beachClub), 2.207, 0xefe4c7, [], 3.2)
  stone.flat(world(curb), 2.242, 0xf5f0d9, [shorelinePool], 3)
  water.flat(shorelinePool, 2.185, 0x267681)
  skirt(stone, moanaPool, 2.04, 2.235, 0x4194a6)
  skirt(stone, wall, 0.08, 2.21, 0xb9a384, false)
  skirt(stone, beachClub, 0.1, 2.21, 0xaaa18b)
  pavers.flat(world(diamond), 2.187, 0xebe3ce, [world(lawn)], 2.6)
  grass.flat(world(lawn), 2.19, 0x7f9c45, [], 1.7)
  skirt(stone, diamond, 0.27, 2.19, 0xaaa080)
  pavers.flat(world(forecourt), 2.253, 0xf4e1c2, [], 2.3)
  skirt(stone, forecourt, 0.36, 2.25, 0xbba683)
  for (const path of paths) {
    // Offset both sides of the changing tangent, including the plaza bends.
    const left = [],
      right = []
    path.forEach(([x, z], i) => {
      const [a, b] = path[Math.max(0, i - 1)],
        [u, v] = path[Math.min(path.length - 1, i + 1)]
      const scale = (path === paths[0] ? 1.99 : 1.36) / Math.hypot(v - b, u - a)
      left.push([x + (v - b) * scale, z - (u - a) * scale])
      right.push([x - (v - b) * scale, z + (u - a) * scale])
    })
    const outline = [...left, ...right.reverse()]
    pavers.flat(world(outline), 2.269, 0xe6d4b3, [], 2.19)
    skirt(stone, outline, 0.1, 2.267, 0xbba081)
  }
  for (const ring of [station, concession]) {
    // Leave the entire pergola-facing edge to concessionFront. Its two
    // service apertures must remain open all the way to the work counter.
    if (ring === concession) skirt(stone, [ring[2], ring[3], ring[0], ring[1]], 2.18, 5.7, 0xf0dcae, false)
    else skirt(stone, ring, 2.18, 5.7, 0xf0dcae)
    stone.flat(world(enlarge(ring, 1.39)), 5.64, 0x876242)
  }
  const finish = (batch, tex, norm, name, cast = false) => {
    const o = batch.add(scene, { map: tex, normalMap: norm, normalScale: new T.Vector2(0.58, 0.58) }, cast)
    o.material.color.setScalar(batch === pavers ? 2.67 : 1.91)
    o.name = name
    map.lighting.attach(o)
  }
  finish(pavers, assets.paving, assets.pavingNormal, 'Waikiki terraces')
  finish(stone, assets.stone, assets.stoneNormal, 'Kuhio masonry', true)
  finish(grass, assets.concrete, assets.normal, 'Diamond Lawn')
  buildRoofs(scene, assets)
  towerLanai(scene)
  const surface = water.add(scene, {}, false)
  surface.name = 'Moana pool'
  surface.userData.resortPools = resortPools.length
  surface.material.onBeforeCompile = (s) => {
    s.uniforms.rippleField = { value: caustics }
    s.uniforms.poolCentre = { value: new T.Vector2(...avenue(-35, 118.9)) }
    s.uniforms.normalField = { value: assets.water }
    s.uniforms.waveTime = env.clock
    s.uniforms.duskPower = env.lamps
    s.fragmentShader =
      'uniform sampler2D normalField, rippleField; uniform vec2 poolCentre; uniform float waveTime,duskPower;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    vec3 world=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
    vec2 slope=texture2D(normalField,world.xz*.42+waveTime*.012).rg-.5;
    vec3 N=normalize(vec3(slope.x*.28,1.,slope.y*.28));
    float f=pow(1.-clamp(dot(N,normalize(cameraPosition-world)),0.,1.),4.);
    if((world.x < -290. && world.z < -36.) || (world.z < -120. && world.x < -170.)){
      // Sheltered garden water reflects foliage and warm gallery lights.
      float skyGap=smoothstep(.4,.75,texture2D(rippleField,world.xz*.058+slope*.035).r);
      outgoingLight=vec3(.009,.039,.029)+mix(vec3(.031,.061,.022),vec3(.22,.32,.35),skyGap)*(.17+f)*(1.-duskPower);
      outgoingLight+=vec3(.63,.32,.09)*pow(max(0.,cos((world.x-world.z)*.86+slope.y*2.)),12.)*duskPower*(.12+f);
    }else{
    outgoingLight=outgoingLight*(.86+slope.y*.5)+vec3(.01,.075,.095)+f*vec3(.43,.58,.7)*(1.-duskPower);
    vec2 bed=world.xz+slope*.135;
    float sun=texture2D(rippleField,bed*.17+waveTime*.016).r+texture2D(rippleField,bed.yx*.231-waveTime*.022).r;
    float r=length(bed-poolCentre);
    float ring=1.-smoothstep(.024,.072,abs(r-2.18));
    float depth=smoothstep(2.4,5.3,r);
    outgoingLight*=.62+.38*sun+.26*depth;
    outgoingLight+=vec3(.046,.24,.26)*(sun*sun*.46+ring*.6+.17*depth)*(1.-duskPower);
    outgoingLight+=vec3(.008,.23,.43)*duskPower;
    }
    #include <opaque_fragment>`,
      )
  }
  // Keep the map grid, collisions and shadow masks on the same footprint.
  for (const b of map.buildings) {
    if (b.id === 49428531) b.p = world(concession)
    if (b.id === 49428572) b.p = world(station)
  }
  const blocked = map.blocked
  map.managedCoast = managedCoast
  map.royalBeach = (x, z) => onRoyalBeach(x, z) || westBeach(x, z)
  map.blocked = (x, z) =>
    blocked(x, z) ||
    contains(shorelinePool, x, z) ||
    (x < -85 &&
      (!westBeach(x, z) || spanHeight(x, z) === null) &&
      resortPools.some((ring) => contains(ring, x, z)))
  // Keep water and the paved garden clear of procedural beach furniture.
  const sand = map.distance
  map.beachFurniture = (x, z) => {
    const [u, v] = local(x, z)
    if (managedCoast(u, v) || map.royalBeach(x, z)) return false
    if (u > -32 && u < 13 && v > 106 && contains(deck, x, z)) return false
    return !(u > 34 && u < 311 && v > 27 && (sand(x, z) < -14 || (u > 109 && u < 278)))
  }
}

// The Tower Wing turns twice at the sea end. Its long flank has raked
// balconies facing the water. Model the curved spandrels and dividers as
// a single static mesh so distance cannot remove the railings separately.
function towerLanai(scene) {
  const slabs = new Batch()
  const outline = [...towerEnd, [41.28, 23.98]]
  for (let j = 1; j < outline.length; j++) {
    const p = outline[j - 1],
      q = outline[j],
      d = length(p, q)
    const n = j === towerEnd.length ? 16 : Math.ceil(d / 4.75)
    const w = d / n
    const at = (u, v) => [
      p[0] + (u * (q[0] - p[0]) + v * (p[1] - q[1])) / d,
      p[1] + (u * (q[1] - p[1]) + v * (q[0] - p[0])) / d,
    ]
    for (let k = 0; k < n; k++) {
      const raked = j === towerEnd.length
      const front = Array.from({ length: 7 }, (_, s) => {
        const t = s / 6
        return at(w * (k + t), (raked ? 1.57 + 1.493 * t : 2.283) + 0.352 * Math.sin(Math.PI * t))
      })
      const a = at(w * k, 0.53),
        b = at(w * (k + 1), 0.53)
      const fin = raked
        ? [b, front.at(-1), at(w * (k + 1) - 0.218, 3.067), at(w * (k + 1) - 0.218, 0.53)]
        : [a, front[0], at(w * k + 0.241, 2.339), at(w * k + 0.24, 0.53)]
      skirt(slabs, fin, 7.34, 67.82, 0xf6f0df)
      const bed = [a, ...front, b]
      const color = 0xf0e6d4
      for (let floor = 0; floor <= 18; floor++) {
        const y = 8.17 + floor * 3.263
        slabs.flat(world(bed), y, color)
        slabs.flat(world(bed), y - 0.213, 0xdeccb6)
        skirt(slabs, bed, y - 0.213, y, color)
        if (floor === 18) continue
        skirt(slabs, front, y, y + 0.757, 0xf9f4ea, false)
        skirt(slabs, front, y + 0.757, y + 0.821, 0xb5a58f, false)
        skirt(slabs, front, y + 1.057, y + 1.119, 0xe9dbc5, false)
        skirt(slabs, [a, b], y + 0.151, y + 3, (floor + 3 * k) % 5 === 2 ? 0x526262 : 0x37454b, false)
        for (let i = 1; i < 6; i += 2) {
          skirt(slabs, [front[i], mix(front[i], front[i + 1], 0.073)], y + 0.811, y + 1.072, 0x54463a, false)
        }
      }
    }
  }
  const tower = slabs.add(scene)
  tower.name = 'Moana Tower Wing · curved lanais'
}
