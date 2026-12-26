import { hawaiiClock, timePreset, hstStamp, brightTarget } from './astronomy.js'
import { touchControls } from './touch.js'
import { places } from './navigation.js'
import { toWorld, clamp } from './map.js'
export const $ = (id) => document.getElementById(id)
const paths = {
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  moon: 'M21 13A9 9 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z',
  mute: 'M11 4 5.8 9H2v6h3.8L11 20ZM16 9l6 6m0-6-6 6',
  wave: 'M11 4 5.8 9H2v6h3.8L11 20ZM15 8q4 4 0 8M18 5q7 7 0 14',
  sliders:
    'M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0M18 17a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  pin: 'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  up: 'm6 15 6-6 6 6',
  walk: 'M16 4a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0M5 13l2-4 5-2 3 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 5-4 2',
  swim: 'M2 18q2-2 5 0t5 0 5 0 5 0M3 14l8-6-4-3 2-2 6 4-2 6M21 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  air: 'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
  play: 'M6 4.5a1 1 0 0 1 1.5-.8l12 7.5a1 1 0 0 1 0 1.6l-12 7.5a1 1 0 0 1-1.5-.8Z',
  pause: 'M8 5v14M16 5v14',
  help: 'M8 9a4 4 0 1 1 6.5 3c-1.4 1-2.5 1.2-2.5 3M12 19h.01',
}
function icon(el, name) {
  el.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>'
}
let timeout
export function toast(message) {
  $('status').textContent = message
  $('status').hidden = false
  clearTimeout(timeout)
  timeout = setTimeout(() => ($('status').hidden = true), 2200)
}
export function refresh(s) {
  $('air').ariaPressed = s.air
  $('walk').ariaPressed = !s.air
  $('tour').ariaPressed = s.tour
  $('walk').lastElementChild.textContent = s.swim ? '수영' : '걷기'
  $('tour').lastElementChild.textContent = s.tour ? '투어 정지' : '자동 투어'
  icon($('tour').firstElementChild, s.tour ? 'pause' : 'play')
  icon($('walk').firstElementChild, s.swim ? 'swim' : 'walk')
  for (const btn of $('choices').children) btn.classList.toggle('selected', btn.dataset.key === s.place)
}
function audio() {
  let context, gain
  $('sound').onclick = async () => {
    if (!context) {
      context = new AudioContext()
      gain = context.createGain()
      const buffer = context.createBuffer(1, context.sampleRate * 9, context.sampleRate)
      const noise = buffer.getChannelData(0)
      for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1
      const src = context.createBufferSource(),
        low = context.createBiquadFilter()
      low.frequency.value = 725
      src.loop = true
      src.buffer = buffer
      src.connect(low).connect(gain).connect(context.destination)
      const swell = context.createOscillator(),
        amount = context.createGain()
      swell.frequency.value = 0.157
      amount.gain.value = 0.045
      gain.gain.value = 0.07
      swell.connect(amount).connect(gain.gain)
      swell.start()
      src.start()
      await context.resume()
    } else if (context.state === 'running') await context.suspend()
    else await context.resume()
    const on = context.state === 'running'
    icon($('sound').firstElementChild, on ? 'wave' : 'mute')
    $('sound').ariaPressed = on
    $('sound').ariaLabel = '파도 소리 ' + (on ? '끄기' : '켜기')
  }
}
export function bind(nav, resize, query) {
  const { s } = nav,
    world = $('world')
  document.querySelectorAll('[data-icon]').forEach((i) => icon(i, i.dataset.icon))
  function close(id) {
    for (const panel of document.querySelectorAll('.panel')) panel.hidden = panel.id !== id
    for (const b of document.querySelectorAll('[data-panel]')) b.ariaExpanded = b.dataset.panel === id
    $('mapButton').classList.remove('large')
  }
  for (const btn of document.querySelectorAll('[data-panel]'))
    btn.onclick = () => close($(btn.dataset.panel).hidden ? btn.dataset.panel : null)
  for (const [key, label] of places) {
    const b = document.createElement('button')
    b.textContent = label
    b.dataset.key = key
    b.onclick = () => {
      close()
      nav.go(key)
      toast(label)
    }
    $('choices').append(b)
  }
  $('air').onclick = () => {
    close()
    nav.mode(true)
  }
  $('walk').onclick = () => {
    close()
    nav.mode(false)
  }
  $('tour').onclick = () => {
    close()
    nav.tour()
  }
  $('mini').onchange = () => ($('mapButton').hidden = !$('mini').checked)
  $('mapButton').onclick = () => {
    const open = !$('mapButton').classList.contains('large')
    close()
    $('mapButton').classList.toggle('large', open)
    $('mapButton').ariaLabel = open ? '지도 축소' : '지도 확대'
  }
  const hide = () => {
    close()
    $('hud').hidden = !$('hud').hidden
  }
  $('hide').onclick = () => {
    toast('H 키 또는 화면 터치로 복원')
    setTimeout(hide, 950)
  }
  world.ondblclick = () => {
    if ($('hud').hidden) hide()
  }
  if (!document.fullscreenEnabled) $('full').hidden = true
  $('full').onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  $('quality').onchange = resize
  $('fov').oninput = resize
  audio()
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
      close()
      $('hud').hidden = false
      return
    }
    if (e.target.matches('select,input')) return
    if (e.code === 'KeyH' && !e.repeat) hide()
    if (e.code === 'KeyF' && !e.repeat) nav.mode(!s.air)
    if (!e.metaKey && !e.ctrlKey) s.keys.add(e.code)
  })
  window.addEventListener('keyup', (e) => s.keys.delete(e.code))
  window.addEventListener('blur', () => s.keys.clear())
  function look(dx, dy) {
    nav.stop()
    s.yaw += dx
    s.pitch = clamp(s.pitch - dy, -1.55, 1.47)
  }
  touchControls(world, {
    start() {
      close()
      $('hud').hidden = false
      nav.stop()
    },
    move(x, y) {
      s.joy = [x, y]
    },
    look,
    air: () => s.air,
    elevate: nav.elevate,
    fov: () => +$('fov').value,
  })
  let mouse
  world.onpointerdown = (e) => {
    if (e.pointerType === 'touch') return
    close()
    world.setPointerCapture(e.pointerId)
    mouse = [e.clientX, e.clientY]
  }
  world.onpointermove = (e) => {
    if (e.pointerType === 'touch' || !mouse || !world.hasPointerCapture(e.pointerId)) return
    look((e.clientX - mouse[0]) * 0.004, (e.clientY - mouse[1]) * 0.004)
    mouse = [e.clientX, e.clientY]
  }
  world.onwheel = (e) => {
    if (s.air) nav.elevate(e.deltaY * 0.12)
    else {
      $('fov').value = +$('fov').value + e.deltaY * 0.05
      resize()
    }
  }
  return bindTime(query, (v) => {
    nav.stop()
    s.yaw = Math.atan2(v.x, -v.z)
    s.pitch = Math.min(1.47, Math.asin(v.y))
    close()
  })
}

