import * as T from './three.module.min.js'
import sunCalc from './suncalc.js'
import { brightStars } from './bright-stars.js'

const latitude = 21.277,
  longitude = -157.827
const rad = Math.PI / 180
const day = 86400000,
  offset = -10 * 3600000
const epoch = Date.UTC(2000, 0, 1, 12)
const { sin, cos } = Math
export const directions = brightStars.map(
  ([, ra, dec]) =>
    new T.Vector3(cos(dec * rad) * cos(ra * rad), cos(dec * rad) * sin(ra * rad), sin(dec * rad)),
)

// Adapted from the Guam sky. Waikiki's local axes are east, up and south.
const lat = latitude * rad
const local = new T.Matrix4().set(0, 1, 0, 0, cos(lat), 0, sin(lat), 0, sin(lat), 0, -cos(lat), 0, 0, 0, 0, 1)
const turn = new T.Matrix4()
export function skyFrame(instant, frame = new T.Matrix4()) {
  // USNO approximate GMST (UTC for UT1) and IAU 1976 precession from J2000.
  const days = (instant - epoch) / day,
    t = days / 36525
  const lst = (280.46061837 + 360.98564736629 * days + 0.000387933 * t * t + longitude) % 360
  const scale = (t * rad) / 3600
  const zeta = (2306.2181 + (0.30188 + 0.017998 * t) * t) * scale
  const z = (2306.2181 + (1.09468 + 0.018203 * t) * t) * scale
  const theta = (2004.3109 - (0.42665 + 0.041833 * t) * t) * scale
  return frame
    .copy(local)
    .multiply(turn.makeRotationZ(z - lst * rad))
    .multiply(turn.makeRotationY(-theta))
    .multiply(turn.makeRotationZ(zeta))
}
function direction(v, { azimuth, altitude }) {
  const c = cos(altitude)
  v.set(-sin(azimuth) * c, sin(altitude), cos(azimuth) * c)
}

export function brightTarget(sky) {
  if (sky.sun.y > -0.12) return null
  const v = new T.Vector3()
  for (const point of directions) {
    v.copy(point).applyMatrix4(sky.rotation)
    if (v.y > 0.35 && v.dot(sky.moon) < 0.985) return v
  }
  return null
}

function midnight(value) {
  if (!/^\d{4}-\d\d-\d\d$/.test(value)) return null
  const t = Date.parse(value + 'T00:00:00Z')
  return Number.isFinite(t) && new Date(t).toISOString().startsWith(value) ? t - offset : null
}
const startOfDay = (t) => Math.floor((t + offset) / day) * day - offset
export function timePreset(name, instant) {
  const start = startOfDay(instant)
  const times = sunCalc.getTimes(new Date(start + day / 2), latitude, longitude)
  // Start shortly after sunrise or shortly before sunset to show the disc.
  if (name === 'dawn') return Math.round((times.sunrise - start) / 60000) + 6
  if (name === 'sunset') return Math.round((times.sunset - start) / 60000) - 12
  if (name === 'night') return 1260
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(name)
  return match ? +match[1] * 60 + +match[2] : 870
}

export function hawaiiClock(params, now = Date.now, heading = 0) {
  const axes = new T.Matrix4().makeRotationY(heading)
  const start = midnight(params.get('date')) ?? Date.UTC(2026, 2, 21, 10)
  const time = params.get('time')
  let live = time === 'now'
  let instant = live ? now() : start + timePreset(time, start) * 60000
  const requested = Number(params.get('speed') ?? 60)
  let speed = live ? 1 : [0, 1, 60, 360, 600, 1440].includes(requested) ? requested : 60
  const sky = { sun: new T.Vector3(), moon: new T.Vector3(), rotation: new T.Matrix4() }
  let changed = true
  function set(t) {
    live = false
    instant = t
    changed = true
  }
  return {
    get speed() {
      return speed
    },
    get live() {
      return live
    },
    setSpeed(rate) {
      live = false
      speed = rate
      changed = true
    },
    sync() {
      live = true
      speed = 1
      changed = true
    },
    setMinute(minute) {
      set(startOfDay(instant) + minute * 60000)
    },
    setDate(value) {
      const start = midnight(value)
      if (start !== null) set(start + (instant - startOfDay(instant)))
    },
    tick(seconds) {
      if (live) instant = now()
      else if (!changed) instant += Math.max(0, seconds) * 1000 * speed
      changed = false
      if (instant === sky.instant) return sky
      const date = new Date(instant)
      const moon = sunCalc.getMoonPosition(date, latitude, longitude)
      direction(sky.sun, sunCalc.getPosition(date, latitude, longitude))
      direction(sky.moon, moon)
      sky.roll = moon.parallacticAngle
      sky.phase = sunCalc.getMoonIllumination(date).fraction
      skyFrame(instant, sky.rotation)
      // The standalone 100 m street model is aligned with Kalākaua Avenue.
      if (heading) {
        sky.rotation.premultiply(axes)
        sky.sun.applyMatrix4(axes)
        sky.moon.applyMatrix4(axes)
      }
      sky.instant = instant
      sky.minute = Math.floor((instant - startOfDay(instant)) / 60000)
      return sky
    },
  }
}
export const hstStamp = (instant) => new Date(instant + offset).toISOString().slice(0, 16)
