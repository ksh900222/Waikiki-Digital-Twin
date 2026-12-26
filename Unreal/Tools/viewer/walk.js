import { touchControls } from '/tour/touch.js'
import * as T from '/tour/three.module.min.js'
import { atmosphere, env } from '/tour/environment.js'
import { angle, center, local } from '/tour/avenue.js'
import { bindTime } from '/tour/ui.js'
const ui = (id) => document.getElementById(id)
async function get(file, method = 'arrayBuffer') {
  const r = await fetch(file)
  if (!r.ok) throw Error(file + ' ' + r.status)
  return r[method]()
}
function geometry(buf) {
  const header = new DataView(buf),
    n = header.getUint32(4, true),
    nf = header.getUint32(8, true)
  if (header.getUint32(0) !== 0x574b3031 || 12 + n * 44 + nf * 12 !== buf.byteLength) throw Error('WK01')
  const a = new Float32Array(buf, 12, n * 11)
  for (let i = 0; i < a.length; i += 11) {
    a[i] *= 0.01
    const y = a[i + 1],
      ny = a[i + 4]
    a[i + 1] = a[i + 2] * 0.01
    a[i + 2] = y * 0.01
    a[i + 4] = a[i + 5]
    a[i + 5] = ny
  }
  const data = new T.InterleavedBuffer(a, 11),
    g = new T.BufferGeometry()
  for (const [key, size, start] of [
    ['position', 3, 0],
    ['normal', 3, 3],
    ['uv', 2, 6],
    ['color', 3, 8],
  ])
    g.setAttribute(key, new T.InterleavedBufferAttribute(data, size, start))
  g.setIndex(new T.BufferAttribute(new Uint32Array(buf, 12 + n * 44, nf * 3), 1))
  return g
}
// Keep the shared clock and its styles isolated from this viewer's controls.
function clockPanel(html, look) {
  const root = ui('clock').attachShadow({ mode: 'open' })
  root.innerHTML = `<link rel="stylesheet" href="/tour/style.css">
    <style>
      :host { --gold:#ffda76; --glass:#08252cdc; --gutter:16px; color-scheme:dark }
      #hud { background:none }
      #hud header { justify-content:flex-end; top:16px }
    </style>
    <div id="hud"><header><div class="tools"></div></header></div>`
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const button = doc.getElementById('time'),
    panel = doc.getElementById('sun')
  root.querySelector('.tools').append(button)
  root.getElementById('hud').append(panel)
  function open(value) {
    panel.hidden = !value
    button.ariaExpanded = value
    document.body.classList.toggle('settings-open', value)
  }
  button.onclick = () => open(panel.hidden)
  document.addEventListener('pointerdown', (e) => {
    if (e.target !== ui('clock')) open(false)
  })
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') open(false)
  })
  const query = new URLSearchParams(location.search)
  return bindTime(
    query,
    (v) => {
      open(false)
      look(v)
    },
    root,
    -angle,
  )
}
// Project shop and street light onto the walkable block once. Use the same
// coordinates as the exported scene (centimetres) and the avenue (metres).
function lampField(lights, posts) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const g = canvas.getContext('2d')
  g.scale(4, 4)
  g.translate(128, 64)
  g.fillStyle = 'black'
  g.fillRect(-128, -64, 256, 128)
  function glow(x, z, r, power) {
    const ramp = g.createRadialGradient(x, z, 0, x, z, r)
    ramp.addColorStop(0, 'rgba(255,255,255,' + power + ')')
    ramp.addColorStop(0.42, 'rgba(255,255,255,' + power * 0.58 + ')')
    ramp.addColorStop(1, 'transparent')
    g.fillStyle = ramp
    g.fillRect(x - r, z - r, 2 * r, 2 * r)
  }
  for (const [x, z, , watts, r] of lights) glow(x / 100, z / 100, r * 0.017, Math.min(1, watts / 900))
  for (const [x, z] of posts.map((p) => local(...p))) if (Math.abs(z) < 13) glow(x, z, 16, 0.62)
  for (const x of [-81, -51, -34.7, 5.75]) glow(x, center(x) - 6, 17, 0.64)
  const map = new T.CanvasTexture(canvas)
  map.flipY = false
  return map
}
async function main() {
  const [d, csv, collision, html, streets] = await Promise.all([
    get('walk.json', 'json'),
    get('route.csv', 'text'),
    get('collision.bin'),
    get('/tour/index.html', 'text'),
    get('/tour/assets/streets.json', 'json'),
  ])
  const route = csv
      .trim()
      .split('\n')
      .map((line) => line.split(',').map(Number)),
    walls = new Uint8Array(collision)
  const render = new T.WebGLRenderer({ antialias: true })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(65, 1, 0.045, 16500)
  document.body.append(render.domElement)
  function resize() {
    render.setPixelRatio(Math.min(1.5, devicePixelRatio))
    render.setSize(innerWidth, innerHeight)
    cam.aspect = innerWidth / innerHeight
    cam.updateProjectionMatrix()
  }
  resize()
  window.onresize = resize
  render.toneMapping = T.ACESFilmicToneMapping
  const loader = new T.TextureLoader(),
    textures = {},
    ready = []
  function tex(key, color = false) {
    if (!key) return null
    if (!textures[key]) {
      let t
      ready.push(
        new Promise((resolve, reject) => {
          t = loader.load('texture/' + key, resolve, undefined, () => reject(Error(key)))
        }),
      )
      t.flipY = key === 'sky'
      t.wrapS = t.wrapT = T.RepeatWrapping
      t.anisotropy = 8
      if (color) t.colorSpace = T.SRGBColorSpace
      textures[key] = t
    }
    return textures[key]
  }
  const sky = tex('sky', true)
  scene.environment = sky
  const load = async (name) => {
    const map = await loader.loadAsync('/tour/assets/' + name + '.jpg')
    map.colorSpace = T.SRGBColorSpace
    map.wrapS = map.wrapT = T.RepeatWrapping
    return map
  }
  const [sunset, moon] = await Promise.all([load('m-qwantani_sunset_puresky'), load('m-lroc_color_2k')])
  const updateSky = atmosphere(scene, render, { sky, sunset, moon }, { name: 'desktop', shadow: 4096 })
  scene.fog.density = 0.0036
  render.shadowMap.autoUpdate = true
  const glow = lampField(d.lights, streets.lamps)
  const mats = {}
  for (const [key, m] of Object.entries(d.materials)) {
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      map: tex(m.tex, true),
      metalness: m.metal,
      roughness: m.rough,
      normalMap: tex(m.normal),
      roughnessMap: tex(m.roughmap || m.arm || m.orm),
      metalnessMap: tex(m.orm),
      alphaMap: tex(m.mask === 'cutout' ? 'cutout' : ''),
      alphaTest: m.mask ? 0.45 : 0,
    })
    if (m.glass) Object.assign(mat, { transparent: true, opacity: 0.27, depthWrite: false })
    if (!m.glass) {
      mat.customProgramCacheKey = () => key
      mat.onBeforeCompile = (shader) => {
        if (m.weight != null)
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            'diffuseColor *= mix(vec4(1.), texture2D(map,vMapUv), ' + m.weight.toFixed(3) + ');',
          )
        shader.uniforms.lampPower = env.lamps
        shader.uniforms.glowMap = { value: glow }
        shader.vertexShader =
          'varying vec3 lampPos;\n' +
          shader.vertexShader.replace(
            '#include <project_vertex>',
            '#include <project_vertex>\n lampPos=(modelMatrix*vec4(transformed,1.)).xyz;',
          )
        shader.fragmentShader =
          'uniform float lampPower;uniform sampler2D glowMap;varying vec3 lampPos;\n' +
          shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          float spill=texture2D(glowMap,lampPos.xz/vec2(256.,128.)+.5).r;
          spill*=1.-smoothstep(3.,11.,lampPos.y);
          outgoingLight+=lampPower*diffuseColor.rgb*(vec3(.94,.53,.24)*spill+vec3(.042,.047,.065));
          #include <opaque_fragment>`,
          )
        if (m.emit) {
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            'totalEmissiveRadiance += diffuseColor.rgb * ' +
              m.emit.toFixed(3) +
              (key === 'Lamps' ? ' * (.04+.96*lampPower);' : ' * (1.+1.4*lampPower);'),
          )
        }
      }
    }
    mats[key] = mat
  }
  const models = [],
    queue = d.assets.slice()
  let count = 0
  async function worker() {
    while (queue.length) {
      const asset = queue.shift(),
        geo = geometry(await get(asset.name + '.wkm'))
      const mesh = new T.Mesh(geo, mats[asset.material])
      mesh.castShadow = !mesh.material.transparent
      mesh.receiveShadow = true
      if (asset.dynamic) models[Number(asset.name.slice(5))] = mesh
      else scene.add(mesh)
      ui('status').textContent = '거리 준비 중　' + Math.round((++count / d.assets.length) * 100) + '%'
    }
  }
  await Promise.all([...ready, ...Array.from({ length: 6 }, worker)])
  const cars = Array.from({ length: 12 }, (_, i) => models[i % models.length].clone())
  scene.add(...cars)
  const keys = new Set(),
    canvas = render.domElement
  let yaw,
    pitch,
    auto = false,
    step = 0,
    last = 0,
    seconds = 0
  function pose(x, z, a, p) {
    cam.position.set(x, 1.616, z)
    yaw = a
    pitch = p
  }
  function tour(on) {
    auto = on
    ui('tour').textContent = on ? '멈추기' : '자동 산책'
  }
  function start() {
    step = 0
    tour(true)
  }
  ui('tour').onclick = () => {
    if (step >= route.length - 1) step = 0
    tour(!auto)
  }
  ui('full').onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  for (const [id, view] of Object.entries({
    begin: [-36, -9.67, -1, 7],
    market: [-15, 11, -90, 12],
    hotel: [-14.5, 10.5, 90, 10],
  }))
    ui(id).onclick = () => {
      tour(false)
      step = 0
      pose(...view)
    }
  let pace = 1
  ui('pace').onclick = () => {
    pace = pace === 8 ? 1 : pace * 2
    ui('pace').textContent = '속도 ' + pace + '×'
  }
  window.onkeydown = (e) => {
    if (e.target === ui('clock')) return
    if (e.code === 'KeyR' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) ui('pace').click()
    if (e.code.startsWith('Shift')) keys.add(e.code)
    if (e.code === 'Space') {
      e.preventDefault()
      start()
    }
    if (/^(Key[WASD]|Arrow)/.test(e.code)) {
      tour(false)
      keys.add(e.code)
    }
  }
  window.onkeyup = (e) => keys.delete(e.code)
  window.onblur = () => keys.clear()
  let forward = 0,
    strafe = 0
  touchControls(canvas, {
    start: () => tour(false),
    air: () => false,
    fov: () => cam.fov,
    move(x, y) {
      strafe = x
      forward = y
    },
    look(dx, dy) {
      yaw += T.MathUtils.radToDeg(dx)
      pitch = T.MathUtils.clamp(pitch - T.MathUtils.radToDeg(dy), -83, 83)
    },
  })
  canvas.onpointerdown = (e) => {
    if (e.pointerType === 'touch') return
    tour(false)
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (e.pointerType !== 'touch' && canvas.hasPointerCapture(e.pointerId)) {
      yaw += e.movementX * 0.16
      pitch = T.MathUtils.clamp(pitch - e.movementY * 0.16, -83, 83)
    }
  }
  function clear(x, z) {
    const i = Math.round(x * 10) + 650,
      j = Math.round(z * 10) + 320
    return i >= 0 && i <= 1100 && j >= 0 && j <= 570 && !walls[j * 1101 + i]
  }
  const pressed = (key) => Number(keys.has(key))
  const time = clockPanel(html, (v) => {
    tour(false)
    yaw = T.MathUtils.radToDeg(Math.atan2(v.z, v.x))
    pitch = T.MathUtils.radToDeg(Math.asin(v.y))
  })
  function draw(now) {
    const elapsed = last ? Math.max(0, (now - last) / 1000) : 0
    const state = time(elapsed)
    const dt = Math.min(elapsed, 0.075)
    last = now
    seconds += dt
    const speed = Math.min(8, pace * (pressed('ShiftLeft') || pressed('ShiftRight') ? 3 : 1))
    if (auto) {
      step = Math.min(route.length - 1, step + 15.8 * dt * speed)
      const i = Math.floor(step),
        [x, z, a, p] = route[i].map((v, j) =>
          T.MathUtils.lerp(v, route[Math.min(i + 1, route.length - 1)][j], step - i),
        )
      pose(x / 100, z / 100, a, p)
      if (step >= route.length - 1) tour(false)
    } else {
      yaw += 80 * dt * (pressed('ArrowRight') - pressed('ArrowLeft'))
      pitch = T.MathUtils.clamp(pitch + 65 * dt * (pressed('ArrowUp') - pressed('ArrowDown')), -82, 82)
      const f = forward + pressed('KeyW') - pressed('KeyS'),
        s = strafe + pressed('KeyD') - pressed('KeyA')
      const r = T.MathUtils.degToRad(yaw),
        n = Math.max(1, Math.ceil((dt * 1.72 * speed) / 0.08)),
        v = (dt * 1.72 * speed) / n / Math.max(1, Math.hypot(f, s)),
        pos = cam.position
      for (let i = 0; i < n; i++) {
        const x = pos.x + v * (Math.cos(r) * f - Math.sin(r) * s),
          z = pos.z + v * (Math.sin(r) * f + Math.cos(r) * s)
        if (clear(x, pos.z)) pos.x = x
        if (clear(pos.x, z)) pos.z = z
      }
      pos.y = 1.616 - 0.12 * T.MathUtils.clamp((6.99 - Math.abs(pos.z - 0.4)) / 0.35, 0, 1)
    }
    cam.rotation.set(T.MathUtils.degToRad(pitch), -Math.PI / 2 - T.MathUtils.degToRad(yaw), 0, 'YXZ')
    cars.forEach((car, i) => {
      const lane = i % 4
      car.position.set(
        ((18.6 + i * 67.73 + seconds * (7.24 + lane * 0.42)) % 192) - 96,
        -0.1155,
        0.4 + (lane - 1.5) * 3.41,
      )
    })
    updateSky(seconds, state, cam)
    scene.environmentIntensity = 0.16 + env.light.value * 0.52 + env.moonLight.value * 0.06
    render.render(scene, cam)
    requestAnimationFrame(draw)
  }
  ui('begin').click()
  draw(performance.now())
  ui('status').hidden = true
  ui('clock').hidden = false
  document.querySelector('nav').hidden = false
}
main().catch((e) => {
  console.error(e)
  ui('status').textContent = '불러올 수 없습니다 · ' + e.message
})
