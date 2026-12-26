import * as T from '../three.module.min.js'

const response = await fetch('island/distant.bin')
if (!response.ok) throw Error('Missing distance meshes')
const data = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
const indices = []
for (let offset = 0; offset < data.byteLength;) {
  const length = new DataView(data).getUint32(offset, true)
  indices.push(new T.BufferAttribute(new Uint16Array(data, offset + 4, length), 1))
  offset += 4 + length * 2
}
const reduced = new WeakMap()
const smooth = T.MathUtils.smoothstep
// Derive a distance mesh by sharing the entire vertex stream, including
// each pedestrian's joint weights. Never reassign a different vehicle/body.
export function persistent(object, index, threshold) {
  const original = object.geometry,
    paint = object.material
  let proxy = original
  if (index !== null) {
    proxy = reduced.get(original)
    if (!proxy) {
      proxy = new T.BufferGeometry()
      for (const [name, attribute] of Object.entries(original.attributes)) proxy.setAttribute(name, attribute)
      proxy.setIndex(indices[index])
      proxy.name = original.name
      proxy.boundingBox = original.boundingBox
      reduced.set(original, proxy)
    }
  }
  const footprint = object.children[0]
  const shadow = footprint?.material
  let fade, contact
  return (distance, near, range, strength = 1) => {
    const opacity =
      strength * smooth(distance, near * 0.34, near) * (1 - smooth(distance, range * 0.77, range))
    object.visible = opacity > 0.002
    if (!object.visible) return
    // Hysteresis also keeps small camera movements from toggling the indices.
    if (distance > threshold + 3) object.geometry = proxy
    else if (distance < threshold) object.geometry = original
    if (opacity >= 0.999) {
      object.material = paint
      if (footprint) footprint.material = shadow
      return
    }
    if (!fade) {
      fade = paint.clone()
      fade.onBeforeCompile = paint.onBeforeCompile
      fade.customProgramCacheKey = paint.customProgramCacheKey
      fade.transparent = true
      if (footprint) contact = shadow.clone()
    }
    object.material = fade
    fade.opacity = opacity
    if (footprint) {
      footprint.material = contact
      contact.opacity = opacity
    }
  }
}
