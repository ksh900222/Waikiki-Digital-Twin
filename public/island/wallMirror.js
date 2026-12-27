import { payPane, ramp, lobby, desk } from './lauulaDrive.js'
import { boothPane, passageViews } from './seaside325.js'
import { bario, noodle, stixPane } from './stix.js'
import { mosa, icePane } from './lauulaIce.js'
import { leo, desi, plazaPane } from './seasideFood.js'
import { royalPanes } from './royal353.js'
import { landingGlass } from './landingGlass.js'
import * as T from '../three.module.min.js'

// The eye reflected behind the left wall looks along +X. In that view
// increasing room Z points right, opposite the UV direction of the mirror.
export function mirrorLens(lens, center, size, eye, projection, height = size) {
  const distance = eye.x - center.x
  if (distance <= 0.02) return false
  projection(lens, eye.z - center.z, eye.y - center.y + height / 2, distance, size, height, 16)
  lens.position.set(center.x - distance, eye.y, eye.z)
  lens.rotation.y = -Math.PI / 2
  lens.updateMatrixWorld()
  return true
}
export function wallMirror(room, space, phone, projection) {
  if (room.name === ramp) return landingGlass(payPane, space, phone, projection)
  if (room.name === lobby || room.name === desk) return
  if (Object.hasOwn(passageViews, room.name)) return landingGlass(boothPane, space, phone, projection)
  if (room.name === bario || room.name === noodle) return landingGlass(stixPane, space, phone, projection)
  if (room.name === mosa) return landingGlass(icePane, space, phone, projection)
  if (room.name === leo || room.name === desi) return landingGlass(plazaPane, space, phone, projection)
  if (Object.hasOwn(royalPanes, room.name)) return landingGlass(royalPanes[room.name], space, phone, projection)
  if (room.spec?.stairs?.openAir) return
  if (room.spec?.stairs) {
    const entry = room.spec.stairs
    return landingGlass(entry.glassWidth ? { ...entry, width: entry.glassWidth } : entry, space, phone, projection)
  }
  const pair = room.name === 'MONCLER'
  const alo = room.name === 'alo'
  if (!alo && !pair && room.name !== 'Kawaii Kawaii') return
  const diameter = alo ? 2.68 : pair ? 6.55 : 0.616,
    height = alo ? 2.71 : pair ? 2.51 : diameter,
    resolution = phone ? 160 : 320
  const rt = new T.WebGLRenderTarget(pair ? resolution * 3 : resolution, resolution, {
    colorSpace: T.SRGBColorSpace,
  })
  rt.texture.repeat.x = -1
  rt.texture.offset.x = 1
  // Both mirrors are on one plane. Remove the middle strip, keeping
  // continuous UVs so that a single reflected camera serves both panels.
  const geometry = alo ? new T.PlaneGeometry(diameter, height) : pair ? new T.PlaneGeometry(diameter, height, 3, 1) : new T.CircleGeometry(diameter * 0.5, 40)
  if (pair) {
    const { position, uv } = geometry.attributes
    for (let i = 0; i < 8; i++) {
      const x = [-3.275, -1.725, 1.725, 3.275][i % 4]
      position.setX(i, x)
      uv.setX(i, 0.5 + x / diameter)
    }
    geometry.setIndex([0, 4, 1, 4, 5, 1, 2, 6, 3, 6, 7, 3])
  }
  const mirror = new T.Mesh(geometry, new T.MeshBasicMaterial({ map: rt.texture, color: 0xe3ecf1 }))
  if (alo) mirror.position.set(-2.153, 1.419, -5.971)
  else if (pair) mirror.position.set(-room.spec.width / 2 + 0.595, 1.425, -4.35)
  else mirror.position.set(-room.spec.width * 0.5 + 0.618, 1.747, -2.387)
  mirror.rotation.y = Math.PI / 2
  space.scene.add(mirror)
  const lens = new T.PerspectiveCamera(),
    frustum = new T.Frustum(),
    vp = new T.Matrix4()
  const last = new T.Vector3()
  let refresh = -Infinity
  function draw(renderer, camera, enabled, street) {
    mirror.visible = false
    if (!enabled) return
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    if (
      !frustum.intersectsObject(mirror) ||
      !mirrorLens(lens, mirror.position, diameter, camera.position, projection, height)
    )
      return
    const now = performance.now()
    if (now >= refresh || last.distanceToSquared(camera.position) > 0.0001) {
      const previous = renderer.getRenderTarget()
      const shadow = renderer.shadowMap.needsUpdate
      try {
        if (pair || alo) street?.(lens)
        renderer.setRenderTarget(rt)
        renderer.render(space.scene, lens)
        refresh = now + (phone ? 166 : 83)
        last.copy(camera.position)
      } finally {
        renderer.setRenderTarget(previous)
        renderer.shadowMap.needsUpdate = shadow
      }
    }
    mirror.visible = true
  }
  function dispose() {
    space.scene.remove(mirror)
    mirror.geometry.dispose()
    mirror.material.dispose()
    rt.dispose()
  }
  return { draw, dispose }
}
