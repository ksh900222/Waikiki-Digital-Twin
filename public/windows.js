import * as T from './three.module.min.js'

// Reproject a shared planar capture onto the closest run of storefronts.
// Swap the near plane for the glass itself to exclude interior walls without
// compiling a second set of clipping shaders for every material.
function clipAtWindow(mirror, plane) {
  const viewPlane = plane.clone().applyMatrix4(mirror.matrixWorldInverse)
  const n = viewPlane.normal
  const clip = new T.Vector4(n.x, n.y, n.z, viewPlane.constant)
  const farCorner = new T.Vector4(Math.sign(n.x), Math.sign(n.y), 1, 1).applyMatrix4(
    mirror.projectionMatrixInverse,
  )
  clip.multiplyScalar(2 / clip.dot(farCorner))
  const p = mirror.projectionMatrix.elements
  p[2] = clip.x
  p[6] = clip.y
  p[10] = clip.z + 1
  p[14] = clip.w
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
}

export function windows(scene, profile) {
  const panes = []
  const mobile = profile.name !== 'desktop'
  const active = !mobile || !!profile.showrooms
  const target = active ? new T.WebGLRenderTarget(mobile ? 320 : 1024, mobile ? 256 : 704) : null
  const mirror = new T.PerspectiveCamera()
  mirror.userData.shopReflection = true
  const projection = new T.Matrix4(),
    plane = new T.Vector4(0, 0, 0, 100)
  const forward = new T.Vector3(),
    offset = new T.Vector3(),
    previous = new T.Vector3()
  const lastEye = new T.Vector3()
  let stamp = -Infinity
  function add(center, angle, width) {
    if (active)
      panes.push({
        point: new T.Vector3(...center),
        n: new T.Vector3(Math.sin(angle), 0, Math.cos(angle)),
        width,
      })
  }
  function shader(s) {
    if (!active) return
    s.uniforms.windowMap = { value: target.texture }
    s.uniforms.windowProjection = { value: projection }
    s.uniforms.windowPlane = { value: plane }
    s.vertexShader =
      'varying vec3 panePoint;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n panePoint=position;')
    s.fragmentShader =
      `varying vec3 panePoint;
    uniform sampler2D windowMap;
    uniform mat4 windowProjection;
    uniform vec4 windowPlane;
    ` +
      s.fragmentShader.replace(
        '// STREET REFLECTION',
        `
      float distanceToPlane=abs(dot(windowPlane,vec4(panePoint,1.)));
      if(distanceToPlane<1.3){
        vec4 q=windowProjection*vec4(panePoint,1.);
        vec2 tc=q.xy/max(.001,q.w);
        float edge=max(abs(tc.x),abs(tc.y));
        float weight=(1.-smoothstep(.85,1.,edge))*(1.-smoothstep(.16,1.3,distanceToPlane));
        reflection=mix(reflection,texture2D(windowMap,tc*.5+.5).rgb,weight);
      }
    `,
      )
  }
  function update(renderer, camera, time) {
    if (!active) return
    const eye = camera.position
    if (eye.y > 10 || profile.showrooms?.controls.visit || profile.showrooms?.controls.glass.value === 0) {
      plane.set(0, 0, 0, 100)
      stamp = -Infinity
      return
    }
    camera.getWorldDirection(forward)
    if (time - stamp < (mobile ? 0.11 : 0.044) && previous.dot(forward) > 0.98) return
    if (renderer.shadowMap.needsUpdate) return
    if (
      mobile &&
      time - stamp < 0.35 &&
      previous.dot(forward) > 0.99999 &&
      lastEye.distanceToSquared(eye) < 0.0001
    )
      return
    lastEye.copy(eye)
    previous.copy(forward)
    stamp = time
    let best = null,
      score = 42
    for (const p of panes) {
      offset.subVectors(eye, p.point)
      const d = offset.dot(p.n),
        span = offset.length()
      if (d < 0.09 || span > (mobile ? 10 : 42) || forward.dot(p.n) > 0.32) continue
      const along = -forward.dot(offset)
      if ((mobile && (along < span * 0.45 || d < 0.35)) || along < -0.35 * p.width) continue
      const cost = span - 0.63 * along + 0.38 * d
      if (cost < score) {
        best = p
        score = cost
      }
    }
    if (!best) {
      plane.set(0, 0, 0, 100)
      return
    }
    const { point, n } = best
    plane.set(n.x, n.y, n.z, -point.dot(n))
    mirror.position.copy(eye).addScaledVector(n, -2 * (eye.dot(n) + plane.w))
    mirror.lookAt(offset.copy(forward).reflect(n).add(mirror.position))
    mirror.fov = camera.fov * 1.12
    mirror.aspect = camera.aspect
    mirror.near = 0.07
    mirror.far = camera.far
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld()
    clipAtWindow(mirror, new T.Plane(n, plane.w - 0.035))
    projection.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    const saved = renderer.getRenderTarget(),
      hidden = []
    for (const o of scene.children) {
      if (o.userData.sky) o.position.copy(mirror.position)
      if (o.visible && (o.userData.pane || o.geometry?.userData.smallPlants)) {
        hidden.push(o)
        o.visible = false
      }
    }
    try {
      renderer.setRenderTarget(target)
      renderer.render(scene, mirror)
    } finally {
      renderer.setRenderTarget(saved)
      for (const o of hidden) o.visible = true
      for (const o of scene.children) if (o.userData.sky) o.position.copy(eye)
    }
  }
  return { add, shader, update }
}