export function bindTime(query, look, root = document, heading = 0) {
  const $ = (id) => root.getElementById(id)
  const timer = hawaiiClock(query, Date.now, heading)
  let sky = timer.tick(0)
  const sync = () => {
    $('speed').value = String(timer.speed)
    $('now').ariaPressed = timer.live
  }
  $('speed').onchange = () => {
    timer.setSpeed(+$('speed').value)
    sync()
  }
  $('now').onclick = () => {
    timer.sync()
    sync()
  }
  $('date').onchange = () => {
    timer.setDate($('date').value)
    $('date').value = hstStamp(timer.tick(0).instant).slice(0, 10)
    sync()
  }
  $('minute').oninput = () => {
    timer.setMinute(+$('minute').value)
    sync()
  }
  for (const btn of root.querySelectorAll('[data-time]'))
    btn.onclick = () => {
      timer.setMinute(timePreset(btn.dataset.time, sky.instant))
      sync()
    }
  sync()
  function aim(v) {
    if (v && v.y >= 0) look(v)
  }
  $('findSun').onclick = () => aim(sky.sun)
  $('findMoon').onclick = () => aim(sky.moon)
  $('findStar').onclick = () => aim(brightTarget(sky))
  let last,
    initial = query.get('look')
  return (dt) => {
    sky = timer.tick(dt)
    if (initial) {
      if (initial === 'stars') aim(brightTarget(sky))
      if (initial === 'sun') aim(sky.sun)
      if (initial === 'moon') aim(sky.moon)
      initial = null
    }
    const minute = Math.floor(sky.instant / 60000)
    if (minute !== last) {
      last = minute
      const stamp = hstStamp(sky.instant)
      const date = stamp.slice(0, 10)
      if ($('date').value !== date) $('date').value = date
      $('minute').value = sky.minute
      $('readout').value = $('time').lastElementChild.textContent = stamp.slice(11)
      icon($('time').firstElementChild, sky.sun.y < 0 ? 'moon' : 'sun')
      for (const [id, v, name] of [
        ['findSun', sky.sun, '태양'],
        ['findMoon', sky.moon, '달'],
      ]) {
        const el = $(id)
        el.disabled = v.y < 0
        el.textContent =
          name + (el.disabled ? ' ↓' : ' ' + Math.round((Math.asin(v.y) * 180) / Math.PI) + '°')
        el.title = name + (el.disabled ? ' · 지평선 아래' : ' 방향 보기')
      }
      $('findStar').disabled = sky.sun.y > -0.12
      $('skyInfo').textContent = '달의 밝은 면 ' + Math.round(100 * sky.phase) + '%　·　↓ 지평선 아래'
    }
    return sky
  }
}
export function minimap(map) {
  const base = document.createElement('canvas')
  base.width = base.height = 2048
  const g = base.getContext('2d')
  g.translate(1024, 1024)
  g.scale(1.4, 1.4)
  function path(points, fill, w = 0) {
    g.beginPath()
    points.forEach(([x, z]) => g.lineTo(x, z))
    if (w) {
      g.strokeStyle = fill
      g.lineWidth = w
      g.stroke()
    } else {
      g.fillStyle = fill
      g.fill()
    }
  }
  g.fillStyle = '#58c6d2'
  g.fillRect(-740, -740, 1480, 1480)
  const coast = []
  for (let i = -1300; i < 1300; i += 6) coast.push(toWorld(i, map.beach(i)))
  path([...coast, [1500, -1500], [-1500, -1500]], '#ebe8dc')
  path(coast, '#ffe1a2', 18)
  for (const r of map.parks) path(r, '#a8d79a')
  path(map.canal, '#58c6d2')
  for (const b of map.buildings) path(b.p, '#c4c9c6')
  for (const [w, p] of map.roads) if (w >= 4) path(p, 'white', w + 3)
  const c = $('map').getContext('2d')
  let last = ''
  return (s) => {
    const large = $('mapButton').classList.contains('large')
    const key = [large, Math.round(s.x), Math.round(s.z), Math.round(s.yaw * 80)].join()
    if (key === last) return
    last = key
    const scale = large ? 0.54 : s.air ? 0.85 : 1.6
    const x = large ? 0 : s.x,
      z = large ? -50 : s.z
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.fillStyle = '#58c6d2'
    c.fillRect(0, 0, 640, 640)
    c.drawImage(
      base,
      320 - (x + 1024 / 1.4) * scale,
      320 - (z + 1024 / 1.4) * scale,
      (2048 * scale) / 1.4,
      (2048 * scale) / 1.4,
    )
    if (large) {
      c.font = 'bold 16px sans-serif'
      c.lineWidth = 4
      c.strokeStyle = 'white'
      c.fillStyle = '#174051'
      for (const [text, a, b] of [
        ['와이키키 비치', -274, 134],
        ['쿠히오 비치', 260, 348],
        ['알라와이 운하', 196, -442],
        ['하얏트', 192, 124],
        ['모아나', -21, 53],
        ['인터내셔널 마켓', -27, -140],
        ['로열 하와이안', -365, -28],
      ]) {
        c.strokeText(text, 320 + a * scale, 320 + (b - z) * scale)
        c.fillText(text, 320 + a * scale, 320 + (b - z) * scale)
      }
    }
    c.translate(320 + (s.x - x) * scale, 320 + (s.z - z) * scale)
    c.rotate(s.yaw)
    c.scale(large ? 0.44 : 1, large ? 0.44 : 1)
    c.beginPath()
    c.moveTo(0, 0)
    c.arc(0, 0, 164, -2.15, -1)
    c.fillStyle = '#1569ea36'
    c.fill()
    c.beginPath()
    c.moveTo(0, -57)
    c.lineTo(38, 39)
    c.lineTo(0, 23)
    c.lineTo(-38, 39)
    c.closePath()
    c.fillStyle = '#146af3'
    c.fill()
    c.lineWidth = 8
    c.lineJoin = 'round'
    c.strokeStyle = 'white'
    c.stroke()
  }
}
