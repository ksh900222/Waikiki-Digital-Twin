import * as T from './three.module.min.js'

// A fast clock can request new shadows every frame. The two reflected views
// can reuse the previous map but must leave the refresh for the main camera.
export function renderMirror(renderer, target, scene, mirror) {
  const pending = renderer.shadowMap.needsUpdate
  const previous = renderer.getRenderTarget()
  try {
    renderer.shadowMap.needsUpdate = false
    renderer.setRenderTarget(target)
    renderer.render(scene, mirror)
  } finally {
    renderer.setRenderTarget(previous)
    renderer.shadowMap.needsUpdate = pending
  }
}

// Mirror just the waterfront and sky. Project from the last captured view
// so that the surface can animate between captures without dragging the city.
export function reflectionPass(scene, sea, river, profile) {
  const uniforms = sea.material.uniforms
  if (!profile.reflection) return () => {}
  const width = profile.reflection
  const target = new T.WebGLRenderTarget(width, Math.round(width * 0.68))
  const mirror = new T.PerspectiveCamera(),
    direction = new T.Vector3(),
    last = new T.Vector3(),
    lastDir = new T.Vector3()
  let stamp = -Infinity,
    lastLight = -1,
    lastWarm = -1,
    lastAspect,
    lastFov
  uniforms.mirrorMap.value = target.texture
  return (renderer, camera, seconds) => {
    camera.getWorldDirection(direction)
    const level = camera.position.y
    const visible = level < 115 && direction.y < 0.56 && camera.position.z > -190
    uniforms.reflectStrength.value = visible ? 1 - T.MathUtils.smoothstep(level, 70, 115) : 0
    if (!visible) return
    const moved = last.distanceTo(camera.position)
    const turn = lastDir.dot(direction)
    const light = uniforms.light.value,
      warm = uniforms.dusk.value
    const changed =
      lastAspect !== camera.aspect ||
      lastFov !== camera.fov ||
      Math.abs(light - lastLight) + Math.abs(warm - lastWarm) > 0.07
    if (profile.name === 'phone' && !changed && moved < 5 && turn > 0.94 && seconds - stamp < 0.14) return
    if (!changed && moved < 5 && turn > 0.97) {
      if (seconds - stamp < (profile.name === 'ipad' ? 0.15 : 0.075)) return
      if (moved < 0.24 && turn > 0.99987 && seconds - stamp < 1.2) return
    }
    stamp = seconds
    last.copy(camera.position)
    lastDir.copy(direction)
    lastLight = light
    lastWarm = warm
    lastAspect = camera.aspect
    lastFov = camera.fov
    mirror.position.copy(camera.position)
    mirror.position.y *= -1
    mirror.up.set(0, -1, 0)
    mirror.lookAt(
      direction.x + mirror.position.x,
      mirror.position.y - direction.y,
      direction.z + mirror.position.z,
    )
    mirror.fov = camera.fov * 1.08
    mirror.aspect = camera.aspect
    mirror.near = 0.1
    mirror.far = camera.far
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld()
    uniforms.mirrorMatrix.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    const hidden = []
    for (const object of scene.children) {
      if (
        object.visible &&
        (object === sea ||
          object === river ||
          object.userData.skipMirror ||
          (object.isInstancedMesh && object.name !== 'Coconut palms'))
      ) {
        object.visible = false
        hidden.push(object)
      }
      if (object.userData.sky) object.position.copy(mirror.position)
    }
    try {
      renderMirror(renderer, target, scene, mirror)
    } finally {
      for (const o of hidden) o.visible = true
      for (const o of scene.children) if (o.userData.sky) o.position.copy(camera.position)
    }
  }
}
