import * as T from './three.module.min.js'
import { along, across } from './map.js'
import { env } from './environment.js'

// Half a stride at 1.22 m/s. The planted shoe moves back at walking
// speed, while the returning shoe lifts and eases through the endpoints.
export const pace = 1.22
export const sandGait = `
vec2 stepPose(float phase){
 float t=fract(phase);
 float f=max(0.,2.*t-1.);
 float z=t<.5 ? .5-2.*t : -.5+smoothstep(0.,1.,f);
 return vec2(.118*sin(3.141593*f),z*${pace}/1.8);
}`

// Match shore.js's piecewise planar strips, including at a profile seam.
export function sandPlane(map, step, u) {
  const lo = step * Math.floor(u / step)
  const base = map.beach(lo),
    slope = (map.beach(lo + step) - base) / step
  return { height: base + slope * (u - lo), dx: 0.122 * (0.8 * slope + 0.6), dz: 0.122 * (0.6 * slope - 0.8) }
}

export function sandContacts(scene, map, step, capacity) {
  const geometry = new T.BufferGeometry()
  // A pair of vertices at each crossed shoreline sample and both ends.
  const rows = 2 + Math.ceil(7 / step)
  const attribute = (key, n) => {
    const attr = new T.BufferAttribute(new Float32Array(capacity * rows * 2 * n), n).setUsage(
      T.DynamicDrawUsage,
    )
    geometry.setAttribute(key, attr)
    return attr
  }
  const position = attribute('position', 3),
    local = attribute('offset', 2),
    pose = attribute('pose', 1),
    shade = attribute('shade', 3)
  const indices = []
  for (let i = 0; i < capacity; i++)
    for (let j = 0; j < rows - 1; j++) {
      const k = (i * rows + j) * 2
      indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3)
    }
  geometry.setIndex(indices)
  const mesh = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader: `
 ${sandGait}
 attribute vec2 offset;attribute float pose;attribute vec3 shade;
 varying vec2 p;varying vec4 feet;varying vec3 shadow;
 void main(){
 p=offset;feet=pose<0.?vec4(0.):vec4(stepPose(pose+.5),stepPose(pose));shadow=shade;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
      fragmentShader: `
 varying vec2 p;varying vec4 feet;varying vec3 shadow;
 float segment(vec2 a,vec2 b){
 vec2 span=b-a;
 return length(p-a-span*clamp(dot(p-a,span)/max(dot(span,span),.00001),0.,1.));
 }
 void main(){
 vec2 axis=shadow.xy;
 vec2 hip=axis*.52;
 float silhouette=min(segment(hip,axis*.78)-.19,length(p-axis*.928)-.116);
 float contact=0.;
 for(int i=0;i<2;i++){
 float side=i==0?-1.:1.;
 vec2 foot=i==0?feet.xy:feet.zw;
 vec2 ankle=vec2(.126*side,foot.y);
 vec2 knee=axis*.26+vec2(.113*side,.48*foot.y+foot.x);
 vec2 toe=ankle+axis*(foot.x/1.7);
 float sole=segment(ankle-vec2(0.,.072),ankle+vec2(0.,.10));
 contact=max(contact,(1.-smoothstep(.022,.204,sole))*(1.-smoothstep(.0,.124,foot.x)));
 silhouette=min(silhouette,segment(toe,knee)-.069);
 silhouette=min(silhouette,segment(knee,hip+vec2(side*.085,0.))-.091);
 silhouette=min(silhouette,segment(axis*.77+vec2(.198*side,0.),axis*.46+vec2(.249*side,-.61*foot.y))-.052);
 }
 float blur=.042+.104*smoothstep(0.,1.5,length(p));
 float direct=(1.-smoothstep(-blur,blur,silhouette))*.40;
 gl_FragColor=vec4(.062,.097,.15,shadow.z*(direct+.46*contact*(1.-direct)));
 }`,
    }),
  )
  mesh.name = 'Beach foot shadows'
  mesh.frustumCulled = false
  mesh.userData.skipMirror = true
  scene.add(mesh)
  let count = 0
  function place(body, moving, distance) {
    const { x, z } = body.position,
      u = along(x, z),
      v = across(x, z)
    const { height, dx, dz } = sandPlane(map, step, u)
    body.position.y = 0.122 * (height - v) - 0.009
    // Shear in world Y only. Both soles follow the slope without leaning
    // the body away from vertical.
    body.matrixAutoUpdate = false
    body.updateMatrix()
    const m = body.matrix.elements
    m[1] = dx * m[0] + dz * m[2]
    m[9] = dx * m[8] + dz * m[10]
    const sun = env.sunDir.value
    const opacity =
      body.material.opacity *
      (1 - T.MathUtils.smoothstep(distance, 29, 46)) *
      T.MathUtils.smoothstep(sun.y, 0, 0.19)
    if (opacity < 0.001) return
    const h = body.geometry.boundingBox.max.y * body.scale.y
    const length = h / Math.max(0.68, sun.y - dx * sun.x - dz * sun.z)
    const a = -sun.x * length,
      b = -sun.z * length
    const c = Math.cos(body.rotation.y),
      s = Math.sin(body.rotation.y)
    const du = along(a, b),
      dv = across(a, b)
    const end = u + Math.max(0, du) + 0.83
    const low = Math.min(0, dv) - 0.83,
      high = Math.max(0, dv) + 0.83
    let rowIndex = 0
    const phase = env.clock.value * 0.9 + body.scale.y * 18
    for (let t = u + Math.min(0, du) - 0.83; ; t = Math.min(end, step * (Math.floor(t / step) + 1))) {
      const y = sandPlane(map, step, t).height
      for (const w of [low, high]) {
        const k = count * rows * 2 + rowIndex
        const X = 0.8 * (t - u) - 0.6 * w,
          Z = 0.6 * (t - u) + 0.8 * w
        position.setXYZ(k, x + X, 0.122 * (y - v - w) + 0.002, z + Z)
        local.setXY(k, c * X - s * Z, s * X + c * Z)
        pose.setX(k, moving ? phase : -1)
        shade.setXYZ(k, c * a - s * b, s * a + c * b, opacity)
        rowIndex++
      }
      if (t === end) break
    }
    // Collapse any unused triangles to the final point.
    while (rowIndex < rows * 2) {
      const k = count * rows * 2 + rowIndex++
      position.copyAt(k, position, k - 1)
    }
    count++
  }
  function flush() {
    mesh.visible = count > 0
    geometry.setDrawRange(0, count * (rows - 1) * 6)
    if (count)
      for (const attr of Object.values(geometry.attributes)) {
        attr.clearUpdateRanges()
        attr.addUpdateRange(0, count * rows * 2 * attr.itemSize)
        attr.needsUpdate = true
      }
    count = 0
  }
  return { place, flush }
}
