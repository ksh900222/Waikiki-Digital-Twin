import * as T from './three.module.min.js'
import sunCalc from './suncalc.js'
import { V, mesh, lambert, PI, cos, sin, rand } from './geometry.js'
import { clamp } from './map.js'
const clock = { value: 0 },
  light = { value: 1 },
  dusk = { value: 0 },
  sunDir = { value: new V() }
export const env = { clock, light, dusk, sunDir }
export function atmosphere(scene, renderer, assets, lite) {
  const sunlight = new T.DirectionalLight(0xfff2db, 2.1)
  const hemi = new T.HemisphereLight(0xd8f2ff, 0xffe4cf, 1.8)
  scene.add(sunlight, hemi, sunlight.target)
  sunlight.castShadow = true
  sunlight.shadow.mapSize.setScalar(lite ? 1024 : 3072)
  Object.assign(sunlight.shadow.camera, {
    left: -330,
    right: 330,
    bottom: -330,
    top: 330,
    near: 10,
    far: 1300,
  })
  sunlight.shadow.bias = -0.00017
  sunlight.shadow.normalBias = 0.095
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  scene.fog = new T.FogExp2(0xbce2f2, 0.00066)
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
      vec3 color=mix(vec3(.54,.79,.92),day*vec3(.87,1.02,1.12),.32+.68*h);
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
  let last = -1,
    origin = new V(1e6, 0, 0)
  return (seconds, minute, camera) => {
    clock.value = seconds
    sky.position.copy(camera.position)
    const focus = camera.position.clone()
    if (focus.y > 38) focus.addScaledVector(camera.getWorldDirection(new V()), Math.min(300, focus.y * 1.3))
    focus.y = 0
    if (Math.abs(last - minute) < 0.35 && origin.distanceTo(focus) < 95) return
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
    sunlight.intensity = day * (2.38 - 0.72 * warm)
    hemi.intensity = 0.35 + day * (1.47 - 0.37 * warm)
    hemi.color.set(0x7393d6).lerp(new T.Color(0xd8efff), day)
    scene.fog.color
      .set(0xb8dff1)
      .lerp(new T.Color(0xffc295), warm)
      .lerp(new T.Color(0x233555), 1 - day)
    renderer.shadowMap.needsUpdate = true
  }
}
export function mountains(scene, heights, lite, map) {
  const step = lite ? 4 : 2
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
      float ridges=sin(groundPos.x*.08+groundPos.z*.05+sin(groundPos.y*.07))+cos(groundPos.x*.19+groundPos.z*.16);
      float detail=fract(sin(dot(floor(groundPos.xz/5.),vec2(75.13,13.3)))*433.23);
      outgoingLight*=.88+.085*ridges+.23*detail;
      outgoingLight=mix(outgoingLight,haze,smoothstep(0.,11800.,length(vViewPosition))*.89+.066);
      #include <opaque_fragment>`,
      )
  }
  mesh(scene, g, m, false, false)
}
