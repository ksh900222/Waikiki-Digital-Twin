import * as T from '../three.module.min.js'

// Creased top seam and a fuller base. One instanced batch for the snack
// aisle, with six original labels in one shared, lazily generated texture.
export const pouch = new T.BoxGeometry(1, 1, 1, 2, 3, 1)
const p = pouch.attributes.position
for (let i = 0; i < p.count; i++) {
  const x = p.getX(i),
    y = p.getY(i),
    z = p.getZ(i)
  const depth = y > 0.49 ? 0.055 : y < -0.49 ? 0.8 : 1
  p.setXYZ(i, x * (y > 0.49 ? 0.98 : 0.9), y, z * depth * (1 - Math.abs(x) * 0.49))
}
pouch.computeVertexNormals()
let labels
export function packetLabels() {
  if (labels) return labels
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 224
  const ctx = canvas.getContext('2d')
  ctx.textAlign = 'center'
  for (const [i, title] of ['TARO', 'KONA', 'LIME', 'MANGO', 'SEA SALT', 'MAC NUT'].entries()) {
    const tone = ['#f5be2d', '#bb3326', '#669d39', '#ec772c', '#246f88', '#703627'][i]
    ctx.save()
    ctx.translate(128 * i + 64, 0)
    ctx.fillStyle = tone
    ctx.fillRect(-64, 0, 128, 224)
    ctx.fillStyle = '#ffecbd'
    ctx.beginPath()
    ctx.ellipse(0, 81, 61, 43, -0.13, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#502820'
    ctx.font = 'bold 12px system-ui'
    ctx.fillText('HAWAII', 0, 64)
    ctx.font = 'bold italic 24px Georgia'
    ctx.fillText(title, 0, 91, 106)
    ctx.fillStyle = '#e0aa46'
    for (let j = 0; j < 6; j++) {
      ctx.beginPath()
      ctx.ellipse(33 * Math.cos(j * 2.4), 144 + 16 * Math.sin(j * 2.4), 20, 10, j * 0.55, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#f9db90'
      ctx.stroke()
    }
    ctx.fillStyle = '#fff7ee'
    ctx.font = 'bold 11px system-ui'
    ctx.fillText('ISLAND  SNACKS', 0, 192)
    for (const y of [10, 207]) for (let j = 0; j < 3; j++) ctx.fillRect(-61, y + j * 3, 122, 0.66)
    ctx.restore()
  }
  labels = new T.CanvasTexture(canvas)
  labels.colorSpace = T.SRGBColorSpace
  return labels
}
