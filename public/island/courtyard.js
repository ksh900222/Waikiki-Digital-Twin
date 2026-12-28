// Local coordinates are metres along and across Kalākaua Avenue.
import * as T from '../three.module.min.js'
import { angle, avenue } from '../avenue.js'
import { env } from '../environment.js'

export const deckLights = [
  [70.67, -44.61],
  [75.86, -38.35],
  [91.6, -39.85],
  [99.69, -57.63],
  [70.86, -54],
  [79.6, -61.6],
  [96.4, -61.9],
  [105.2, -52],
  [105.2, -44.1],
  [98, -37],
  [88.4, -36.1],
  [80.7, -34.5],
  [81.84, -26],
  [87.1, -21],
  [74, -38],
]
export const sconces = [65, 73, 81, 89, 97, 105]
export const palms = [
  [70.41, -43, 13.9],
  [70.08, -56.7, 13.6],
  [70.1, -50, 15.4],
  [68.14, -38.67, 10.6],
  [79.3, -62.2, 13.4],
  [102, -61.4, 10.3],
  [99.5, -42, 12.6],
  [106.3, -48.8, 9.6],
  [109, -55, 8.7],
  [96, -35, 14.43],
  [88.4, -33, 9.4],
  [80, -32, 15.9],
  [69, -34, 11.9],
]
const field = { value: null }

// Bake separate footprints for the lanterns, restaurant and uplights. The
// deck, foliage and walls all use this one lookup instead of per-lamp draws.
function irradiance() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = 'black'
  g.fillRect(0, 0, 512, 512)
  g.scale(8, 8)
  g.translate(-54, 78)
  g.globalCompositeOperation = 'lighter'
  function add(x, z, r, k, channel) {
    const grad = g.createRadialGradient(x, z, 0, x, z, r)
    for (const [t, f] of [
      [0, 1],
      [0.18, 0.79],
      [0.44, 0.36],
      [0.72, 0.085],
      [1, 0],
    ])
      grad.addColorStop(t, 'rgba(' + channel + ',' + k * f + ')')
    g.fillStyle = grad
    g.fillRect(x - r, z - r, r * 2, r * 2)
  }
  for (const [x, z] of deckLights) add(x, z, 8.85, 1, '255,0,0')
  for (const x of [68, 71, 74]) add(x, -35.5, 4.7, 0.8, '255,0,0')
  for (const [x, z] of [
    [76, -50],
    [82, -42],
    [91, -41],
    [96, -43],
    [80, -58],
    [94, -58],
    [98, -52],
  ])
    add(x, z, 5.6, 0.48, '255,0,0')
  for (const x of sconces) add(x, -61.3, 6, 0.35, '0,255,0')
  for (let z = -57; z <= -39; z += 4) add(65, z, 10, 0.53, '0,255,0')
  for (let x = 63; x <= 107; x += 4) add(x, -65, 5, 0.56, '0,255,0')
  for (const [x, z] of palms) add(x, z, 4.56, 0.84, '0,0,255')
  for (const [x, z] of [
    [101, -40],
    [100, -45],
    [79, -36],
    [84, -30],
    [96, -39],
    [73, -35],
  ])
    add(x, z, 7, 0.63, '0,255,0')
  const texture = new T.CanvasTexture(c)
  texture.flipY = false
  return texture
}

