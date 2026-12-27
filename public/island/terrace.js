import { lunchEdges } from './plateLunch.js'
import { beachGrill, grillEdge } from './kuhioGrill.js'
import { deckOutlook } from './hyattWater.js'
import * as T from '../three.module.min.js'

// Approximate view anchors clear of the opaque Alohilani and Kealohilani
// roofs/podium. Street arrival points are separate from the dining areas.
export const edges = {
  ...lunchEdges,
  [beachGrill]: grillEdge,
  'Momosan Waikiki': [301, 2.24, 295, -0.851, 0.525],
  'Queensbreak Restaurant': [411.3, 10.82, 448.1, -0.684, 0.729],
}

// Window faces local +X. Walking down the restaurant (-Z) carries the
// projected eye along the building rather than panning a background image.
export function coastalView(cam, room, eye, projection) {
  const [x, y, z, nx, nz] = edges[room.name]
  const norm = Math.hypot(nx, nz)
  const { depth, width } = room.spec
  const u = eye.z + depth / 2,
    dist = width / 2 - 0.065 - eye.x
  if (dist <= 0.01) return false
  projection(cam, u, eye.y, dist, depth - 0.21, room.h - 0.24, 16500)
  cam.position.set(x + (-nz * u - nx * dist) / norm, y + eye.y, z + (nx * u - nz * dist) / norm)
  cam.rotation.y = Math.atan2(-nx, -nz)
  cam.updateMatrixWorld()
  return true
}

export function terrace(scene, room, space, phone, projection) {
  if (room.main) return
  if(room.spec.deck) return deckOutlook(scene,space,phone)
  if (!Object.hasOwn(edges, room.name)) return
  const { depth, width } = room.spec
  const target = new T.WebGLRenderTarget(phone ? 640 : 1152, phone ? 256 : 448, {
    colorSpace: T.SRGBColorSpace,
  })
  const screen = new T.Mesh(
    new T.PlaneGeometry(depth - 0.21, room.h - 0.24),
    new T.MeshBasicMaterial({ map: target.texture }),
  )
  screen.rotation.y = -Math.PI / 2
  screen.position.set(width / 2 - 0.065, (room.h - 0.24) / 2, -depth / 2)
  space.scene.add(screen)
  const cam = new T.PerspectiveCamera(),
    frustum = new T.Frustum(),
    vp = new T.Matrix4()
  const bounds = new T.Box3().setFromObject(screen)
  const last = new T.Vector3()
  let time = -Infinity
  function draw(renderer, viewer, update) {
    viewer.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(viewer.projectionMatrix, viewer.matrixWorldInverse))
    screen.visible = frustum.intersectsBox(bounds) && coastalView(cam, room, viewer.position, projection)
    if (!screen.visible) return
    const now = performance.now()
    if (now - time < (phone ? 114 : 63) && last.distanceToSquared(viewer.position) < 0.0001) return
    const previous = renderer.getRenderTarget(),
      shadow = renderer.shadowMap.needsUpdate
    const sky = scene.children.filter((o) => o.userData.sky),
      centers = sky.map((o) => o.position.clone())
    try {
      update(cam)
      sky.forEach((o) => o.position.copy(cam.position))
      renderer.setRenderTarget(target)
      renderer.render(scene, cam)
      time = now
      last.copy(viewer.position)
    } finally {
      renderer.setRenderTarget(previous)
      renderer.shadowMap.needsUpdate = shadow
      sky.forEach((o, i) => o.position.copy(centers[i]))
    }
  }
  function dispose() {
    space.scene.remove(screen)
    screen.geometry.dispose()
    screen.material.dispose()
    target.dispose()
  }
  return { draw, dispose }
}
