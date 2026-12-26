import { renderMirror } from '../reflections.js'
import * as T from '../three.module.min.js'
import { Batch, texture } from '../geometry.js'
import { avenue } from '../avenue.js'
import { centre as origin, major, minor, rim, poolUV } from './pool.js'
import { env } from '../environment.js'
import { contains } from '../map.js'

const [flag, normal, light] = await Promise.all(
  ['flag', 'flag-n', 'ripple'].map(async (name, i) =>
    texture(await new T.TextureLoader().loadAsync('island/' + name + '.jpg'), i > 0),
  ),
)
flag.anisotropy = 8
const height = 2.274
export const deckLights = [
  [72.1, -45],
  [72.1, -54],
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
export function basin(scene, map, assets, profile) {
  const edge = Array.from({ length: 160 }, (_, i) => rim((Math.PI * i) / 80))
  const old = map.blocked
  map.blocked = (x, z) =>
    old(x, z) || (Math.abs(x - origin[0]) < major && Math.abs(z - origin[1]) < major && contains(edge, x, z))
  const deck = new Batch(),
    pool = new Batch(),
    tile = new Batch()
  const boundary = [
    [58, -67],
    [113, -67],
    [119, -56],
    [117, -37],
    [90, -28],
    [89, -15],
    [80, -15],
    [80, -26],
    [57, -26],
  ].map((pt) => avenue(...pt))
  deck.flat(boundary, 2.321, 0xffffff, [edge], 6.75)
  const paving = deck.add(
    scene,
    { map: flag, normalMap: normal, normalScale: new T.Vector2(0.56, 0.56) },
    false,
  )
  const axes = { value: new T.Vector2(major, minor) }
  paving.material.onBeforeCompile = (s) => {
    s.uniforms.bulbs = env.lamps
    s.uniforms.axes = axes
    s.uniforms.bollards = { value: deckLights.map((p) => new T.Vector2(...avenue(...p))) }
    s.fragmentShader =
      'uniform float bulbs; uniform vec2 axes; uniform vec2 bollards[' +
      deckLights.length +
      '];\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     vec2 rel=vMapUv*6.75-vec2(${origin[0]},${origin[1]});
     vec2 p=vec2(rel.x+rel.y,rel.y-rel.x)*.70710678;
     float d=length(p-p/max(.001,length(p/axes)));
     float warmth=.0;
     for(int i=0;i<${deckLights.length};i++){
       vec2 offset=bollards[i]-vMapUv*6.75;
       warmth+=1.6/(1.+dot(offset,offset)*1.6);
     }
     outgoingLight+=diffuseColor.rgb*vec3(1.,.59,.26)*warmth*bulbs;
     outgoingLight+=vec3(.015,.09,.13)*exp(-d*.38)*bulbs;
     #include <opaque_fragment>`,
      )
  }
  for (let i = 0; i < 160; i++) {
    const pt = (k, r, y) => {
      const [x, z] = rim((Math.PI * (i + k)) / 80, r)
      return [x, y, z]
    }
    tile.quad(
      pt(0, -0.01, 2.24),
      pt(1, -0.01, 2.24),
      pt(1, -0.01, 2.334),
      pt(0, -0.01, 2.334),
      i % 3 ? 0x206886 : 0x338fa2,
    )
    tile.quad(pt(0, 0, 2.325), pt(1, 0, 2.325), pt(1, 0.22, 2.325), pt(0, 0.22, 2.325), 0x756a59)
    tile.quad(
      pt(0.011, -0.018, 2.337),
      pt(0.989, -0.018, 2.337),
      pt(0.989, 0.221, 2.337),
      pt(0.011, 0.221, 2.337),
      i % 4 ? 0xe1caac : 0xc5ac95,
    )
  }
  tile.add(scene, {}, false)
  pool.flat(edge, height, 0xffffff)
  const water = pool.add(scene, {}, false)
  water.name = 'Princess pool'
  water.userData.skipMirror = true
  const pos = water.geometry.attributes.position,
    uv = water.geometry.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, ...poolUV(pos.getX(i), pos.getZ(i)))
  }
  const uniforms = {
    axes,
    waves: { value: assets.water },
    caustics: { value: light },
    sun: env.sunDir,
    moonDir: env.moonDir,
    moonLight: env.moonLight,
    bulbs: env.lamps,
    day: env.light,
    t: env.clock,
    viewToPool: { value: new T.Matrix4() },
    mirrored: { value: null },
    weight: { value: 0 },
  }
  water.material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms)
    s.vertexShader =
      'varying vec3 P; varying vec2 poolUV;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nP=position;poolUV=uv;')
    s.fragmentShader =
      `
   varying vec3 P; varying vec2 poolUV;
   uniform sampler2D mirrored,waves,caustics;
   uniform mat4 viewToPool;
   uniform vec2 axes;
   uniform float day,t,weight,moonLight,bulbs;
   uniform vec3 sun,moonDir;
   ` +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     vec2 rip=texture2D(waves,P.xz*.41+t*vec2(.021,-.019)).xy-.5;
     rip+=.64*(texture2D(waves,P.zx*.82+t*vec2(.016,.018)).xy-.5);
     vec3 V=normalize(cameraPosition-P);
     vec3 N=normalize(vec3(rip.x*.21,1.,rip.y*.21));
     float facing=clamp(dot(V,N),0.,1.);
     float depth=smoothstep(-axes.x,.5*axes.x,poolUV.x);
     vec2 q=poolUV+rip*.27;
     float radius=length(q/axes);
     float curb=length((q+vec2(axes.x+.4,0.))*vec2(1.1,.77));
     float stairs=1.-smoothstep(2.4,2.5,curb);
     float tread=smoothstep(.025,.13,fract(curb*2.5));
     float ca=texture2D(caustics,q*.17+t*.016).r+texture2D(caustics,q.yx*.231-t*.022).r;
     vec3 bed=mix(vec3(.06,.73,.79),vec3(.008,.405,.568),depth);
     bed=mix(bed,vec3(.42,.86,.82)*(.25+.75*tread),stairs*.86);
     bed*=.67+ca*1.33;
     bed*=1.-.35*smoothstep(.93,1.,radius);
     float spot=0.;
     for(int k=0;k<6;k++){
       float a=float(k)*1.047+.32;
       vec2 d=q-(axes-.68)*vec2(cos(a),sin(a));
       spot+=2.3/(1.+dot(d,d));
     }
     vec3 col=bed*(outgoingLight*.72+vec3(.09,.19,.24))+bulbs*(vec3(.003,.19,.56)+bed*.21+spot*vec3(.18,.46,.84));
     vec4 projected=viewToPool*vec4(P,1.);
     vec2 coord=projected.xy/max(.001,projected.w)*.5+.5+rip*vec2(.016,.039);
     float fresnel=.048+.65*pow(1.-facing,4.);
     vec3 reflection=texture2D(mirrored,clamp(coord,.002,.998)).rgb;
     outgoingLight=mix(col,reflection,weight*fresnel);
     outgoingLight+=vec3(3.,2.8,2.62)*day*smoothstep(0.,.05,sun.y)*pow(max(0.,dot(reflect(-V,N),sun)),650.);
     outgoingLight+=vec3(.45,.63,.91)*moonLight*pow(max(0.,dot(reflect(-V,N),moonDir)),600.);
     #include <opaque_fragment>`,
      )
  }
  if (!profile.reflection) return () => {}
  const mirror = new T.PerspectiveCamera(),
    dir = new T.Vector3(),
    lastPos = new T.Vector3(),
    lastLook = new T.Vector3()
  const plane = new T.Plane(),
    clip = new T.Vector4(),
    q = new T.Vector4(),
    up = new T.Vector3(0, 1, 0)
  const centre = new T.Vector3(origin[0], height, origin[1])
  const target = new T.WebGLRenderTarget(768, 448)
  uniforms.mirrored.value = target.texture
  let stamp = -10,
    lastDay = -1
  return (renderer, camera) => {
    const dist = centre.distanceTo(camera.position)
    if (dist > 60) {
      uniforms.weight.value = 0
      return
    }
    camera.getWorldDirection(dir)
    if (centre.clone().sub(camera.position).dot(dir) < -12) return
    uniforms.weight.value = 1 - T.MathUtils.smoothstep(dist, 37, 60)
    const elapsed = env.clock.value - stamp
    if (
      elapsed < 0.055 ||
      (elapsed < 0.7 &&
        dir.dot(lastLook) > 0.9998 &&
        lastPos.distanceTo(camera.position) < 0.12 &&
        Math.abs(env.light.value - lastDay) < 0.04)
    )
      return
    stamp = env.clock.value
    lastDay = env.light.value
    lastLook.copy(dir)
    lastPos.copy(camera.position)
    mirror.position.copy(camera.position)
    mirror.position.y = 2 * height - camera.position.y
    mirror.up.set(0, -1, 0)
    mirror.lookAt(dir.reflect(up).add(mirror.position))
    mirror.fov = camera.fov * 1.09
    mirror.aspect = camera.aspect
    mirror.far = camera.far
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld()
    uniforms.viewToPool.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    // The water plane is the near clip plane of the reflected view.
    plane.setFromNormalAndCoplanarPoint(up, centre).applyMatrix4(mirror.matrixWorldInverse)
    clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant)
    const p = mirror.projectionMatrix.elements
    q.set(Math.sign(clip.x) / p[0], Math.sign(clip.y) / p[5], -1, (1 + p[10]) / p[14])
    clip.multiplyScalar(2 / clip.dot(q))
    p[2] = clip.x
    p[6] = clip.y
    p[10] = clip.z + 1
    p[14] = clip.w
    water.visible = false
    try {
      renderMirror(renderer, target, scene, mirror)
    } finally {
      water.visible = true
    }
  }
}
