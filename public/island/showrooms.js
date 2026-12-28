import { loco } from './royal358.js'
import { ice } from './kuhio2229.js'
import { upperTenant } from './cooper.js'
import { ramp, rampLevel } from './lauulaDrive.js'
import { bario, noodle, stixFloor } from './stix.js'
import { hys, hysLevel } from './hys.js'
import { floorAt } from './laylow.js'
import { flight } from './galleryLevels.js'
import { wallMirror } from './wallMirror.js'
import { terrace } from './terrace.js'
import * as T from '../three.module.min.js'
import { env } from '../environment.js'
import { panes, glazing } from './glazing.js'
import { fit } from './tenants.js'
import { furnish } from './furnish.js'
import { retailControls } from './visits.js'

// An asymmetric camera looks through the four corners of each opening.
// Rooms have independent depth buffers, so old solid OSM shells cannot cut
// through a rack, and adjacent shops cannot bleed into each other's windows.
export function projection(camera, x, y, distance, width, height, depth) {
  camera.position.set(x, y, distance)
  camera.projectionMatrix.makePerspective(
    -width / 2 - x,
    width / 2 - x,
    height - y,
    -y,
    distance,
    distance + depth + 1,
  )
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}

export function showrooms(scene, profile, assets) {
  const phone = profile.name !== 'desktop'
  const rooms = new Set(),
    active = new Map(),
    lens = new T.PerspectiveCamera(),
    insideCamera = new T.PerspectiveCamera(65, 1, 0.045, 60)
  const plane = new T.PlaneGeometry()
  const frustum = new T.Frustum(),
    vp = new T.Matrix4(),
    relative = new T.Vector3(),
    forward = new T.Vector3()
  const controls = retailControls(rooms)
  const streetLens = new T.PerspectiveCamera(),
    openingBounds = new T.Box3()
  const streetTarget = new T.WebGLRenderTarget(phone ? 768 : 1344, phone ? 484 : 816, {
    colorSpace: T.SRGBColorSpace,
  })
  const ray = new T.Vector3()
  const { outside, capture } = glazing(streetTarget, phone, projection)
  // Allocate the second street view only on entering a glazed corner.
  let sideView
  const sideCamera = new T.PerspectiveCamera()
  function lookSide(renderer, camera, room, space, update) {
    if (!sideView) {
      const target = new T.WebGLRenderTarget(phone ? 512 : 896, phone ? 384 : 640, { colorSpace: T.SRGBColorSpace })
      sideView = { ...glazing(target, phone, projection), target }
    }
    const { x, z, direction = 1, angle = direction * Math.PI / 2 } = room.returnOrigin
    const c=Math.cos(angle),s=Math.sin(angle),dx=camera.position.x-x,dz=camera.position.z-z
    sideCamera.projectionMatrix.copy(camera.projectionMatrix)
    sideCamera.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
    sideCamera.position.set(c*dx-s*dz, camera.position.y, s*dx+c*dz)
    sideCamera.quaternion.copy(camera.quaternion)
    sideCamera.rotateOnWorldAxis(T.Object3D.DEFAULT_UP, -angle)
    lookOut(renderer, sideCamera, { room, x: sideCamera.position.x, z: sideCamera.position.z }, space, update, sideView)
  }
  // Reverse the off-axis projection when a visitor looks back through the
  // door. Clip the old building shell behind it and include moving traffic.
  function lookOut(renderer, camera, visit, space, update, secondary) {
    const { room, x, z } = visit
    const { w, h, spec, side, n, point } = room
    const windowMesh = secondary?.outside ?? outside
    if (secondary) {
      windowMesh.position.set(room.returnOrigin.x, h / 2, room.returnOrigin.z)
      windowMesh.rotation.y = (room.returnOrigin.angle ?? (room.returnOrigin.direction ?? 1) * Math.PI / 2) - Math.PI
    } else windowMesh.position.set(spec.entry, h / 2, 0)
    windowMesh.scale.set(w, h, 1)
    space.scene.add(windowMesh)
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    openingBounds.min.set(spec.entry - w * 0.5, 0, 0)
    openingBounds.max.set(spec.entry + w * 0.5, h, 0)
    if (!frustum.intersectsBox(openingBounds)) return
    const y = camera.position.y
    // Fill the target with only the visible part of the doorway. Otherwise
    // at arm's length the screen would sample a tiny patch of the target.
    let left = w,
      right = 0,
      bottom = h,
      top = 0
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        ray.set(i, j, 0.5).unproject(camera).sub(camera.position)
        if (ray.z <= 0) {
          left = bottom = 0
          right = w
          top = h
          continue
        }
        const u = spec.entry - x + (z * ray.x) / ray.z + w / 2,
          v = y - (z * ray.y) / ray.z
        left = Math.min(left, u)
        right = Math.max(right, u)
        bottom = Math.min(bottom, v)
        top = Math.max(top, v)
      }
    left = Math.max(left - 0.01, 0)
    right = Math.min(right + 0.01, w)
    bottom = Math.max(bottom - 0.01, 0)
    top = Math.min(top + 0.01, h)
    if (right <= left || top <= bottom) return
    const dx = right - left,
      dy = top - bottom
    const renderGlass = secondary?.capture ?? capture
    renderGlass(
      renderer,
      room,
      space,
      camera.position,
      left,
      right,
      bottom,
      top,
      controls.glass.value,
      env.sunDir.value,
      env.light.value,
    )
    projection(streetLens, spec.entry - x + (w - left - right) * 0.5, y - bottom, -z, dx, dy, 16500)
    streetLens.position
      .copy(point)
      .addScaledVector(side, x - spec.entry)
      .addScaledVector(n, z)
    streetLens.position.y += y
    streetLens.rotation.y = Math.atan2(-n.x, -n.z)
    streetLens.updateMatrixWorld()
    update(streetLens)
    const prev = renderer.getRenderTarget()
    const sky = scene.children.filter((obj) => obj.userData.sky)
    const centers = sky.map((obj) => obj.position.clone())
    try {
      for (const o of sky) o.position.copy(streetLens.position)
      renderer.setRenderTarget(secondary?.target ?? streetTarget)
      renderer.render(scene, streetLens)
    } finally {
      renderer.setRenderTarget(prev)
      sky.forEach((o, i) => o.position.copy(centers[i]))
    }
  }
  function open(f, x, y, z, w, h, name, tile, glass = 0.024, trim) {
    const point = new T.Vector3(...f.pos(x, y - h / 2, z))
    const side = new T.Vector3(...f.pos(x + 1, y - h / 2, z)).sub(point).normalize()
    const n = new T.Vector3(-side.z, 0, side.x)
    const center = point.clone()
    center.y += h / 2
    const returnOrigin = name?.returnOrigin
    const pick = name?.pick
    const variants = name?.variants
    const change = name?.change
    if (variants) name = variants[0]
    const main = name?.main ? [...rooms].find((r) => r.name === name.main) : null
    if (main) name = main.name
    const spec = main?.spec || fit(name, tile, w, point.x * 27 + point.z * 19)
    const room = {
      main,
      panels: panes(glass, w, h),
      trim,
      name,
      w,
      h,
      point,
      side,
      n,
      spec,
      bounds: new T.Sphere(center, Math.hypot(w, h) * 0.5),
    }
    if (main && returnOrigin) {
      main.returnWindow = room
      room.returnOrigin = returnOrigin
    }
    const entries = [room]
    if (variants) {
      for (const other of variants.slice(1))
        entries.push({ ...room, name: other, spec: fit(other, tile, w), inactive: true })
      entries.forEach((entry, i) => {
        if (pick) entry.atHit = (x) => entries[pick(x)]
        entry.activate = () => {
          if (!entry.inactive) return
          entries.forEach((r) => { r.inactive = r !== entry })
          change(i)
        }
      })
    }
    for (const entry of entries) rooms.add(entry)
    f.box(x, y, z - 0.015, w, h, 0.024, 0x413832)
    for (const [u, v, g, width, height] of room.panels) f.pane(x + u, y + v, z + g, width, height)
    return () => {
      if (main?.returnWindow === room) delete main.returnWindow
      for (const entry of entries) {
        rooms.delete(entry)
        if (active.has(entry)) cleanup(entry, active.get(entry))
      }
    }
  }
  function build(room) {
    const { w, h, n, bounds } = room
    // A secondary projection must not overwrite the walkable room's collisions.
    const space = furnish(room.main ? { ...room.main, returnView: true } : room, assets)
    const surface = new T.Mesh(plane, new T.MeshBasicMaterial())
    // Deep links can render the street before the first exterior pass.
    // Keep the untextured portal out of reflections and street captures.
    surface.visible = false
    surface.position.copy(bounds.center)
    surface.rotation.y = Math.atan2(n.x, n.z)
    surface.scale.set(w, h, 1)
    surface.userData.skipMirror = surface.userData.pane = true
    surface.name = 'Shop portal · ' + room.name
    scene.add(surface)
    const item = {
      space,
      surface,
      target: null,
      last: frame,
      mirror: wallMirror(room, space, phone, projection),
      coast: terrace(scene, room, space, phone, projection),
    }
    active.set(room, item)
    return item
  }
  function cleanup(room, item) {
    scene.remove(item.surface)
    item.surface.material.dispose()
    item.target?.dispose()
    item.coast?.dispose()
    item.mirror?.dispose()
    item.space.dispose()
    active.delete(room)
  }
  let frame = 0
  function draw(renderer, camera, update, present) {
    const visit = controls.visit
    if (visit) {
      const { room, x, yaw, pitch, z } = visit
      const { space, coast, mirror } = active.get(room) || build(room)
      space.lighting()
      insideCamera.fov = camera.aspect < 0.86 ? 83 : 68
      insideCamera.far = room.spec.deck ? 180 : 60
      insideCamera.aspect = camera.aspect
      insideCamera.updateProjectionMatrix()
      let ground = floorAt(room.spec.stairs, z)
      if (room.name === ramp) ground = rampLevel(z)
      else if (room.name === bario || room.name === noodle) ground = stixFloor(x, z)
      else if (room.name === hys) ground = hysLevel(x, z)
      const elevation = (visit.level || 0) * (room.h + flight.slab) + ground
      insideCamera.position.set(x, elevation + Math.min(1.57, room.h * 0.61), z)
      insideCamera.rotation.set(pitch, -yaw, 0, 'YXZ')
      coast?.draw(renderer, insideCamera, update)
      mirror?.draw(renderer, insideCamera, controls.glass.value, (lens) => {
        // The street may only be visible in the mirror. Project it from
        // the reflected eye first, then restore the visitor's own crop.
        lookOut(renderer, lens, { room, x: lens.position.x, z: lens.position.z }, space, update)
      })
      if (space.upstairs) {
        // The side wall blocks views across the staircase. From the front
        // the opening is visible only through the mouth of the flight.
        const edge = room.spec.width / 2 - flight.width
        insideCamera.updateMatrixWorld()
        frustum.setFromProjectionMatrix(
          vp.multiplyMatrices(insideCamera.projectionMatrix, insideCamera.matrixWorldInverse),
        )
        openingBounds.min.set(edge, 0, -flight.start)
        openingBounds.max.set(room.spec.width / 2, room.h, -flight.start)
        space.upstairs.visible =
          room.name === 'H&M' || elevation > 0 || x >= edge || (z >= -flight.start && frustum.intersectsBox(openingBounds))
      }
      if (!room.spec.deck && elevation < room.h) lookOut(renderer, insideCamera, visit, space, update)
      if (room.returnWindow) lookSide(renderer, insideCamera, room.returnWindow, space, update)
      present(space.scene, insideCamera)
      return true
    }
    frame++
    const eye = camera.position
    camera.updateMatrixWorld()
    camera.getWorldDirection(forward)
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    const visible = []
    let nearest = null,
      score = Infinity
    for (const room of rooms) {
      if (room.inactive) continue
      const { bounds, n, side, point, w, h } = room
      if (bounds.center.distanceToSquared(eye) > (phone ? 38 : 58) ** 2 || !frustum.intersectsSphere(bounds))
        continue
      relative.subVectors(eye, point)
      const d = relative.dot(n),
        x = relative.dot(side),
        y = relative.y
      if (d < 0.025 || forward.dot(n) > 0.18) continue
      // Reject walls whose enclosing sphere only grazes the screen.
      if (
        frustum.planes.some(
          (plane) =>
            plane.distanceToPoint(bounds.center) +
              0.5 * (w * Math.abs(plane.normal.dot(side)) + h * Math.abs(plane.normal.y)) <
            -0.04,
        )
      )
        continue
      room.d = d
      room.x = x
      room.y = y
      const range = Math.hypot(d, x, y - h * 0.5)
      const cost = range * (1 + (Math.abs(x) / w) * 0.3)
      room.range = range
      room.priority = cost + (room.name ? 0 : 1.7) - (active.get(room)?.surface.visible ? 2 : 0)
      if (!room.spec.deck) visible.push(room)
      const facing = -forward.dot(n)
      // Only selected upper rooms have public selectable balcony windows.
      const hitY = y + (d * forward.y) / Math.max(facing, 0.24)
      const inLevel = upperTenant(room.name) ? hitY > 0 && hitY < h : y > 0 && y < h + 0.3
      if (room.name && room.spec.type !== 'lobby' && inLevel && d < 8 && facing > 0.24) {
        const hit = Math.abs(x + (d * forward.dot(side)) / facing)
        const s = d + hit * 3 - (upperTenant(room.name) ? 1.5 : 0)
        if (hit < 0.5 * w && s < score) {
          score = s
          nearest = room
        }
      }
    }
    // A shared patio can have multiple walk-in destinations. Pick the one
    // under the viewing ray without swapping the rendered room while panning.
    const entrance = nearest?.atHit
      ? nearest.atHit(nearest.x - nearest.d * forward.dot(nearest.side) / forward.dot(nearest.n))
      : nearest
    controls.near(entrance)
    if (nearest) nearest.priority = -1
    visible.sort((a, b) => a.priority - b.priority)
    const keep = new Set(visible.slice(0, phone ? 7 : 12))
    for (const [r, item] of active) {
      item.surface.visible = keep.has(r)
      if (!item.surface.visible && (r.spec.deck || active.size > (phone ? 10 : 17) || frame - item.last > 90)) cleanup(r, item)
    }
    const previous = renderer.getRenderTarget()
    // Restore pending shadows; rendering an unlit subscene mustn't consume the
    // city's next cascade update.
    const shadow = renderer.shadowMap.needsUpdate
    try {
      for (const r of keep) {
        const item = active.get(r) || build(r)
        const { surface, space } = item
        surface.visible = true
        const { w, h, x, y, d, range, spec } = r
        // Keep a near, wide storefront sharp without allocating a panorama.
        let left = -w * 0.5,
          right = w * 0.5
        if (w > 10 && d < 12) {
          let min = Infinity,
            max = -Infinity
          for (const u of [-1, 1])
            for (const v of [-1, 1]) {
              ray.set(u, v, 0.5).unproject(camera).sub(eye)
              const facing = -ray.dot(r.n)
              if (facing <= 0) {
                min = left
                max = right
                continue
              }
              const across = x + (d * ray.dot(r.side)) / facing
              min = Math.min(min, across)
              max = Math.max(max, across)
            }
          left = Math.max(left, Math.floor(min - 0.1))
          right = Math.min(right, Math.ceil(max + 0.1))
          if (right <= left) {
            surface.visible = false
            continue
          }
        }
        const span = right - left
        const px = Math.min(
          phone ? 768 : 1536,
          Math.max(128, Math.round(((phone ? 570 : 940) * w) / range / 128) * 128),
        )
        const py = Math.min(phone ? 640 : 1024, Math.max(96, Math.round((px * h) / span)))
        const sun = env.sunDir.value
        // Reuse distant views until their projected parallax changes by roughly
        // two pixels. The glass reflection is still updated independently.
        const threshold = range < 8 ? 0.002 : range * (1 + range / spec.depth) * (phone ? 0.004 : 0.0025)
        if (
          item.target &&
          item.left === left &&
          item.right === right &&
          item.cam.distanceToSquared(eye) < threshold ** 2 &&
          item.sun.distanceToSquared(sun) < 0.000004 &&
          Math.abs(env.light.value - item.light) < 0.005 &&
          item.target.width === px
        ) {
          item.last = frame
          continue
        }
        if (!item.target) {
          item.target = new T.WebGLRenderTarget(px, py, { colorSpace: T.SRGBColorSpace })
          surface.material.map = item.target.texture
          surface.material.needsUpdate = true
          item.cam = new T.Vector3()
          item.sun = new T.Vector3()
        } else item.target.setSize(px, py)
        item.last = frame
        item.cam.copy(eye)
        item.sun.copy(sun)
        item.light = env.light.value
        item.left = left
        item.right = right
        item.target.texture.repeat.set(w / span, 1)
        item.target.texture.offset.set((-w * 0.5 - left) / span, 0)
        projection(lens, x - (right + left) / 2, y, d, span, h, spec.type === 'corner' || r.returnOrigin?.angle ? 45 : r.main ? Math.max(spec.width, spec.depth) : spec.depth)
        lens.rotation.y = 0
        if (r.main) {
          // A single L-shaped sales floor has two non-orthogonal apertures.
          // Transform the eye into the primary storefront coordinates.
          relative.subVectors(eye, r.main.point)
          lens.position.set(relative.dot(r.main.side) + (r.main.name === ice ? r.main.spec.entry : 0), relative.y, relative.dot(r.main.n))
          lens.rotation.y = Math.atan2(r.n.dot(r.main.side), r.n.dot(r.main.n))
        } else lens.position.x = x + spec.entry
        if (space.upstairs) space.upstairs.visible = false
        space.lighting()
        item.mirror?.draw(renderer, lens, controls.glass.value)
        item.coast?.draw(renderer, lens, update)
        // Through a corner shop the opposite window shows the adjoining
        // street. Only capture it when the eye is on its indoor side.
        const sideOpening = r.returnWindow?.returnOrigin
        const angled = sideOpening?.angle
        const insideSide = angled
          ? (lens.position.x - sideOpening.x) * Math.sin(angled) +
            (lens.position.z - sideOpening.z) * Math.cos(angled) < -0.04
          : sideOpening && (sideOpening.direction === -1 ? lens.position.x > sideOpening.x + 0.04 : (r.name === ice || r.name === loco) && lens.position.x < sideOpening.x - 0.04)
        if (insideSide) {
          lookSide(renderer, lens, r.returnWindow, space, update)
        } else if ((r.returnOrigin?.angle || r.returnOrigin?.direction === -1 || r.main?.name === ice || r.main?.name === loco) && lens.position.z < -0.04) {
          lookOut(renderer, lens, { room: r.main, x: lens.position.x, z: lens.position.z }, space, update)
        }
        renderer.setRenderTarget(item.target)
        renderer.render(space.scene, lens)
      }
    } finally {
      renderer.setRenderTarget(previous)
      renderer.shadowMap.needsUpdate = shadow
    }
    return false
  }
  return { open, draw, controls }
}
