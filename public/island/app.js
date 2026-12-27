import { cooperRoofs } from './cooper.js'
import { eggs } from './saratoga.js'
import { studioRows } from './ohana.js'
import { walkRows, walkTree } from './walk280.js'
import { beachRowsNorth } from './beachWalkNorth.js'
import { plaza102 } from './bigIsland.js'
import { seasideRows } from './seaside333.js'
import { laneRows } from './royalLane.js'
import { hallRows } from './foodHall.js'
import { courtRows, courtVisitor } from './lewersCourt.js'
import { beachRows } from './beachWest.js'
import { setDiningHour, site204 } from './kuhioBreakfast.js'
import { reserve151 } from './kaiulani151.js'
import { oceanParking } from './blueOcean.js'
import { lunchFronts } from './plateLunch.js'
import { showrooms } from './showrooms.js'
import { roomPlaces } from './balconies.js'
import { roofscape, hedges } from './kalakaua.js'
import { stageFloor } from './veranda.js'
import { hotel } from './lanai.js'
import { persistent } from './continuity.js'
import { courtyard, courtyardFinish } from './courtyard.js'
import { comparison } from './stops.js'
import { elevations, rooms } from './elevations.js'
import { local } from '../avenue.js'
import { shoreline } from './shoreline.js'
import { basin } from './water.js'
// This module decorates the imports of main.js only in island.html.
import { beachLod } from './coast.js'
import * as T from '../three.module.min.js'
import * as city from '../city.js'
import * as coast from '../beach.js'
import * as ui from '../ui.js'
import { visitors as populate } from '../visitors.js'
import { contactPass as contact } from '../contact.js'
import { coconut } from '../coconut.js'
import { texture } from '../geometry.js'
import { gore, pillow, pad, ceramic, board, basalt, carving } from './models.js'
import { indirect, stream } from './tiles.js'

export { sails } from './catamaran.js'
export { $, minimap } from '../ui.js'
export function refresh(s) {
  ui.refresh(s)
  if (roomPlaces.some(([id]) => id === s.place)) {
    ui.$('air').ariaPressed = false
    ui.$('walk').lastElementChild.textContent = '정원으로'
    ui.$('tour').lastElementChild.textContent = s.tour ? '투어 정지' : '전망 투어'
  }
}
const lanai = texture(await new T.TextureLoader().loadAsync('island/lanai.jpg'))
lanai.anisotropy = 8
let library, updateBeach, reflectPool, stores, streetMap
const parked = [],
  trunks = []