const patched = new WeakSet()
export function courtyardFinish(m) {
  if (patched.has(m)) return
  patched.add(m)
  const before = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  m.customProgramCacheKey = () => key + '-courtyard'
  m.onBeforeCompile = function (s, renderer) {
    before.call(this, s, renderer)
    s.uniforms.courtLights = field
    s.uniforms.courtPower = env.lamps
    s.vertexShader =
      'varying vec3 courtP;\n' +
      s.vertexShader.replace(
        '#include <project_vertex>',
        `
      #include <project_vertex>
      vec4 sitePoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        sitePoint=instanceMatrix*sitePoint;
      #endif
      vec3 roomPos=(modelMatrix*sitePoint).xyz;
      courtP=roomPos;
      courtP.xz=mat2(${Math.cos(angle)},${Math.sin(angle)},${-Math.sin(angle)},${Math.cos(angle)})*(roomPos.xz+vec2(0.,41.));`,
      )
    s.fragmentShader =
      'varying vec3 courtP; uniform float courtPower; uniform sampler2D courtLights;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec2 deckUV=(courtP.xz-vec2(54.,-78.))/64.;
      // The warm light from the open sliding doors reaches the railing.
      if(courtPower>.001 && courtP.y>17. && courtP.z< -31. && courtP.y<39. && courtP.x<104.){
        vec3 roomDist=vec3(length(courtP-vec3(56.37,32.44,-37.39)),
                            length(courtP-vec3(86.57,34.91,-65.35)),
                            length(courtP-vec3(99.04,25.76,-65.35)));
        float glow=max(0.,1.-min(min(roomDist.x,roomDist.y),roomDist.z)*.238);
        outgoingLight+=courtPower*diffuseColor.rgb*vec3(1.91,1.19,.645)*glow*glow;
      }
      // Warm pools under the joists and thatch on the Outrigger lanai.
      if(courtP.y<6.14 && courtP.z>94.8 && courtP.z<115. && courtP.x> -32. && courtP.x< -4.){
        vec2 d=mod(courtP.xz-vec2(-29.65,96.39)+vec2(2.45,1.195),vec2(4.9,2.39))-vec2(2.45,1.195);
        float pool=1.-smoothstep(.05,2.92,length(d));
        float edge=1.-smoothstep(111.8,115.,courtP.z);
        float bounce=mix(.36,1.,courtPower);
        outgoingLight+=bounce*diffuseColor.rgb*vec3(1.14,.634,.29)*(.31+pool*.54)*edge;
      }
      // Light from the small display strip, confined to the cooler cabinet.
      if(courtPower>.001 && courtP.z>126. && courtP.z<131. && courtP.y<4.6 && abs(courtP.x+24.)<4.){
        vec2 d=mat2(.926,.376,-.376,.926)*(courtP.xz-vec2(-23.84,128.62));
        float strip=length(vec3(max(abs(d.x+.81)-1.32,0.),d.y+.718,courtP.y-4.06));
        outgoingLight+=courtPower*diffuseColor.rgb*vec3(.68,.52,.37)*(1.-smoothstep(0.,1.34,strip));
      }
      // Lanterns on the six posts of the Moana Beach Bar.
      if(courtPower>.001 && courtP.y<5.48 && abs(courtP.z-82.714)<5. && abs(courtP.x-82.53)<5.){
        vec2 d=courtP.xz-vec2(82.53,82.714);
        vec2 q=abs(mat2(.9913,-.1316,.1316,.9913)*d);
        float r=min(length(q-vec2(3.06,0.)),length(q-vec2(1.53,2.65)));
        float pool=(1.-smoothstep(.1,3.75,r))*smoothstep(1.95,3.6,courtP.y);
        outgoingLight+=courtPower*diffuseColor.rgb*vec3(1.25,.73,.32)*pool;
      }
      // Warm spill on the projecting, street-facing Moana verandas.
      if(courtPower>.001 && courtP.z>6. && courtP.z<30. && courtP.x>49. && courtP.x<182. && courtP.y<30.){
        float lamp=1.-smoothstep(0.,2.6,abs(mod(courtP.x-1.4,6.31)-3.155));
        float rise=smoothstep(4.,12.,courtP.y)*(1.-smoothstep(21.,30.,courtP.y));
        outgoingLight+=courtPower*diffuseColor.rgb*vec3(1.,.61,.29)*(.082+.24*lamp)*rise;
      }
      if(courtPower>.001 && courtP.y<26. && all(lessThan(abs(deckUV-.5),vec2(.5)))){
        vec3 spill=texture2D(courtLights,deckUV).rgb;
        float height=courtP.y-2.32;
        float lobby=spill.g*(.65+.23*smoothstep(1.,3.5,height))*exp(-.155*max(0.,height-3.));
        // Canvas roofs shade the chairs below. The pool side of a canopy
        // receives less than its top or the side facing the restaurant.
        float shade=smoothstep(-63.,-59.,courtP.z)*smoothstep(76.,80.,courtP.x);
        lobby*=1.-.78*shade*(1.-smoothstep(2.,3.2,height));
        lobby+=.048*smoothstep(1.,6.,height)*(1.-smoothstep(7.,23.,height));
        float pools=spill.r*.68*exp(-.43*abs(height-.62));
        float foliage=spill.b*(1.05+.28*smoothstep(1.,3.,height))*exp(-.169*max(0.,height-2.));
        float fade=1.-smoothstep(.35,.5,max(abs(deckUV.x-.5),abs(deckUV.y-.5)));
        // Scallops cast by the fixtures above the continuous white fascia.
        float drop=7.15-courtP.y;
        float dx=mod(courtP.x-61.,8.)-4.;
        float cone=(1.-smoothstep(.05,.35,abs(courtP.z+62.78)))*
          (1.-smoothstep(.3,1.,abs(dx)/(.23+max(drop,0.)*1.3)))*smoothstep(0.,.28,drop);
        vec3 warm=vec3(1.,.53,.22)*(pools+lobby)+vec3(1.,.89,.54)*foliage;
        warm+=vec3(1.,.81,.53)*cone*.25;
        float rimLight=exp(-.56*abs(courtP.y-2.5))*exp(-.32*abs(courtP.z+50.));
        warm+=vec3(1.,.52,.17)*spill.b*exp(-1.4*abs(height));
        outgoingLight+=diffuseColor.rgb*courtPower*fade*(warm+vec3(.015,.072,.193)*rimLight);
      }
      #include <opaque_fragment>`,
      )
  }
}

