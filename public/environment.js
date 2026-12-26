import * as T from './three.module.min.js'
import sunCalc from './suncalc.js'
import { V, mesh, lambert, PI, cos, sin, rand } from './geometry.js'
import { clamp } from './map.js'
const clock = { value: 0 },
  light = { value: 1 },
  dusk = { value: 0 },
  sunDir = { value: new V() }
export const env = { clock, light, dusk, sunDir }
export function atmosphere(scene, renderer, assets, profile) {
  const sunlight = new T.DirectionalLight(0xfff2db, 2.1)
  const hemi = new T.HemisphereLight(0xd8f2ff, 0xffe4cf, 1.8)
  scene.add(sunlight, hemi, sunlight.target)
  sunlight.castShadow = true
  sunlight.shadow.mapSize.setScalar(profile.shadow)
  Object.assign(sunlight.shadow.camera, {
    left: -330,
    right: 330,
    bottom: -330,
    top: 330,
    near: 10,
    far: 1300,
  })
  sunlight.shadow.bias = profile.name === 'desktop' ? -0.000046 : -0.00017
  sunlight.shadow.normalBias = profile.name === 'desktop' ? 0.033 : 0.095
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  scene.fog = new T.FogExp2(0xbce2f2, 0.000375)
  const sky = mesh(
    scene,
    new T.SphereGeometry(14000, 40, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { ...env, dayMap: { value: assets.sky }, eveMap: { value: assets.sunset } },
      vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 ray;
    uniform float clock,light,dusk;
    uniform vec3 sunDir;
    uniform sampler2D dayMap,eveMap;
    void main(){
      vec3 v=normalize(ray);
      float angle=atan(v.z,v.x)/6.283185;
      float y=.51+asin(clamp(v.y,-1.,1.))/3.141593;
      vec3 day=texture2D(dayMap,vec2(angle+.21+clock*.00012,y)).rgb;
      vec3 eve=texture2D(eveMap,vec2(angle+.38,y)).rgb;
      float h=smoothstep(-.03,.12,v.y);
      vec3 clear=mix(vec3(.58,.805,.98),vec3(.035,.305,.68),smoothstep(-.08,.46,v.y));
      vec3 color=mix(clear,day*vec3(.86,1.02,1.18),.15+.38*h);
      color=mix(color,eve*vec3(1.45,1.,.83)+vec3(.20,.055,.02)*(1.-h),dusk);
      float stars=fract(sin(dot(floor(vec2(angle,y)*1900.),vec2(7.89,44.12)))*4923.);
      vec3 night=mix(vec3(.045,.065,.12),vec3(.002,.007,.029),smoothstep(.0,.55,v.y));
      color=mix(night+step(.999,stars)*h*.45,color,light);
      float a=clamp(dot(v,sunDir),0.,1.);
      color+=vec3(1.,.71,.39)*(pow(a,90.)*.56+pow(a,1800.)*.7+smoothstep(.99993,.99998,a)*4.)*light;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
    }),
    false,
    false,
  )
  sky.renderOrder = -2
  sky.userData.sky = true
  let extent = 0
  let last = -1,
    origin = new V(1e6, 0, 0)
  return (seconds, minute, camera) => {
    clock.value = seconds
    sky.position.copy(camera.position)
    const focus = camera.position.clone()
    if (focus.y > 38) focus.addScaledVector(camera.getWorldDirection(new V()), Math.min(300, focus.y * 1.3))
    focus.y = 0
    const radius =
      camera.position.y < 15
        ? profile.name === 'phone'
          ? 65
          : profile.name === 'desktop'
            ? 56
            : 108
        : Math.min(510, 180 + camera.position.y * 1.25)
    if (
      Math.abs(last - minute) < 0.55 &&
      origin.distanceTo(focus) < radius * 0.28 &&
      Math.abs(radius - extent) < 20
    )
      return
    extent = radius
    Object.assign(sunlight.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius })
    sunlight.shadow.camera.updateProjectionMatrix()
    last = minute
    origin.copy(focus)
    const pos = sunCalc.getPosition(new Date(Date.UTC(2026, 2, 21, 10) + minute * 60000), 21.277, -157.827)
    const a = pos.altitude,
      b = pos.azimuth
    sunDir.value.set(-sin(b) * cos(a), sin(a), cos(b) * cos(a))
    const day = (light.value = T.MathUtils.smoothstep(a, -0.16, 0.055))
    const warm = (dusk.value = 1 - T.MathUtils.smoothstep(a, 0.025, 0.36))
    const dir = sunDir.value.clone()
    dir.y = Math.max(0.16, dir.y)
    sunlight.position.copy(focus).addScaledVector(dir.normalize(), 640)
    sunlight.target.position.copy(focus)
    sunlight.color.set(0xfff5e2).lerp(new T.Color(0xff9957), warm)
    sunlight.intensity = day * (2.98 - 1.03 * warm)
    hemi.intensity = 0.36 + day * (1.07 - 0.28 * warm)
    hemi.color.set(0x7393d6).lerp(new T.Color(0xc4e5ff), day)
    scene.fog.color
      .set(0x94c2d6)
      .lerp(new T.Color(0xffc295), warm)
      .lerp(new T.Color(0x233555), 1 - day)
    renderer.shadowMap.needsUpdate = true
  }
}
export function mountains(scene, heights, profile, map, ridge) {
  const step = profile.terrainStep
  const w = 640 / step,
    h = 448 / step
  const g = new T.PlaneGeometry(640 * 35.6, 448 * 35.6, w, h).rotateX(-PI / 2).translate(0, 0, -64 * 35.6)
  const p = g.attributes.position,
    colors = []
  for (let j = 0; j <= h; j++)
    for (let i = 0; i <= w; i++) {
      const k = j * (w + 1) + i,
        x = p.getX(k),
        z = p.getZ(k)
      const height = heights[j * step * 641 + i * step]
      const d = map.distance(x, z)
      let y = height - 3
      if (Math.hypot(x, z) < 1250 || (d > 0 && height < 45)) y = -8
      if (d < -180 && Math.hypot(x, z) > 1250) y = Math.max(y, 1)
      if (y > 22) y += (rand() - 0.5) * Math.min(9, y * 0.08)
      if (x > 890 && x < 3250 && z > 890 && z < 2700) y = Math.min(0, y)
      p.setY(k, y)
      const dry = x > 900 && z > 400
      const c = new T.Color(dry ? 0x5c623d : 0x2c563c).lerp(
        new T.Color(dry ? 0xc19658 : 0x8aab5d),
        clamp(height / 320 + rand() * 0.38, 0, 1),
      )
      colors.push(c.r, c.g, c.b)
    }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  const m = lambert({ vertexColors: true, fog: false })
  m.onBeforeCompile = (s) => {
    s.uniforms.haze = { value: scene.fog.color }
    s.vertexShader =
      'varying vec3 groundPos;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n groundPos=position;')
    s.fragmentShader =
      'varying vec3 groundPos;uniform vec3 haze;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec2 slope=groundPos.xz+groundPos.y*vec2(.23,.66);
      float ridges=sin(slope.x*.34+slope.y*.05+sin(groundPos.y*.19))+cos(slope.x*.11+slope.y*.16);
      float detail=fract(sin(dot(floor(groundPos.xz/5.),vec2(75.13,13.3)))*433.23);
      outgoingLight*=.88+.085*ridges+.23*detail;
      outgoingLight=mix(outgoingLight,haze,smoothstep(0.,14300.,length(vViewPosition))*.87+.015);
      #include <opaque_fragment>`,
      )
  }
  mesh(scene, g, m, false, false).userData.skipMirror = true

  // USGS bare earth in local metres. Keep sub-grid slope and concavity in
  // the colours on all devices, even when using fewer triangles.
  const stride = profile.ridgeStep
  const detail = new T.PlaneGeometry(2560, 2048, 320 / stride, 256 / stride)
    .rotateX(-PI / 2)
    .translate(2080, 0, 1784)
  const pts = detail.attributes.position,
    tones = []
  const sample = (i, j) => ridge[clamp(j, 0, 256) * 321 + clamp(i, 0, 320)] * 0.1
  for (let j = 0; j <= 256; j += stride)
    for (let i = 0; i <= 320; i += stride) {
      const k = (j / stride) * (320 / stride + 1) + i / stride
      const height = sample(i, j),
        x = pts.getX(k),
        z = pts.getZ(k)
      const slopeX = (sample(i + 1, j) - sample(i - 1, j)) / 16
      const slopeZ = (sample(i, j + 1) - sample(i, j - 1)) / 16
      const grade = Math.hypot(slopeX, slopeZ)
      const relief =
        height - 0.25 * (sample(i + 4, j) + sample(i - 4, j) + sample(i, j - 4) + sample(i, j + 4))
      const outer = clamp(Math.min(i, 320 - i, j, 256 - j) / 12, 0, 1)
      pts.setY(k, outer * (height + 2) - 3)
      const patch = sin(x * 0.047 + sin(z * 0.064)) * 0.12 + cos(z * 0.053 + x * 0.062) * 0.08 + rand() * 0.28
      const rock = clamp((grade - 0.21) * 1.35 + patch + height * 0.0012, 0, 1)
      const lit = clamp(0.72 + relief * 0.044 - slopeZ * 0.52 + patch * 0.34, 0.24, 1.24)
      const c = new T.Color(0x314824)
        .lerp(new T.Color(0x896746), rock)
        .lerp(new T.Color(0x463328), clamp((grade - 0.68) * 1.7, 0, 1))
        .multiplyScalar(lit)
      tones.push(c.r, c.g, c.b)
    }
  detail.setAttribute('color', new T.Float32BufferAttribute(tones, 3))
  detail.computeVertexNormals()
  const crater = mesh(scene, detail, m, false, false)
  crater.name = 'Diamond Head'
}
