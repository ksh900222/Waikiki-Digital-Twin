import { clamp, toWorld } from './map.js'
// key, label, X, Z, eye altitude (0 = surface), target X, Z, altitude
export const places = [
  ['overlook', '와이키키 전경', -161, 142, 61, 112, 197, 10],
  ['beach', '와이키키 비치', -109, 66, 0, 80, 123, 3],
  ['moana', '모아나 서프라이더', 10, 109, 0, 29, 51, 11],
  ['royal', '로열 하와이안', -231, 45, 0, -249, 9, 9],
  ['kalakaua', '칼라카우아 거리', 55, 9, 0, 148, 103, 6],
  ['market', '인터내셔널 마켓 플레이스', -1, -23, 0, 15, -51, 7],
  ['hyatt', '하얏트 리젠시', 164, 175, 0, 185, 93, 44],
  ['kuhio', '쿠히오 비치', 265, 313, 0, 127, 168, 7],
  ['bay', '와이키키 베이', -75, 110, 0, 42, 47, 10],
  ['canal', '알라와이 운하', 100, -550, 0, 300, -390, 2],
  ['diamond', '다이아몬드 헤드', -49, 145, 18, 435, 486, 38],
  ['west', '서쪽 해안 전망', 211, 336, 118, -58, 39, 17],
  ['panorama', '셰러턴 해안 전망', -320, 30, 57, 126.91, 254.21, 14.397],
  ['town', '도심 항공뷰', 317, -475, 308, -40, 24, 4],
]
export function controller(map, update) {
  const s = {
    x: 0,
    z: 0,
    y: 0,
    yaw: 0,
    pitch: 0,
    air: false,
    swim: false,
    tour: false,
    place: '',
    keys: new Set(),
    joy: [0, 0],
  }
  let saved,
    pathT = 0,
    offset = 0
  function surface() {
    const floor = map.floor(s.x, s.z)
    s.swim = !s.air && floor < -1.22
    if (!s.air) s.y = Math.max(0.41, floor + 1.76)
  }
  function aim(x, z, y) {
    s.yaw = Math.atan2(x - s.x, s.z - z)
    s.pitch = Math.atan2(y - s.y, Math.hypot(x - s.x, z - s.z))
  }
  function go(key) {
    const [id, , x, z, y, a, b, h] = places.find((p) => p[0] === key) || places[0]
    Object.assign(s, { x, z, y, air: y > 0, tour: false, place: id })
    surface()
    aim(a, b, h)
    if (!s.air) saved = null
    update(s)
  }
  function mode(air) {
    if (s.air === air) {
      stop()
      return
    }
    if (air) {
      saved = { x: s.x, z: s.z, yaw: s.yaw, pitch: s.pitch, place: s.place }
      go('overlook')
    } else if (saved) {
      Object.assign(s, saved, { air: false, tour: false })
      surface()
      update(s)
    } else go('beach')
  }
  function stop() {
    if (s.tour) {
      s.tour = false
      update(s)
    }
  }
  function tour() {
    if (s.tour) {
      stop()
      return
    }
    pathT = 0
    offset = s.air ? 0 : s.swim ? 22 : -4.6
    s.tour = true
    stepTour(0)
    update(s)
  }
  function stepTour(dt) {
    pathT += dt
    if (s.air) {
      const t = pathT / 54
      const a = t * 2.28 + 0.45
      s.x = 365 * Math.cos(a) - 32
      s.z = 152 + Math.sin(a) * 249
      s.y = 126 + 56 * Math.sin(t * Math.PI)
      aim(112 - 275 * t, 102 - 145 * t, 19)
      if (t >= 1) stop()
    } else {
      const u = -171 + pathT * (s.swim ? 3 : 3.9)
      ;[s.x, s.z] = toWorld(u, map.beach(u) + offset)
      surface()
      aim(...toWorld(u + 34, map.beach(u + 34) + offset - 5), s.y + 1.25)
      if (u >= 268) stop()
    }
  }
  function elevate(d) {
    if (s.air) {
      stop()
      s.y = clamp(s.y + d, Math.max(12, map.roof(s.x, s.z) + 5), 660)
    }
  }
  function tick(dt) {
    const k = (name) => Number(s.keys.has(name))
    const move = k('KeyW') - k('KeyS') + s.joy[1],
      strafe = k('KeyD') - k('KeyA') + s.joy[0]
    const turn = k('ArrowRight') - k('ArrowLeft'),
      tilt = k('ArrowUp') - k('ArrowDown')
    const rise = k('KeyE') - k('KeyQ')
    if (move || strafe || turn || tilt || rise) stop()
    if (s.tour) {
      stepTour(dt)
      return
    }
    s.yaw += turn * dt * 1.4
    s.pitch = clamp(s.pitch + tilt * dt * 1.14, -1.555, 1.47)
    const speed =
      (s.air ? Math.max(18, s.y * 0.37) : s.swim ? 2.25 : 3.45) * (k('ShiftLeft') || k('ShiftRight') ? 3 : 1)
    if (rise) elevate(dt * rise * speed)
    if (!(move || strafe)) return
    const d = (dt * speed) / Math.max(1, Math.hypot(move, strafe))
    const dx = d * (move * Math.sin(s.yaw) + strafe * Math.cos(s.yaw)),
      dz = d * (-move * Math.cos(s.yaw) + strafe * Math.sin(s.yaw))
    if (s.air) {
      s.x = clamp(s.x + dx, -540, 570)
      s.z = clamp(s.z + dz, -650, 560)
      s.y = Math.max(s.y, map.roof(s.x, s.z) + 5)
    } else {
      if (!map.blocked(s.x + dx, s.z)) s.x += dx
      if (!map.blocked(s.x, s.z + dz)) s.z += dz
      const was = s.swim
      surface()
      if (was !== s.swim) update(s)
    }
  }
  return { s, go, mode, tour, stop, tick, elevate }
}