// Real hanging catenaries and light sources participate in the mirror pass.
// The luminous core and its small halo share a point, including on phones.
export function courtyard(scene, trunks) {
  field.value = irradiance()
  const bulbs = [],
    sizes = [],
    tones = [],
    wire = []
  function pos(x, y, z) {
    const [a, b] = avenue(x, z)
    return [a, y, b]
  }
  function bulb(x, y, z, size, c = 0xffd498) {
    bulbs.push(...pos(x, y, z))
    sizes.push(size)
    tones.push(...new T.Color(c).toArray())
  }
  for (const x of sconces) bulb(x, 7.06, -62.46, 1.93, 0xffedce)
  for (let x = 63; x <= 107; x += 4) bulb(x, 4.97, -63.38, 0.67)
  for (const [x, z] of deckLights) bulb(x, 3.09, z, 0.47)
  for (const x of [100.3, 99.63]) bulb(x, 4.73, -45, 0.95, 0xfff4db)
  const post = [72.1, 6.36, -44.2],
    post2 = [71.7, 6.58, -56.3]
  function strand(a, b, sag) {
    const n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.52)
    let previous = pos(...a)
    for (let i = 1; i <= n; i++) {
      const t = i / n
      const x = a[0] + (b[0] - a[0]) * t,
        z = a[2] + (b[2] - a[2]) * t
      const y = a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t)
      const next = pos(x, y, z)
      wire.push(...previous, ...next)
      bulb(x, y - 0.055, z, 0.66)
      previous = next
    }
  }
  for (const [x, y, z] of [post, post2]) wire.push(...pos(x, 2.32, z), ...pos(x, y, z))
  for (const z of [-56, -50, -44]) strand([64.7, 6.24, z], post, 0.57)
  strand(post, post2, 0.83)
  strand(post2, [64.7, 6.24, -47], 0.55)
  strand(post2, [79, 6.92, -62.73], 0.71)
  for (const [x, z] of palms.slice(0, 4)) {
    // Use the generated trunk's lean and taper, including at eye level.
    const [u, v] = avenue(x, z)
    const trunk = trunks.find(([a]) => Math.hypot(u - a[0], v - a[2]) < 0.08)
    if (!trunk) continue
    const [base, top] = trunk
    for (let i = 0; i < 74; i++) {
      const a = i * 0.85,
        y = 2.75 + i * 0.034
      const t = (y - base[1]) / (top[1] - base[1]),
        r = 0.293 - 0.12 * t
      bulbs.push(u + (top[0] - u) * t + r * Math.cos(a), y, v + (top[2] - v) * t + r * Math.sin(a))
      sizes.push(0.185)
      tones.push(1, 0.47, 0.105)
    }
  }
  const cable = new T.BufferGeometry()
  cable.setAttribute('position', new T.Float32BufferAttribute(wire, 3))
  const strings = new T.LineSegments(
    cable,
    new T.LineBasicMaterial({ color: 0x392e22, transparent: true, opacity: 0.55 }),
  )
  strings.userData.poolMirror = true
  scene.add(strings)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(bulbs, 3))
  g.setAttribute('span', new T.Float32BufferAttribute(sizes, 1))
  g.setAttribute('tint', new T.Float32BufferAttribute(tones, 3))
  const viewport = new T.Vector4(),
    pixels = { value: 1 }
  const points = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms: { power: env.lamps, pixels },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      uniform float pixels;
      attribute float span; attribute vec3 tint;
      varying vec3 col; varying float hot;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        float d=span*pixels*projectionMatrix[1][1]/max(-p.z,.1);
        gl_PointSize=clamp(d,4.,116.);
        col=tint*min(1.,d/4.);
        hot=smoothstep(.5,1.4,span);
      }`,
      fragmentShader: `
      uniform float power;
      varying vec3 col;varying float hot;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        if(r>.25)discard;
        float glow=exp(-20.*r)*(.071+.085*hot)+.63*exp(-154.*r)+4.6*exp(-610.*r);
        gl_FragColor=vec4(col*glow*power,1.);
        #include <colorspace_fragment>
      }`,
    }),
  )
  points.name = 'Splash Bar lights'
  points.onBeforeRender = (renderer, scene, camera) => {
    // Resolve the tiny filament through the low resolution mirror and
    // bilinear sampling, even when a bulb falls between two texels.
    const h = renderer.getCurrentViewport(viewport).w
    pixels.value = camera.userData.poolReflection ? Math.max(460, h * 1.58) : h * 1.08
    points.material.uniformsNeedUpdate = true
  }
  points.userData.poolMirror = true
  scene.add(points)
}
