import * as T from './three.module.min.js'
import { clouds, starField } from './stars.js'
import { V, mesh, lambert, PI, cos, sin, rand } from './geometry.js'
import { clamp } from './map.js'
const clock = { value: 0 },
  light = { value: 1 },
  dusk = { value: 0 },
  lamps = { value: 0 },
  moonDir = { value: new V() },
  moonLight = { value: 0 },
  sunDir = { value: new V() }
export const env = { clock, light, dusk, lamps, sunDir, moonDir, moonLight }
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
  const uniforms = {
    ...env,
    dayMap: { value: assets.sky },
    eveMap: { value: assets.sunset },
    moonMap: { value: assets.moon },
    roll: { value: 0 },
  }
  const stars = starField(scene, uniforms, profile.name === 'phone')
  const sky = mesh(
    scene,
    new T.SphereGeometry(14000, 40, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        clouds +
        `varying vec3 ray;
    uniform float clock,light,dusk,moonLight,roll;
    uniform vec3 sunDir,moonDir;
    uniform sampler2D dayMap,eveMap,moonMap;
    void main(){
      vec3 v=normalize(ray);
      vec2 uv=skyUV(v,clock);
      // Across due west, atan wraps by a full turn. Unwrap the texture
      // derivatives so mip filtering does not draw a line through the sky.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=round(dx.x);
      dy.x-=round(dy.x);
      vec3 day=textureGrad(dayMap,uv,dx,dy).rgb;
      float h=smoothstep(-.03,.12,v.y);
      vec3 clear=mix(vec3(.58,.805,.98),vec3(.035,.305,.68),smoothstep(-.08,.46,v.y));
      vec3 color=mix(clear,day*vec3(.86,1.02,1.18),.15+.38*h);
      // Anchor the sunset panorama's bright patch to the solar azimuth.
      float az=atan(sunDir.z,sunDir.x)/6.283185;
      float ang=atan(v.z,v.x)/6.283185-az;
      vec3 eve=textureGrad(eveMap,vec2(ang+.60,uv.y+.018),dx,dy).rgb;
      float west=.5+.5*cos(ang*6.283185);
      float haze=exp(-8.*abs(v.y));
      vec3 twilight=mix(vec3(.048,.085,.22),vec3(.92,.29,.092),haze*(.23+.77*west));
      float late=1.-smoothstep(-.085,.086,sunDir.y);
      vec3 gold=eve*vec3(1.41,.924,.78)+vec3(.20,.055,.02)*(1.-h);
      color=mix(color,mix(gold,twilight+.24*gold,late),dusk);
      vec3 night=mix(vec3(.038,.055,.11),vec3(.0015,.0038,.014),smoothstep(.0,.55,v.y));
      float m=length(v-moonDir);
      float cloud=cover(day);
      night+=vec3(.22,.35,.59)*moonLight*(.016+.17*exp(-m*4.)+.49*exp(-m*48.));
      night+=cloud*vec3(.013,.016,.025)*(.69+moonLight);
      color=mix(night,color,light);
      float a=clamp(dot(v,sunDir),0.,1.);
      float direct=smoothstep(-.012,.009,sunDir.y)*(1.-.68*cloud*(1.-dusk));
      vec3 solar=mix(vec3(1.,.93,.78),vec3(1.,.55,.19),dusk);
      color+=solar*(pow(a,90.)*.41+pow(a,1800.)*.85)*light;
      color+=vec3(1.,.88,.62)*(1.-smoothstep(.006,.008,length(v-sunDir)))*4.*direct;
      // A sphere lit from the same direction as the street and the sea.
      if(m<.009 && moonDir.y>0.){
        vec3 right=normalize(cross(moonDir,vec3(0.,1.,0.)));
        vec3 top=cross(right,moonDir);
        vec2 q=vec2(dot(v,right),dot(v,top))/.0068;
        float nz=sqrt(max(.0,1.-dot(q,q)));
        vec3 n=right*q.x+top*q.y-moonDir*nz;
        float cs=cos(roll),sn=sin(roll);
        vec2 disk=mat2(cs,-sn,sn,cs)*q;
        vec2 coord=vec2(.5+atan(disk.x,max(.0001,nz))/6.283185,.5+asin(clamp(disk.y,-1.,1.))/3.141593);
        vec3 maria=textureLod(moonMap,coord,1.).rgb;
        float lambert=max(0.,dot(n,sunDir));
        vec3 face=maria*vec3(1.05,1.11,1.18)*(.69+.68*pow(lambert,.34));
        float opacity=smoothstep(0.,.015,moonDir.y)*(1.-smoothstep(.0058,.0078,m));
        color=mix(color,mix(color*(.28+.72*light),face,smoothstep(.0,.1,lambert)),opacity*(1.-.78*light)*(1.-.82*cloud));
      }
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
    }),
    false,
    false,
  )
  sky.renderOrder = -2
  sky.userData.sky = true
  const focus = new V(),
    view = new V(),
    origin = new V(1e6, 0, 0)
  const tmp = new T.Color()
  const smooth = T.MathUtils.smoothstep
  let extent = 0,
    last = -Infinity,
    wasLunar
  return (seconds, state, camera) => {
    clock.value = seconds
    sky.position.copy(camera.position)
    stars(state)
    uniforms.roll.value = state.roll
    sunDir.value.copy(state.sun)
    moonDir.value.copy(state.moon)
    const y = state.sun.y
    const day = (light.value = smooth(y, -0.175, 0.06))
    const warm = (dusk.value = 1 - smooth(y, 0.025, 0.36))
    lamps.value = 1 - smooth(y, -0.11, 0.035)
    const lunar = y < -0.013
    const moon = (moonLight.value = state.phase * smooth(state.moon.y, 0, 0.16) * smooth(-y, 0.013, 0.14))
    const dir = lunar ? state.moon : state.sun
    if (lunar) sunlight.color.set(0xaecaff)
    else sunlight.color.set(0xfff5e2).lerp(tmp.set(0xff9957), warm)
    sunlight.intensity = lunar ? 0.32 * moon : smooth(y, -0.013, 0.088) * (2.98 - 1.03 * warm)
    hemi.intensity = 0.24 + 0.084 * moon + day * (1.19 - 0.29 * warm)
    hemi.color.set(0x7393d6).lerp(tmp.set(0xc4e5ff), day)
    hemi.groundColor.set(0x8f99b7).lerp(tmp.set(0xffe4cf), day)
    scene.fog.color
      .set(0x94c2d6)
      .lerp(tmp.set(0xffb480), warm)
      .lerp(tmp.set(0x213151), 1 - day)
    // All light vectors move continuously. Snap the shadow origin and amortize
    // shadow renders separately, leaving time for coastal and pool reflections.
    focus.copy(camera.position)
    if (focus.y > 38) focus.addScaledVector(camera.getWorldDirection(view), Math.min(300, focus.y * 1.3))
    focus.y = 0
    const radius =
      camera.position.y < 15
        ? profile.name === 'phone'
          ? 65
          : profile.name === 'desktop'
            ? 56
            : 108
        : Math.min(510, 180 + camera.position.y * 1.25)
    if (origin.distanceTo(focus) >= radius * 0.28 || Math.abs(radius - extent) > 20) {
      extent = radius
      Object.assign(sunlight.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius })
      sunlight.shadow.camera.updateProjectionMatrix()
      origin.copy(focus)
      sunlight.target.position.copy(origin)
      renderer.shadowMap.needsUpdate = true
    }
    sunlight.position.copy(origin).addScaledVector(dir, 640)
    if (
      lunar !== wasLunar ||
      Math.abs(state.instant - last) >= (profile.name === 'desktop' ? 30000 : 60000)
    ) {
      renderer.shadowMap.needsUpdate = true
      last = state.instant
      wasLunar = lunar
    }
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
