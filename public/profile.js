// Choose once at startup. A split screen, an external display or a rotation
// should resize the drawing buffer without replacing the scene on the device.
const profiles = {
  phone: {
    label: '휴대폰',
    shadow: 1024,
    pixels: 760000,
    ratio: 1.4,
    detail: 130,
    trees: 145,
    terrainStep: 4,
    ridgeStep: 4,
    surfStep: 4,
    atlas: 512,
    fronds: 12,
    segments: 5,
    reflection: 0,
    target: 30,
    compactSky: true,
    compactWater: true,
  },
  ipad: {
    label: '아이패드·태블릿',
    shadow: 2048,
    pixels: 1850000,
    ratio: 1.5,
    detail: 215,
    trees: 245,
    terrainStep: 4,
    ridgeStep: 2,
    surfStep: 3,
    atlas: 768,
    fronds: 16,
    segments: 6,
    reflection: 384,
    target: 40,
    compactSky: true,
    compactWater: false,
  },
  desktop: {
    label: '컴퓨터',
    shadow: 4096,
    pixels: 8294400,
    ratio: 2,
    detail: 350,
    trees: 370,
    terrainStep: 4,
    ridgeStep: 1,
    surfStep: 2,
    atlas: 1024,
    fronds: 20,
    segments: 8,
    reflection: 704,
    target: 48,
    compactSky: false,
    compactWater: false,
  },
}
export function deviceType({ userAgent: ua = '', maxTouchPoints = 0, userAgentData, platform = '' }) {
  if (/iPhone|iPod|Windows Phone|Android.*Mobile/i.test(ua)) return 'phone'
  if (
    /iPad|Android|Tablet|Silk\//i.test(ua) ||
    (maxTouchPoints > 1 && (/Macintosh/i.test(ua) || platform === 'MacIntel'))
  )
    return 'ipad'
  return userAgentData?.mobile ? 'phone' : 'desktop'
}
export function selectProfile(device, params) {
  const explicit = params.get('profile')
  const legacy = params.get('lite')
  const fallback = legacy === '1' ? 'phone' : legacy === '0' ? 'desktop' : null
  const name = Object.hasOwn(profiles, explicit) ? explicit : fallback || deviceType(device)
  return { ...profiles[name], name }
}
export function pixelRatio(profile, width, height, dpr, quality, adaptive) {
  const ceiling = Math.sqrt(profile.pixels / (width * height))
  if (profile.name === 'desktop' && quality > 1) return Math.min(ceiling, dpr * quality)
  return Math.min(Math.min(profile.ratio, dpr), ceiling) * quality * adaptive
}

// Change only pixel density under sustained load. Ignore stalls during tab
// switches or compilation and allow a longer recovery period than downshift.
export function resolutionController(profile) {
  let scale = 1,
    elapsed = 0,
    count = 0,
    fast = 0,
    slow = 0
  return {
    get scale() {
      return scale
    },
    sample(dt) {
      if (dt <= 0 || dt > 0.25) return false
      elapsed += dt
      count++
      if (elapsed < 1.5) return false
      const fps = count / elapsed
      elapsed = count = 0
      slow = fps < profile.target * 0.88 ? slow + 1 : 0
      fast = fps > profile.target * 1.05 ? fast + 1 : 0
      const next = slow >= 2 ? Math.max(0.7, scale - 0.1) : fast >= 5 ? Math.min(1, scale + 0.1) : scale
      if (Math.abs(next - scale) < 0.01) return false
      scale = Number(next.toFixed(1))
      slow = fast = 0
      return true
    },
  }
}
