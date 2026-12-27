import { lane, laneLength, laneView, kitchen, nearestLanePoint } from './inland.js'
import { avenue, local, center, marketWalk, promenade } from './avenue.js'
import { clamp, toWorld } from './map.js'
// key, label, X, Z, eye altitude (0 = surface), target X, Z, altitude
const onStreet = (u, v, a, b, h) => [...avenue(u, v), 0, ...avenue(a, b), h]
export const places = [
  ['walk', '칼라카우아 보도', ...onStreet(-36, -9.67, -11, -10.14, 6.86)],
  ['block', '칼라카우아 100m 산책', ...onStreet(-60, center(-60) - 10.1, -42, -14.47, 5.41)],
  ['outrigger', '아웃리거 현관', ...onStreet(-14.5, 10.52, -14.5, 17.6, 5.26)],
  ['market', '인터내셔널 마켓 플레이스', ...onStreet(-14.48, 10.64, -14.48, -14, 8.16)],
  ['courtyard', '마켓 반얀트리 안뜰', ...onStreet(-14.5, -30.8, -17, -47, 6.92)],
  ['portico', '모아나 정문', ...onStreet(86.23, -10.6, 86.23, 23, 12.4)],
  ['center', '로열 하와이안 센터', ...onStreet(-114, 10.52, -75, 14.4, 6.2)],
  ['terrace', '치즈케이크 팩토리', ...onStreet(-86, 9.63, -75, 13.9, 5.42)],
  ['gallery', '마켓 전시장 외관', ...onStreet(0.45, 10.22, 0.45, -13.2, 6.92)],
  ['showroom', '전기차 전시장', ...onStreet(4, -8.32, 0.7, -12.3, 4.12)],
  ['biki', '프린세스 카이울라니 상가', ...onStreet(39, -10.32, 71, -9.83, 6.71)],
  ['arcade', '하얏트 아케이드', ...onStreet(222.7, 18.58, 224, -6, 10.1)],
  ['kuhio-ave', '쿠히오 거리', 76, -273, 0, 101, -263, 6.5],
  ['dukes', '듀크스 레인', ...lane(10.42, 3.93), 0, ...lane(22, 4.01), 5.06],
  ['stalls', '듀크스 노점 거리', ...lane(26, 3.13), 0, ...lane(34, 5.85), 4.34],
  ['udon', '마루가메 우동', ...kitchen(-10.5, 3.96), 0, ...kitchen(-2, 1.01), 4.76],
  ['overlook', '와이키키 전경', -161, 142, 61, 112, 197, 10],
  ['beach', '와이키키 비치', -109, 66, 0, 80, 123, 3],
  ['moana', '모아나 서프라이더', 10, 109, 0, 29, 51, 11],
  ['royal', '로열 하와이안', -231, 45, 0, -249, 9, 9],
  ['kalakaua', '칼라카우아 거리', ...onStreet(1, 10.55, 84, 11.5, 10)],
  ['hyatt', '하얏트 리젠시', 164, 175, 0, 185, 93, 44],
  ['bistro', '비치사이드 비스트로', ...onStreet(206.05, 50.61, 203.41, 50.33, 4.05)],
  ['bistro-patio', '비스트로 야외석', ...onStreet(209.96, 36.86, 208.44, 53.9, 3.39)],
  ['bistro-walk', '비스트로 해변 산책로', ...onStreet(210.247, 16.91, 207.29, 47, 6.52)],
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
    streetStart,
    marketStart,
    inland,
    shortWalk,
    offset = 0
  function surface() {
    const floor = map.floor(s.x, s.z)
    s.swim = !s.air && floor < -1.22
    if (!s.air) s.y = Math.max(0.41, floor + (map.distance(s.x, s.z) < -32 ? 1.85 : 1.76))
  }
  function aim(x, z, y) {
    s.yaw = Math.atan2(x - s.x, s.z - z)
    s.pitch = Math.atan2(y - s.y, Math.hypot(x - s.x, z - s.z))
  }
  function go(key) {
    const destination = key === 'outrigger' && map.hotelU !== undefined
      ? [key, '', ...onStreet(map.hotelU, 10.52, map.hotelU, 17.6, 5.26)]
      : places.find((p) => p[0] === key) || places[0]
    const [id, , x, z, y, a, b, h] = destination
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
    } else go('walk')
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
    const [u, v] = local(s.x, s.z)
    marketStart = s.air || s.swim ? null : nearestLanePoint(s.x, s.z)
    inland = v < center(u) && v > -40
    shortWalk = s.place === 'block' && inland && u >= -60.1 && u < 40
    streetStart =
      !s.air && !s.swim && (Math.abs(v - center(u)) < 28 || v < -45 || s.place === 'courtyard')
        ? u < -155 || u > 245 || v < -55
          ? -143
          : u
        : null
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
    } else if (marketStart !== null) {
      const d = Math.min(laneLength, marketStart + pathT * 1.88)
      Object.assign(s, laneView(d))
      surface()
      if (d >= laneLength) stop()
    } else if (streetStart !== null) {
      const end = shortWalk ? 40 : 284
      const u = Math.min(end, streetStart + pathT * (shortWalk ? 1.58 : 2.24))
      const {
        point: [x, z],
        yaw,
        pitch,
      } = shortWalk ? marketWalk(u) : promenade(u, inland)
      Object.assign(s, { x, z, yaw, pitch })
      surface()
      if (u >= end) stop()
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
  function tick(dt, pace = 1) {
    const k = (name) => Number(s.keys.has(name))
    const move = k('KeyW') - k('KeyS') + s.joy[1],
      strafe = k('KeyD') - k('KeyA') + s.joy[0]
    const turn = k('ArrowRight') - k('ArrowLeft'),
      tilt = k('ArrowUp') - k('ArrowDown')
    const rise = k('KeyE') - k('KeyQ')
    if (move || strafe || turn || tilt || rise) stop()
    if (s.tour) {
      stepTour(dt * pace)
      return
    }
    s.yaw += turn * dt * 1.4
    s.pitch = clamp(s.pitch + tilt * dt * 1.14, -1.555, 1.47)
    const speed =
      (s.air ? Math.max(18, s.y * 0.37) : s.swim ? 2.25 : map.distance(s.x, s.z) < -32 ? 1.86 : 3.45) *
      Math.min(8, pace * (k('ShiftLeft') || k('ShiftRight') ? 3 : 1))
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
