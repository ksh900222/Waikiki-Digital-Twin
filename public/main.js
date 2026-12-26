import { sedan } from './sedan.js'
import { planting } from './planting.js'
import { contactPass } from './contact.js'
import { carKit } from './traffic.js'
import { streets } from './streets.js'
import { visitors } from './visitors.js'
import { groundLight } from './ground-light.js'
import * as T from './three.module.min.js'
import { makeMap } from './map.js'
import { selectProfile, pixelRatio, resolutionController } from './profile.js'
import { instances, texture, reseed } from './geometry.js'
import { atmosphere, mountains } from './environment.js'
import { shore } from './shore.js'
import { buildings, roads } from './city.js'
import { beach, vegetation, sails } from './beach.js'
import { controller } from './navigation.js'
import { $, minimap, bind, refresh } from './ui.js'

async function start() {
  const query = new URLSearchParams(location.search)
  const profile = selectProfile(navigator, query)
  document.body.dataset.profile = profile.name
  $('device').textContent = profile.label
  const adaptive = resolutionController(profile)
  const renderer = new T.WebGLRenderer({
    canvas: $('world'),
    antialias: true,
    powerPreference: 'high-performance',
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(60, 1, 0.15, 16500)
  const loader = new T.TextureLoader(),
    assets = {}
  const files = {
    sky: 'kloofendal_48d_partly_cloudy_puresky',
    sunset: 'qwantani_sunset_puresky',
    sand: 'm-coast_sand_01',
    concrete: 'm-gravel_concrete_02',
    water: 'waternormals',
    shops: 'showrooms',
    people: 'pedestrians',
    evPaint: 'ev-diffuse',
    evNormal: 'ev-normal',
    evFinish: 'ev-orm',
    wood: 'm-brown_planks_04',
    stone: 'm-coral_stone_wall',
    bark: 'm-palm_tree_bark',
    barkNormal: 'm-palm_tree_bark_nor_gl',
    fern: 'm-fern_02_diff_1k',
    leaf: 'm-calathea_orbifolia_01_diff_1k',
    cutout: 'm-calathea_orbifolia_01_alpha_1k',
  }
  if (profile.compactSky || renderer.capabilities.maxTextureSize < 6144) {
    files.sky = 'm-' + files.sky
    files.sunset = 'm-' + files.sunset
  }
  if (profile.compactWater) files.water = 'm-' + files.water
  files.normal = 'm-coast_sand_01_nor_gl'
  const progress = $('loading').querySelector('progress')
  async function loadFile(name, format) {
    const response = await fetch('assets/' + name)
    if (!response.ok) throw new Error(name + ' ' + response.status)
    const data = await response[format]()
    progress.value++
    return data
  }
  const [data, terrain, ridge, streetData, vehicles, ferns, calathea, ev, people] = await Promise.all([
    loadFile('waikiki.json', 'json'),
    loadFile('oahu.bin', 'arrayBuffer'),
    loadFile('diamond-head.bin', 'arrayBuffer'),
    loadFile('streets.json', 'json'),
    loadFile('vehicles.bin', 'arrayBuffer'),
    loadFile('fern_02-lod.bin', 'arrayBuffer'),
    loadFile('calathea_orbifolia_01-lod.bin', 'arrayBuffer'),
    loadFile('sedan.bin', 'arrayBuffer'),
    loadFile('pedestrians.bin', 'arrayBuffer'),
    ...Object.entries(files).map(async ([key, path]) => {
      assets[key] = texture(
        await loader.loadAsync('assets/' + path + '.jpg'),
        ['water', 'normal', 'barkNormal', 'cutout', 'evNormal', 'evFinish'].includes(key),
      )
      progress.value++
    }),
  ])
  const map = makeMap(data),
    kit = instances(scene, profile)
  map.streets = streetData
  assets.plant = planting(assets, profile, ferns, calathea)
  assets.sedan = sedan(ev, assets)
  assets.cars = carKit(vehicles, assets)
  map.lighting = groundLight(scene, map, profile)
  const sky = atmosphere(scene, renderer, assets, profile)
  mountains(scene, new Int16Array(terrain), profile, map, new Int16Array(ridge))
  const reflect = shore(scene, map, assets, profile)
  reseed(2891)
  roads(scene, map, kit, assets)
  buildings(scene, map, kit, assets, profile)
  reseed(832)
  const streetView = streets(scene, map, streetData, assets, profile)
  reseed(7394)
  vegetation(map, kit, assets, profile)
  reseed(619)
  beach(scene, map, kit, profile)
  reseed(5718)
  const updateVisitors = visitors(scene, map, profile, people, assets.people)
  map.lighting.finish()
  kit.flush()
  const render = contactPass(renderer, scene, camera, profile, map)
  const boats = sails(scene)
  const drawMap = minimap(map)
  let previousView, previousFov
  const nav = controller(map, (state) => {
      if (previousView !== state.place) {
        if (state.place === 'panorama') {
          previousFov = $('fov').value
          $('fov').value = '43'
          resize()
        } else if (previousView === 'panorama') {
          $('fov').value = previousFov
          resize()
        }
        previousView = state.place
      }
      refresh(state)
    }),
    s = nav.s
  function resize() {
    renderer.setPixelRatio(
      pixelRatio(
        profile,
        innerWidth,
        innerHeight,
        devicePixelRatio,
        Number($('quality').value),
        adaptive.scale,
      ),
    )
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.fov = Number($('fov').value) + (camera.aspect < 0.85 ? 11 : 0)
    camera.updateProjectionMatrix()
  }
  $('quality').value = '1'
  resize()
  window.addEventListener('resize', resize)
  const time = bind(nav, resize, query)
  nav.go(
    query.get('place') ||
      (query.get('time') === 'sunset' ? 'west' : query.get('auto') === '1' ? 'overlook' : 'walk'),
  )
  if (query.get('auto') === '1') nav.tour()
  let last = performance.now(),
    seconds = 0
  function frame(now) {
    // The first rAF timestamp can precede the synchronous warm-up frame.
    now = Math.max(last, now)
    const elapsed = (now - last) / 1000
    if (adaptive.sample(elapsed)) resize()
    const dt = Math.min(0.12, elapsed)
    seconds += dt
    last = now
    nav.tick(dt)
    camera.position.set(s.x, s.y + (s.swim ? 0.067 * Math.sin(seconds * 2.3) : 0), s.z)
    camera.rotation.set(s.pitch, -s.yaw, 0, 'YXZ')
    sky(seconds, time(dt), camera)
    boats(seconds)
    updateVisitors(camera)
    kit.update(camera)
    streetView(camera, seconds, renderer)
    reflect(renderer, camera, seconds)
    drawMap(s)
    render()
    requestAnimationFrame(frame)
  }
  frame(last)
  $('loading').hidden = true
}
start().catch((error) => {
  console.error(error)
  $('loading').querySelector('p').textContent =
    '화면을 불러오지 못했습니다. 네트워크와 WebGL 2 설정을 확인해 주세요.'
  $('loading').querySelector('progress').hidden = true
})
