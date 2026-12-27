import * as T from '../three.module.min.js'
import { env } from '../environment.js'
import { avenue } from '../avenue.js'
import { pool, spa, deckDepth, deckWidth } from './hyattPlan.js'

// Local +X looks over Kalakaua. The Ewa tower is at the start of the deck.
// This is a separate eye from the street wayfinding point.
const [cx, cz] = avenue(226, -4.02)
const nx = -0.7417272093300784,
  nz = 0.6707016825231723
const orientation = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.atan2(-nz, nx))
export function deckCamera(cam, eye) {
  // Approximate 3F elevation and seaward offset to clear the simplified tower shells.
  const across = eye.position.x - deckWidth / 2 + 13,
    along = eye.position.z + deckDepth / 2
  cam.position.set(cx + nx * across - nz * along, 15.22 + eye.position.y, cz + nz * across + nx * along)
  cam.quaternion.copy(orientation).multiply(eye.quaternion)
  cam.fov = eye.fov
  cam.aspect = eye.aspect
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
}
const waterY = 0.039
function waterMesh(b, mirror, pv, sun) {
  const geometry = new T.PlaneGeometry(b.w, b.d)
  const material = new T.ShaderMaterial({
    uniforms: {
      map: { value: mirror.texture },
      pv: { value: pv },
      size: { value: new T.Vector2(b.w, b.d) },
      radius: { value: b.r },
      clock: env.clock,
      day: env.light,
      sun: { value: sun },
      jets: { value: b === spa ? 1 : 0 },
    },
    vertexShader: `
      varying vec3 p;
      varying vec2 local;
      uniform vec2 size;
      void main(){
        local=(uv-.5)*size;
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `
      uniform sampler2D map;
      uniform float clock,day,radius,jets;
      uniform vec3 sun;
      uniform vec2 size;
      uniform mat4 pv;
      varying vec3 p;
      varying vec2 local;
      void main(){
        vec2 q=abs(local)-size*.5+radius;
        float depth=radius-length(max(q,0.))-min(max(q.x,q.y),0.);
        if(depth<0.)discard;
        vec2 u=local*vec2(5.,6.);
        float a=sin(u.x+.61*u.y+clock*1.37)+sin(u.y*1.84-u.x*.35-clock*1.87);
        float b=sin(u.x*2.7+u.y*1.3-clock*1.13+a)+cos(u.y*2.43-u.x*1.93+clock*1.33);
        vec3 V=normalize(cameraPosition-p);
        vec3 N=normalize(vec3(a*.036,1.,b*.051));
        vec4 reflected=pv*vec4(p,1.);
        vec2 uv=.5+.5*reflected.xy/reflected.w+N.xz*.14;
        vec3 sky=texture2D(map,clamp(uv,.003,.997)).rgb;
        float fresnel=.13+.74*pow(1.-max(dot(V,N),0.),3.);
        float glint=pow(max(dot(reflect(-V,N),sun),0.),180.);
        float ripple=pow(max(.0,1.-abs(a+b*.53)),4.);
        vec3 base=mix(vec3(.015,.118,.64),vec3(.049,.421,.446),day);
        base+=vec3(.09,.23,.26)*(ripple*.6+.6*exp(-depth)+jets*.39*abs(b));
        float lamps=length(vec2(abs(local.x)-size.x*.46,mod(local.y+1.76,3.52)-1.76));
        base+=vec3(.19,.41,.69)*(1.-day)*exp(-lamps*1.3);
        vec3 col=mix(base,sky,fresnel)+glint*day*2.8;
        vec3 edgeColor=mix(vec3(.47,.39,.29),vec3(.72,.68,.57),day);
        col=mix(edgeColor,col,smoothstep(.19,.22,depth));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  })
  const m = new T.Mesh(geometry, material)
  m.rotation.x = -Math.PI / 2
  m.position.set(b.x, waterY, b.z)
  m.updateMatrixWorld()
  return m
}

export function deckOutlook(scene, space, phone) {
  const target = (w, h) => new T.WebGLRenderTarget(w, h, { colorSpace: T.SRGBColorSpace })
  const horizon = target(phone ? 642 : 1152, phone ? 418 : 720)
  const mirror = target(phone ? 384 : 672, phone ? 224 : 384)
  const cam = new T.PerspectiveCamera(68, 1, 0.12, 16500),
    reflected = new T.PerspectiveCamera()
  const pv = new T.Matrix4(),
    frustum = new T.Frustum(),
    sun = new T.Vector3(),
    dir = new T.Vector3()
  const skies = scene.children.filter((o) => o.userData.sky)
  const pools = [pool, spa].map((b) => waterMesh(b, mirror, pv, sun))
  const floor = space.scene.children.find((m) => m.material.defines.PART_floor)
  space.scene.add(...pools)
  space.scene.background = horizon.texture
  const last = new T.Vector3(),
    rot = new T.Quaternion()
  let previous = -Infinity,
    aspect = 0
  const sky = new T.Color()
  function draw(renderer, viewer, update) {
    viewer.updateMatrixWorld()
    const now = performance.now()
    const changed =
      last.distanceToSquared(viewer.position) > 0.0001 ||
      rot.angleTo(viewer.quaternion) > 0.001 ||
      aspect !== viewer.aspect
    const prev = renderer.getRenderTarget(),
      shadow = renderer.shadowMap.needsUpdate
    const centers = skies.map((o) => o.position.clone())
    try {
      if (changed || now - previous > (phone ? 150 : 80)) {
        deckCamera(cam, viewer)
        update(cam)
        skies.forEach((o) => o.position.copy(cam.position))
        renderer.setRenderTarget(horizon)
        renderer.render(scene, cam)
        previous = now
        aspect = viewer.aspect
        last.copy(viewer.position)
        rot.copy(viewer.quaternion)
        frustum.setFromProjectionMatrix(pv.multiplyMatrices(viewer.projectionMatrix, viewer.matrixWorldInverse))
        if (pools.some((m) => frustum.intersectsObject(m))) {
          reflected.copy(viewer)
          reflected.position.y = waterY * 2 - viewer.position.y
          viewer.getWorldDirection(dir)
          dir.y *= -1
          reflected.up.set(0, -1, 0)
          reflected.lookAt(dir.add(reflected.position))
          reflected.updateMatrixWorld()
          pv.multiplyMatrices(reflected.projectionMatrix, reflected.matrixWorldInverse)
          for (const m of pools) m.visible = false
          floor.visible = false
          space.scene.background = sky.setRGB(
            0.012 + 0.29 * env.light.value,
            0.02 + 0.56 * env.light.value,
            0.051 + 0.77 * env.light.value,
          )
          renderer.setRenderTarget(mirror)
          renderer.render(space.scene, reflected)
        }
      }
      const s = env.sunDir.value
      sun.set(nx * s.x + nz * s.z, s.y, -nz * s.x + nx * s.z)
    } finally {
      for (const m of pools) m.visible = true
      floor.visible = true
      space.scene.background = horizon.texture
      renderer.setRenderTarget(prev)
      renderer.shadowMap.needsUpdate = shadow
      skies.forEach((o, i) => o.position.copy(centers[i]))
    }
  }
  return {
    draw,
    dispose() {
      for (const m of pools) {
        space.scene.remove(m)
        m.material.dispose()
        m.geometry.dispose()
      }
      space.scene.background = null
      mirror.dispose()
      horizon.dispose()
    },
  }
}
