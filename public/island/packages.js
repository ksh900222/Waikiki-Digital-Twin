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

// Original two-tone gift wrap. The clear canvas lets the instance colour
// show through the unprinted areas, including on the sides of each carton.
let wrap
export function giftWrap() {
  if (wrap) return wrap
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const c = canvas.getContext('2d')
  c.translate(128, 128)
  c.fillStyle = '#fff1bc'
  c.strokeStyle = '#fff1bc'
  c.lineWidth = 3
  c.strokeRect(-119, -119, 238, 238)
  for (const sign of [-1, 1]) {
    c.fillRect(-128, sign * 94 - 5, 256, 10)
    for (let i = -3; i <= 3; i++) {
      c.beginPath()
      c.ellipse(sign * 96, i * 24, 5, 13, sign * (i % 2 ? 0.69 : -0.69), 0, Math.PI * 2)
      c.fill()
    }
  }
  c.fillStyle = '#274538'
  c.beginPath()
  c.ellipse(0, 0, 80, 82, 0, 0, Math.PI * 2)
  c.fill()
  c.stroke()
  c.fillStyle = '#ffe3a1'
  c.beginPath()
  c.ellipse(0, -21, 22, 26, 0, 0, Math.PI * 2)
  c.fill()
  for (let i = -2; i <= 2; i++) {
    c.beginPath()
    c.ellipse(i * 6, -52, 4, 15, i * 0.37, 0, Math.PI * 2)
    c.fill()
  }
  c.textAlign = 'center'
  c.font = 'italic bold 27px Georgia'
  c.fillText('Honolulu', 0, 34)
  c.font = 'bold 12px Arial'
  c.fillText('C O O K I E', 0, 55)
  wrap = new T.CanvasTexture(canvas)
  wrap.colorSpace = T.SRGBColorSpace
  return wrap
}
