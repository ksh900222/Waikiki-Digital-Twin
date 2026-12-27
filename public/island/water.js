import { avenue } from '../avenue.js'
import { renderMirror } from '../reflections.js'
import * as T from '../three.module.min.js'
import { Batch, texture } from '../geometry.js'
import { courtyardFinish } from './courtyard.js'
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
  paving.userData.poolMirror = true
  courtyardFinish(paving.material)
  const basePaving = paving.material.onBeforeCompile
  paving.material.customProgramCacheKey = () => 'pool-paving'
  paving.material.onBeforeCompile = function (s, renderer) {
    basePaving.call(this, s, renderer)
    s.uniforms.axes = axes
    s.fragmentShader =
      'uniform vec2 axes;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec2 rel=vMapUv*6.75-vec2(${origin[0]},${origin[1]});
      vec2 p=vec2(rel.x+rel.y,rel.y-rel.x)*.70710678;
      float d=length(p-p/max(.001,length(p/axes)));
      float wet=exp(-d*.45);
      float poolsOfWater=smoothstep(.21,.61,texture2D(map,vMapUv*1.37).r);
      wet*=.55+.87*poolsOfWater;
      outgoingLight*=1.-wet*.24;
      outgoingLight+=vec3(.008,.041,.094)*wet*courtPower;
      vec3 eye=normalize(vViewPosition);
      vec3 reflected=(vec4(reflect(-eye,normal),0.)*viewMatrix).xyz;
      float sheen=pow(1.-abs(dot(eye,normal)),3.)*max(.0,reflected.y);
      // Project the reflected direction back into the baked fixture
      // map. The flagstone normals break up the long wet glints.
      vec2 ray=mat2(.723,-.691,.691,.723)*reflected.xz;
      vec3 streak=texture2D(courtLights,deckUV+ray*.035/max(.16,reflected.y)).rgb;
      float hot=pow(max(0.,streak.r+.54*streak.g),3.);
      outgoingLight+=vec3(1.,.69,.39)*(.19+4.7*hot)*sheen*courtPower*(.22+1.34*wet);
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
  const border = tile.add(scene, {}, false)
  border.userData.poolMirror = true
  courtyardFinish(border.material)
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
     vec2 rip=texture2D(waves,P.xz*.27+t*vec2(.011,-.009)).xy-.5;
     rip+=.52*(texture2D(waves,P.zx*.55+t*vec2(.007,.008)).xy-.5);
     vec3 V=normalize(cameraPosition-P);
     vec3 N=normalize(vec3(rip.x*.105,1.,rip.y*.105));
     float facing=clamp(dot(V,N),0.,1.);
     float depth=smoothstep(-axes.x,.5*axes.x,poolUV.x);
     vec2 q=poolUV+rip*.16;
     float radius=length(q/axes);
     float curb=length((q+vec2(axes.x+.4,0.))*vec2(1.1,.77));
     float stairs=1.-smoothstep(2.4,2.5,curb);
     float tread=smoothstep(.025,.13,fract(curb*2.5));
     float ca=texture2D(caustics,q*.17+t*.016).r+texture2D(caustics,q.yx*.231-t*.022).r;
     vec3 col=vec3(0.);
     // Lamp power is uniform across the draw. Only twilight needs both beds.
     if(bulbs<1.){
       vec3 bed=mix(vec3(.06,.73,.79),vec3(.008,.405,.568),depth);
       bed=mix(bed,vec3(.42,.86,.82)*(.25+.75*tread),stairs*.86);
       bed*=.67+ca*1.33;
       bed*=1.-.35*smoothstep(.93,1.,radius);
       col=bed*(outgoingLight*.72+vec3(.09,.19,.24));
     }
     if(bulbs>0.){
       // Opposing submerged fixtures below the coping. Cool cores and
       // broad beams are attenuated separately from surface reflections.
       float spot=0.,beam=0.;
       for(int i=0;i<2;i++){
         float side=float(i)*2.-1.;
         vec2 lamp=vec2(5.88*side,q.y<0.?-4.64:4.64);
         vec2 offset=lamp-q;
         float dist2=dot(offset,offset);
         spot+=.044/(.014+dist2);
         float cone=max(0.,dot(offset,normalize(lamp/(axes*axes))));
         beam+=exp(-.19*dist2)*(.25+.75*cone*cone/(.18+dist2));
       }
       vec3 blue=mix(vec3(.0004,.075,.338),vec3(.002,.24,.716),smoothstep(.15,.88,facing));
       // From the balconies the shorter optical path reveals the pale
       // pool floor and larger cones of light below the waterline.
       float overhead=smoothstep(.56,.98,facing);
       blue+=overhead*vec3(.026,.217,.207);
       blue*=.96+.094*ca-.32*smoothstep(.87,1.,radius);
       blue+=vec3(.024,.146,.51)*beam*(1.+1.85*overhead)+vec3(.58,.79,1.38)*spot;
       blue=mix(blue,blue*.69+vec3(.13,.26,.27)*tread,stairs*.77);
       col=mix(col,blue,bulbs);
     }
     vec4 projected=viewToPool*vec4(P,1.);
     vec2 coord=projected.xy/max(.001,projected.w)*.5+.5;
     vec2 slope=rip*mix(vec2(.008,.021),vec2(.003,.012),bulbs);
     slope.y+=.0014*sin(q.x*8.+q.y*11.-t*1.7);
     coord+=slope;
     vec2 edge=min(coord,1.-coord);
     float valid=smoothstep(.0,.025,min(edge.x,edge.y))*step(.0,projected.w);
     float fresnel=.026+mix(.92,.58,bulbs)*pow(1.-facing,4.+bulbs);
     vec3 reflection=texture2D(mirrored,clamp(coord,.002,.998)).rgb;
     float mirrorWeight=weight*valid;
     outgoingLight=mix(col,reflection,mirrorWeight*fresnel);
     if(bulbs>0. && weight>0.){
       // Small bulbs are narrower than the ripples. Spread their light
       // along the projected slope, favouring peaks over broad walls.
       vec2 spread=vec2(.0007*rip.x,.0018+.002*abs(rip.y));
       vec3 upper=texture2D(mirrored,coord+spread).rgb;
       vec3 lower=texture2D(mirrored,coord-spread).rgb;
       vec3 peak=max(reflection,.79*max(upper,lower));
       float contrast=max(0.,peak.g-min(upper.g,lower.g));
       float glow=smoothstep(.28,.89,min(peak.r,peak.g));
       float gain=.27+.81*smoothstep(.04,.51,contrast);
       outgoingLight+=peak*glow*gain*bulbs*mirrorWeight*(1.25-.95*facing);
     }
     if(day>0.)outgoingLight+=vec3(1.47,1.45,1.39)*day*smoothstep(0.,.05,sun.y)*pow(max(0.,dot(reflect(-V,N),sun)),1240.);
     if(moonLight>0.)outgoingLight+=vec3(.45,.63,.91)*moonLight*pow(max(0.,dot(reflect(-V,N),moonDir)),600.);
     #include <opaque_fragment>`,
      )
  }
  const phone = profile.name === 'phone'
  // On a phone, reflect a fixed subset of the instanced scenery. Copy only
  // transforms/colours near the basin, sharing all geometry and materials.
  // The main camera keeps its full moving view and normal detail distances.
  const mirrorLayer = 1
  const cushion = phone ? new T.BoxGeometry() : null
  if (phone)
    profile.onBatch = (geometry, material, items) => {
      // Sub-pixel leaves and ornaments need no second copy. A cushion's
      // silhouette in the small, moving reflection fits a single box.
      if (geometry.userData.smallPlants || geometry.name === 'Courtyard figure') return
      if (geometry.name === 'Lounger cushion' || geometry.name === 'Headrest') geometry = cushion
      const local = items.filter(([m]) => {
        const e = m.elements
        return (e[12] - origin[0]) ** 2 + (e[14] - origin[1]) ** 2 < 33 ** 2
      })
      if (!local.length) return
      const group = new T.InstancedMesh(geometry, material, local.length)
      group.layers.set(mirrorLayer)
      local.forEach(([m, c], i) => {
        group.setMatrixAt(i, m)
        group.setColorAt(i, c)
      })
      scene.add(group)
    }
  const frustum = new T.Frustum(),
    vp = new T.Matrix4()
  const bounds = new T.Box3().setFromObject(water)
  const mirror = new T.PerspectiveCamera(),
    dir = new T.Vector3(),
    lastPos = new T.Vector3(),
    lastLook = new T.Vector3()
  const plane = new T.Plane(),
    clip = new T.Vector4(),
    q = new T.Vector4(),
    up = new T.Vector3(0, 1, 0)
  mirror.userData.poolReflection = true
  const centre = new T.Vector3(origin[0], height, origin[1])
  // The pool occupies only part of the screen. Allocate its mirror on
  // first use and cache it independently of the animated normal map.
  let target, aspect, fov
  let stamp = -10,
    lastDay = -1,
    lastLamps = -1
  return (renderer, camera) => {
    const dist = centre.distanceTo(camera.position)
    if (
      dist > 60 ||
      camera.position.y <= height ||
      !frustum
        .setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
        .intersectsBox(bounds)
    ) {
      uniforms.weight.value = 0
      stamp = -Infinity
      return
    }
    camera.getWorldDirection(dir)
    const portrait = camera.aspect < 1
    const long = phone ? 448 : profile.name === 'ipad' ? 640 : 960
    const short = phone ? 256 : profile.name === 'ipad' ? 384 : 576
    const w = portrait ? short : long,
      h = portrait ? long : short
    if (!target) {
      if (phone) {
        mirror.layers.set(mirrorLayer)
        for (const o of scene.children) {
          if (o.isLight || o.userData.sky || o.userData.poolMirror) o.layers.enable(mirrorLayer)
        }
      }
      target = new T.WebGLRenderTarget(w, h)
      uniforms.mirrored.value = target.texture
    }
    uniforms.weight.value = 1 - T.MathUtils.smoothstep(dist, 37, 60)
    const elapsed = env.clock.value - stamp
    const turn = lastLook.dot(dir),
      moved = lastPos.distanceToSquared(camera.position)
    const shifted = turn < 0.99993 || moved > 0.0025
    const changed = Math.abs(env.light.value - lastDay) > 0.038 || Math.abs(env.lamps.value - lastLamps) > 0.038
    // A sustained slowdown first reduces pixel density in the main view.
    // Slow the extra pass in step with it, keeping the animated surface.
    const interval = phone ? (renderer.getPixelRatio() < 1.18 ? 0.15 : 0.09) : 0.04
    if (
      aspect === camera.aspect &&
      fov === camera.fov &&
      turn > 0.96 &&
      moved < 4 &&
      elapsed < (shifted || changed ? interval : phone ? 1.65 : 0.74)
    )
      return
    target.setSize(w, h)
    aspect = camera.aspect
    fov = camera.fov
    stamp = env.clock.value
    lastDay = env.light.value
    lastLamps = env.lamps.value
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
