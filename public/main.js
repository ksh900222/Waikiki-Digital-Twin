import * as T from './three.module.min.js'
import { makeMap } from './map.js'
import { instances, texture } from './geometry.js'
import { atmosphere, mountains } from './environment.js'
import { shore } from './shore.js'
import { buildings, roads } from './city.js'
import { beach, vegetation, sails } from './beach.js'
import { controller } from './navigation.js'
import { $, minimap, bind, refresh } from './ui.js'

async function start() {
  const query = new URLSearchParams(location.search)
  const lite = query.has('lite') ? query.get('lite') === '1' : Math.min(innerWidth, innerHeight) < 600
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
    bark: 'm-palm_tree_bark',
  }
  const [data, terrain] = await Promise.all([
    fetch('assets/waikiki.json').then((r) => r.json()),
    fetch('assets/oahu.bin').then((r) => r.arrayBuffer()),
    ...Object.entries(files).map(async ([key, path]) => {
      assets[key] = texture(await loader.loadAsync('assets/' + path + '.jpg'), key === 'water')
      $('loading').querySelector('progress').value++
    }),
  ])
  const map = makeMap(data),
    kit = instances(scene)
  const sky = atmosphere(scene, renderer, assets, lite)
  mountains(scene, new Int16Array(terrain), lite, map)
  shore(scene, map, assets)
  roads(scene, map, kit, assets)
  buildings(scene, map, kit, assets)
  vegetation(map, kit, assets, lite)
  beach(scene, map, kit)
  kit.flush()
  const boats = sails(scene)
  const drawMap = minimap(map)
  const nav = controller(map, refresh),
    s = nav.s
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.4 : 1.5) * Number($('quality').value))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.fov = Number($('fov').value) + (camera.aspect < 0.85 ? 11 : 0)
    camera.updateProjectionMatrix()
  }
  $('quality').value = '1'
  resize()
  window.addEventListener('resize', resize)
  const time = bind(nav, resize, query)
  nav.go(query.get('place') || (query.get('time') === 'sunset' ? 'west' : 'overlook'))
  if (query.get('auto') === '1') nav.tour()
  let last = performance.now(),
    seconds = 0
  function frame(now) {
    const dt = Math.min(0.12, (now - last) / 1000)
    seconds += dt
    last = now
    nav.tick(dt)
    camera.position.set(s.x, s.y + (s.swim ? 0.067 * Math.sin(seconds * 2.3) : 0), s.z)
    camera.rotation.set(s.pitch, -s.yaw, 0, 'YXZ')
    sky(seconds, time(dt), camera)
    boats(seconds)
    drawMap(s)
    renderer.render(scene, camera)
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