export function roads(scene, map, kit, assets) {
  library = assets
  assets.ceramic = ceramic
  assets.signColumns = 7
  basalt.material = new T.MeshStandardMaterial({
    map: assets.stone,
    normalMap: assets.stoneNormal,
    normalScale: new T.Vector2(1.1, 1.1),
    roughnessMap: assets.stoneRough,
  })
  carving.material = new T.MeshStandardMaterial({
    map: assets.wood,
    normalMap: assets.woodNormal,
    roughness: 0.43,
    normalScale: new T.Vector2(0.32, 0.32),
  })
  function park(x, y, z, angle) {
    const model = assets.fleet[parked.length % assets.fleet.length]
    const car = new T.Mesh(model, model.material)
    car.name = 'Parked car'
    car.position.set(x, y, z)
    car.rotation.y = angle
    car.userData.skipMirror = true
    car.receiveShadow = true
    scene.add(car)
    parked.push({ car, show: persistent(car, parked.length % assets.fleet.length, 36) })
  }
  city.roads(
    scene,
    map,
    {
      ...kit,
      put(shape, x, y, z, w, h, d, col, angle, ...other) {
        if (shape.name !== 'Kenney car') return kit.put(shape, x, y, z, w, h, d, col, angle, ...other)
        park(x, y, z, angle)
      },
    },
    assets,
  )
  // Append these last to preserve the vehicle identities on existing streets.
  for (const [x, z, a] of oceanParking()) park(x, 2.244, z, a)
}
function decorate(m, key, patch) {
  const base = m.onBeforeCompile,
    cache = m.customProgramCacheKey()
  m.customProgramCacheKey = () => cache + '-' + key
  m.onBeforeCompile = (s) => {
    base.call(m, s)
    patch(s)
  }
}
export function buildings(scene, map, kit, assets, profile) {
  profile.persistent = persistent
  map.streets.fronts = laneRows(hallRows(courtRows(beachRows(reserve151(lunchFronts(map.streets.fronts))))))
  map.streets.fronts = beachRowsNorth(plaza102(seasideRows(map.streets.fronts)))
  map.streets.fronts = studioRows(walkRows(map.streets.fronts), eggs)
  streetMap = map
  stores = profile.showrooms = showrooms(scene, profile, assets)
  assets.showrooms = stores
  cooperRoofs(scene)
  shoreline(scene, map, assets)
  hotel(scene)
  stageFloor(scene)
  roofscape(scene, assets)
  hedges(scene)
  reflectPool = basin(scene, map, assets, profile)
  const before = scene.children.length
  const identify = elevations(scene, map, kit, assets, profile)
  const walls = scene.children
    .slice(before)
    .filter(
      (o) =>
        o.material?.map?.image?.width === profile.atlas && o.material.map.image instanceof HTMLCanvasElement,
    )
  if (walls.length < 3) throw Error('Facade atlas missing')
  const material = walls[0].material
  material.map = lanai
  identify(walls[0].geometry)
  decorate(material, 'rooms', rooms)
  courtyardFinish(material)
  walls[0].userData.poolMirror = true
  decorate(walls[1].material, 'banyan', (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    // The illuminated arches of the historic wing are visible through
    // the railings after dusk. Keep lit rooms separate from the wash.
    if(facadePos.x> -45.){
     float level=smoothstep(3.,6.,facadePos.y);
     outgoingLight+=lampPower*level*vec3(1.,.63,.32)*(
      diffuseColor.rgb*(.27+.155*pow(abs(sin(facadePos.x*.83)),4.))+
      glass*(.089+1.38*occupied)*curtains*shade);
    }
    #include <opaque_fragment>`,
    )
  })
}
export function vegetation(map, kit, assets, profile) {
  const near = coconut()
  let far, bark, crown, sprays
  map.treeZ = walkTree
  coast.vegetation(
    map,
    {
      ...kit,
      beam(start, end, r, c, g) {
        if (g?.material?.map === assets.bark && start[1] < 2.4) {
          bark = g
          trunks.push([start, end])
        }
        kit.beam(start, end, r, c, g)
      },
      put(g, ...p) {
        if (g.name === 'Leaf sprays') sprays = g
        if (g.name === 'Coconut leaflets') return
        if (g.name === 'Leaf sprays' || g === 'orb') {
          const [u, v] = local(p[0], p[2])
          // Keep the hanging sprays above the retail arcade.
          if (u > 74 && u < 112 && v > -22 && v < 4) {
            if (g === 'orb') return
            p[1] = Math.max(9.5, p[1])
            p[4] *= 0.52
            p[3] *= 0.72
            p[5] *= 0.72
          }
        }
        if (g.name === 'Coconut palms' && !g.userData.palmLOD) crown = g
        if (g.name === 'Coconut palms' && profile.name === 'desktop') {
          if (!far) {
            far = g.clone()
            far.material = g.material
            far.distance = g.distance
            far.userData = { palmLOD: 'far' }
          }
          kit.put(near, ...p)
          kit.put(far, ...p)
          return
        }
        if (g === 'orb' && p[3] > 2 && p[3] < 9) {
          p[3] *= 0.73
          p[4] *= 0.8
          p[5] *= 0.73
        }
        kit.put(g, ...p)
      },
    },
    assets,
    profile,
  )
  if (sprays && bark) {
    const { x, z, a } = site204
    const bough = (u, y, v) => [x + u * Math.cos(a) + v * Math.sin(a), y, z - u * Math.sin(a) + v * Math.cos(a)]
    const root = bough(-0.32, 2.04, 2.144)
    const fork = bough(-0.28, 5.22, 2.18)
    kit.beam(root, fork, 0.78, 0xc1a690, bark)
    map.obstruct(root[0], root[2], 0.29)
    map.lighting.shade(root[0], root[2], 3.61, 0.43)
    for (let j = 0; j < 7; j++) {
      const p = bough((j - 3) * 0.736, 6.74 + 0.48 * Math.cos(j), 2.51 + 0.89 * Math.sin(3.47 * j))
      kit.beam(fork, p, 0.106, 0x655039)
      kit.put(sprays, ...p, 3.14, 2.58, 3.64, 0x7caa46, j * 1.4)
    }
  }
  // Seaside 325. The palm sits in the median, the small tree by the scooters.
  if (sprays && bark) {
    const root = [-92.71, 2.2, -247.79], fork = [-92.83, 5.26, -247.53]
    kit.beam(root, fork, 0.84, 0x8d7867, bark)
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4
      const p = [fork[0] + 1.53 * Math.cos(a), 8.48 + 0.91 * Math.sin(i * 4), fork[2] + 1.5 * Math.sin(a)]
      kit.beam(fork, p, 0.122, 0x655039)
      kit.put(sprays, ...p, 2.83, 2.41, 2.95, 0x759644, a)
    }
    map.obstruct(root[0], root[2], 0.29)
    map.lighting.shade(root[0], root[2], 2.71, 0.52)
  }
  // The curved palms share the existing foliage batches.
  // Keep the procedural vegetation sequence untouched.
  if (bark && crown) {
    for (const [x, z] of [[243.48, -36.65], [-86.78, -251.15]]) {
      const mid = [x - 0.37, 6.14, z + 0.06]
      const tip = [x - 0.51, 11.62, z - 0.52]
      kit.beam([x, 2.09, z], mid, 1.04, 0xd8c7a8, bark)
      kit.beam([mid[0], mid[1] - 0.13, mid[2]], tip, 0.92, 0xeed4ac, bark)
      const args = [...tip, 0.92, 0.92, 0.92, 0xffffff, 1.15, 0.06]
      if (far) kit.put(near, ...args)
      kit.put(far || crown, ...args)
      map.obstruct(x, z, 0.32)
      map.lighting.shade(x, z, 1.53, 0.61)
    }
  }
  for (const [[x, , z]] of trunks) if (z < -180) map.obstruct(x, z, 0.35)
}
export function beach(scene, map, kit, profile) {
  const beachKit = beachLod(scene)
  const begin = scene.children.length
  const towel = new T.CylinderGeometry(0.085, 0.085, 0.52, 14)
  towel.distance = 36
  coast.beach(
    scene,
    map,
    {
      ...kit,
      beam(start, end, r, c, g) {
        if (r !== 0.026) kit.beam(start, end, r, c, g)
      },
      put(g, ...p) {
        if (g === 'ball' && p[3] === 0.51) {
          g = board
          // The Moana boards stand in a rack at the beach lane, not in open sand.
          if (p[0] > 56 && p[0] < 60) return
        }
        if (g === 'orb') {
          g = basalt
          p[6] = new T.Color(p[6]).multiplyScalar(2.13)
        }
        if (g === 'ball' && p[3] === 0.17 && p[4] === 0.19) {
          const [x, y, z, , , , col] = p
          for (let j = 0; j < 12; j++) {
            const phi = (j * Math.PI) / 6 + 0.15 * Math.cos(x)
            beachKit.put(gore, x, y - 2.49, z, 1, 1, 1, j % 2 || col === 0xd9ae7d ? col : 0xfffae5, phi)
            const p = (t) => [
              x + 1.57 * t * Math.cos(phi + 0.262),
              y - 0.06 - 0.54 * t ** 1.86,
              z - 1.57 * t * Math.sin(phi + 0.262),
            ]
            for (let i = 0; i < 3; i++) kit.beam(p(i / 3), p((i + 1) / 3), 0.019, 0x926c4b, 'box')
          }
        }
        if (g === 'box' && p[3] === 0.68 && p[4] === 0.082) g = pad
        if (g === 'box' && p[3] === 0.56 && p[5] === 0.211) {
          g = pillow
          const [x, y, z, , , , , a] = p
          const turn = new T.Quaternion().setFromEuler(new T.Euler(0, a, Math.PI * 0.5, 'YXZ'))
          kit.put(towel, x, y + 0.095, z, 1, 1, 1, 0xf9ecdc, turn)
          for (const d of [-0.195, 0.195]) {
            kit.put(
              towel,
              x + d * Math.cos(a),
              y + 0.095,
              z - d * Math.sin(a),
              1.025,
              0.063,
              1.025,
              0x538e99,
              turn,
            )
          }
        }
        if (g === pad || g === pillow) beachKit.put(g, ...p)
        else kit.put(g, ...p)
      },
    },
    profile,
  )
  updateBeach = beachKit.finish()
  // Replace the batch of flat umbrella panels. The poles and ribs use the base kit.
  const old = scene.children[begin]
  if (old?.isMesh && old.material.vertexColors) {
    scene.remove(old)
    old.material.dispose()
    old.geometry.dispose()
  }
}
export function visitors(scene, map, profile, people, tex) {
  // Use the four textured bodies at storefronts throughout the city.
  const list = map.streetPeople.map((person) => courtVisitor(person, map))
  const crowd = { ...map, streetPeople: list.slice(0, 42), queue: [...map.queue, ...list.slice(42)] }
  return populate(scene, crowd, profile, people, tex, true)
}
function relight(scene) {
  for (const o of scene.children) {
    const m = o.material
    if (!m?.isMaterial) continue
    if (m.customProgramCacheKey().endsWith('-site')) {
      const slabs = m.map?.image instanceof HTMLCanvasElement
      if (slabs) {
        m.normalMap = library.stoneNormal
        m.normalScale.set(0.18, 0.18)
        decorate(m, 'slabs', (s) => {
          s.uniforms.stoneGrit = { value: library.concrete }
          s.fragmentShader =
            'uniform sampler2D stoneGrit;\n' +
            s.fragmentShader.replace(
              '#include <map_fragment>',
              `
            #include <map_fragment>
            vec3 grit=texture2D(stoneGrit,siteUV*519.).rgb;
            float age=texture2D(stoneGrit,siteUV*156.).r;
            diffuseColor.rgb*=clamp(vec3(.49)+grit*.74+age*.65,vec3(.54),vec3(1.38));
          `,
            )
        })
      }
      decorate(m, 'bounce', (s) => {
        Object.assign(s.uniforms, indirect)
        s.fragmentShader =
          'uniform sampler2D wide,localSky; uniform vec2 anchor;\n' +
          s.fragmentShader.replace(
            'outgoingLight*=1.-mask.r*.87;',
            `
          vec2 tileUV=((siteUV-.5)*1280.-anchor)/400.;
          float weight=1.-smoothstep(.29,.47,max(abs(tileUV.x-.5),abs(tileUV.y-.5)));
          float fine=texture2D(localSky,tileUV).r;
          float bounce=mix(texture2D(wide,siteUV).r,fine,weight*step(.001,fine));
          vec3 indirectColor=mix(vec3(.48,.44,.39),vec3(1.07,1.06,1.03),bounce);
          outgoingLight*=mix(vec3(1.),indirectColor,daylight);
          outgoingLight*=1.-mask.r*.75;`,
          )
      })
    }
    if (m.map === library.shops || o.name === 'Showroom glass') {
      decorate(m, 'lit-displays', (s) => {
        s.fragmentShader = s.fragmentShader
          .replace('(.56-.29*lightLevel)', '(.79-.21*lightLevel)')
          .replace('(.26+.63*grazing)', '(.16+.62*grazing)')
          .replace('.15+.49*grazing', '.095+.43*grazing')
      })
    }
    if (o.userData.sky) m.fragmentShader = m.fragmentShader.replace('.15+.38*h', '.38+.46*h')
    if (o.name === 'Leaf sprays') {
      decorate(m, 'green', (s) => {
        s.uniforms.variation = { value: library.leaf }
        s.fragmentShader =
          'uniform sampler2D variation;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          float blotch=texture2D(variation,fract(vMapUv*vec2(3.12,4.17))).g;
          float tip=smoothstep(.03,.49,abs(vMapUv.s-.5));
          outgoingLight*=vec3(.77,1.,.95)*(.65+.38*tip+.78*blotch);
          outgoingLight+=diffuseColor.rgb*vec3(.025,.039,.013);
          #include <opaque_fragment>`,
          )
      })
    }
    if (m.map === library.water) {
      decorate(m, 'canal', (s) => {
        s.uniforms.buildingSky = { value: library.sky }
        s.fragmentShader =
          'uniform sampler2D buildingSky;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          vec3 ray=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
          vec3 clouds=texture2D(buildingSky,vec2(.21+atan(ray.z,ray.x)/6.28318,.515+asin(clamp(ray.y,-1.,1.))/3.14159)+n*.062).rgb;
          float crest=smoothstep(.07,.49,ray.y+n.y*.18);
          vec3 bank=mix(vec3(.021,.077,.056),clouds,crest);
          outgoingLight=mix(outgoingLight,bank*(.23+.77*min(1.,outgoingLight.b*6.)),.49+.14*n.x);
          #include <opaque_fragment>`,
          )
      })
    }
  }
}
export function contactPass(renderer, scene, camera, profile, map) {
  courtyard(scene, trunks)
  trunks.length = 0
  delete profile.onBatch
  relight(scene)
  for (const o of scene.children) {
    if (
      o.isInstancedMesh &&
      o.userData.skipMirror &&
      (o.material.isMeshLambertMaterial || o.material.isMeshStandardMaterial)
    )
      courtyardFinish(o.material)
  }
  const world = stream(scene, map, library, profile.name === 'phone')
  // Continue the ground-level contact pass out onto the beach and water.
  const draw = contact(renderer, scene, camera, profile, { distance: () => -50 }, 0.49)
  if (new URLSearchParams(location.search).has('metrics')) window.islandStats = world.stats
  const updateView = (view) => {
    world.update(view)
    updateBeach(view.position)
  }
  return () => {
    if (stores.draw(renderer, camera, updateView, draw)) return
    world.update(camera)
    updateBeach(camera.position)
    for (const { car, show } of parked) {
      const d = car.position.distanceTo(camera.position)
      show(d, 2.45, 142)
      car.castShadow = d < 39
    }
    reflectPool(renderer, camera)
    draw()
  }
}
export function bind(nav, resize, query) {
  if (!query.has('time')) query.set('time', '16:40')
  // Frame the foreground waterline and the horizon together, then
  // restore the visitor's own lens when leaving the balcony.
  const go = nav.go
  let lens
  nav.go = (key) => {
    if (lens !== undefined) {
      ui.$('fov').value = lens
      lens = undefined
      resize()
    }
    go(key)
    if (key === 'pool-view') {
      lens = ui.$('fov').value
      ui.$('fov').value = '80'
      resize()
    }
  }
  const time = ui.bind(nav, resize, query)
  stores.controls.bind(nav, query, streetMap)
  if (query.get('hud') === '0') ui.$('hud').hidden = true
  const pace = document.createElement('button')
  pace.id = 'pace'
  pace.title = '이동 속도 변경 (R) · Shift를 누르면 가속'
  pace.setAttribute('aria-keyshortcuts', 'R')
  pace.innerHTML = '속도 <b>1×</b>'
  const change = () => {
    const n = nav.cyclePace()
    pace.lastElementChild.textContent = n + '×'
    pace.classList.toggle('fast', n > 1)
  }
  pace.onclick = change
  ui.$('air').after(pace)
  window.addEventListener('keydown', (e) => {
    if (
      e.code === 'KeyR' &&
      !e.repeat &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !e.target.matches?.('input,select,textarea')
    )
      change()
  })
  const hint = document.createElement('p')
  hint.textContent =
    '객실에서는 발코니 안에서 움직입니다. 자동 투어로 전망을 둘러보고 걷기로 정원에 내려가세요. 지상에서는 R 또는 속도 버튼으로 1·2·4·8배를 선택하고 Shift로 가속합니다.'
  ui.$('controls').append(hint)
  const link = ui.$('original')
  let last = ''
  return (dt) => {
    const sky = time(dt)
    const speed = ui.$('speed').value
    const params =
      nav.s.place + '|' + Math.floor(sky.instant / 60000) + '|' + speed + '|' + ui.$('quality').value
    if (last !== params) {
      setDiningHour(sky.minute / 60)
      const q = new URLSearchParams({
        classic: '1',
        place: comparison(nav.s.place),
        date: ui.$('date').value,
        speed,
        time: ui.$('time').lastElementChild.textContent,
      })
      if (q.get('place') !== nav.s.place) q.set('returnPlace', nav.s.place)
      if (ui.$('quality').value === '1.5') q.set('quality', 'high')
      link.href = './?' + q
      last = params
    }
    return sky
  }
}
