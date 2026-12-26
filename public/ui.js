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
    if (e.target.matches('select,input') && e.code.startsWith('Arrow')) return
    if (e.code === 'KeyH' && !e.repeat) hide()
    if (e.code === 'KeyF' && !e.repeat) nav.mode(!s.air)
    if (!e.metaKey && !e.ctrlKey) s.keys.add(e.code)
  })
  window.addEventListener('keyup', (e) => s.keys.delete(e.code))
  const touches = new Map()
  let stick = null
  function release(id) {
    touches.delete(id)
    if (stick === id) {
      stick = null
      s.joy = [0, 0]
      $('stick').hidden = true
    }
  }
  window.addEventListener('blur', () => {
    s.keys.clear()
    for (const id of touches.keys()) release(id)
  })
  world.onpointerdown = (e) => {
    close()
    world.setPointerCapture(e.pointerId)
    if ($('hud').hidden && e.pointerType === 'touch') $('hud').hidden = false
    const x = e.clientX,
      y = e.clientY
    touches.set(e.pointerId, { x, y })
    if (e.pointerType === 'touch' && x < innerWidth * 0.4 && touches.size === 1) {
      stick = e.pointerId
      Object.assign($('stick').style, { left: x + 'px', top: y + 'px' })
      $('stick').firstChild.style.transform = ''
      $('stick').hidden = false
    }
  }
  world.onpointermove = (e) => {
    const p = touches.get(e.pointerId)
    if (!p) return
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y
    if (stick === e.pointerId) {
      const r = Math.max(37, Math.hypot(dx, dy))
      s.joy = [dx / r, -dy / r]
      $('stick').firstChild.style.transform = 'translate(' + (dx / r) * 35 + 'px,' + (dy / r) * 35 + 'px)'
      return
    }
    nav.stop()
    if (touches.size === 2 && stick === null && s.air) {
      const b = [...touches.values()].find((v) => v !== p)
      nav.elevate((Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(e.clientX - b.x, e.clientY - b.y)) * 0.51)
    } else {
      s.yaw += dx * 0.004
      s.pitch = clamp(s.pitch - dy * 0.004, -1.55, 1.47)
    }
    p.x = e.clientX
    p.y = e.clientY
  }
  world.onlostpointercapture = (e) => release(e.pointerId)
  world.onwheel = (e) => {
    if (s.air) nav.elevate(e.deltaY * 0.12)
    else {
      $('fov').value = +$('fov').value + e.deltaY * 0.05
      resize()
    }
  }
  let minute = { sunset: 1112, night: 1260, dawn: 390 }[query.get('time')] || 870
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(query.get('time'))
  if (match) minute = +match[1] * 60 + +match[2]
  if (['1', '60', '600'].includes(query.get('speed'))) $('speed').value = query.get('speed')
  $('minute').oninput = () => (minute = +$('minute').value)
  document.querySelectorAll('[data-time]').forEach((b) => (b.onclick = () => (minute = +b.dataset.time)))
  let last
  return (dt) => {
    minute = (minute + (dt * Number($('speed').value)) / 60) % 1440
    if (last !== Math.floor(minute)) {
      last = Math.floor(minute)
      $('minute').value = last
      const stamp = [Math.floor(last / 60), last % 60].map((v) => String(v).padStart(2, '0')).join(':')
      $('readout').value = $('time').lastElementChild.textContent = stamp
      icon($('time').firstElementChild, minute < 378 || minute > 1125 ? 'moon' : 'sun')
    }
    return minute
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
