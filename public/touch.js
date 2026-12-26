// Keep each thumb's role until release, even if it crosses the centre line.
export function touchControls(canvas, { start, move, look, air, elevate, fov }) {
  const pad = document.createElement('div')
  pad.id = 'stick'
  pad.setAttribute('aria-hidden', 'true')
  pad.innerHTML =
    '<svg viewBox="0 0 100 100"><path d="M44 16L50 10L56 16 M44 84L50 90L56 84 M16 44L10 50L16 56 M84 44L90 50L84 56"/></svg><span>이동</span>'
  const hint = document.createElement('div')
  hint.id = 'lookHint'
  hint.innerHTML =
    '<svg viewBox="0 0 44 24"><path d="M8 7l-5 5 5 5M36 7l5 5-5 5M11 12Q22 -3 33 12Q22 27 11 12Z"/><circle cx="22" cy="12" r="3"/></svg>둘러보기'
  const hud = document.getElementById('hud') || document.body
  hud.append(pad, hint)
  const pointers = new Map()
  let left = null
  const enable = () => document.body.classList.add('touch')
  if (matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1) enable()
  function release(e) {
    pointers.delete(e.pointerId)
    if (e.pointerId !== left) return
    left = null
    move(0, 0)
    pad.classList.remove('active')
    pad.style.cssText = ''
    pad.lastElementChild.style.transform = ''
  }
  function reset() {
    for (const pointerId of pointers.keys()) release({ pointerId })
  }
  window.addEventListener('blur', reset)
  window.addEventListener('resize', reset)
  document.addEventListener('visibilitychange', reset)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target !== canvas && !e.target.closest?.('#pace')) reset()
    },
    true,
  )
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || pointers.size >= 2) return
    enable()
    start()
    const { clientX: x, clientY: y, pointerId: id } = e
    canvas.setPointerCapture(id)
    const rect = pad.getBoundingClientRect()
    const nearPad =
      Math.hypot(x - rect.left - rect.width / 2, y - rect.top - rect.height / 2) < rect.width * 0.7
    // In the air, leave the central area available for two-finger zoom.
    if (left === null && (nearPad || (x < innerWidth * 0.44 && (!air() || y > innerHeight * 0.57)))) {
      left = id
      pad.classList.add('active')
      Object.assign(pad.style, { left: x + 'px', top: y + 'px' })
    } else hint.hidden = true
    pointers.set(id, { x, y })
  })
  canvas.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId)
    if (!p) return
    const x = e.clientX,
      y = e.clientY
    let dx = x - p.x,
      dy = y - p.y
    if (e.pointerId === left) {
      // A small neutral zone prevents drift. Taper sideways input for long straight walks.
      dx = Math.sign(dx) * Math.max(0, Math.abs(dx) - Math.abs(dy) * 0.105)
      const length = Math.hypot(dx, dy)
      const gain = Math.min(1, Math.max(0, (length - 5) / 35)) / Math.max(1, length)
      const u = dx * gain,
        v = dy * gain
      pad.lastElementChild.style.transform = 'translate(' + u * 31 + 'px,' + v * 31 + 'px)'
      move(u, -v)
      return
    }
    if (air() && left === null && pointers.size === 2) {
      const q = [...pointers.values()].find((a) => a !== p)
      elevate((Math.hypot(p.x - q.x, p.y - q.y) - Math.hypot(x - q.x, y - q.y)) * 0.51)
    } else {
      const scale =
        Math.min(0.008, Math.max(0.004, 3 / Math.min(innerWidth, innerHeight))) * Math.min(1, fov() / 64)
      look(dx * scale, dy * scale * 0.82)
    }
    p.x = x
    p.y = y
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(type, release)
}
