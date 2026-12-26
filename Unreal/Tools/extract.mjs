// Run the source scene locally. Capture every instance BEFORE view culling,
// including the back faces of the street that a single screenshot cannot see.
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const target = resolve(root, 'Unreal/SourceArt/Generated')
mkdirSync(target, { recursive: true })
const server = createServer((req, res) => {
  const file = resolve(root, 'public', '.' + (req.url === '/' ? '/index.html' : req.url))
  if (!file.startsWith(root + '/public/')) return res.writeHead(403).end()
  try {
    let buf = readFileSync(file)
    const type = file.endsWith('.js')
      ? 'text/javascript'
      : file.endsWith('.html')
        ? 'text/html'
        : file.endsWith('.jpg')
          ? 'image/jpeg'
          : file.endsWith('.css')
            ? 'text/css'
            : 'application/octet-stream'
    if (file.endsWith('/visibility.js'))
      buf = buf.toString().replace('const bed =', 'object.userData.all = items; const bed =')
    if (file.endsWith('/main.js'))
      buf = buf
        .toString()
        .replace('reseed(2891)', 'const skip=new Set(scene.children); reseed(2891)')
        .replace('reseed(619)', 'const street=new Set(scene.children); reseed(619)')
        .replace('frame(last)', 'window.sourceScene={scene,map,assets,skip,street};')
    res.writeHead(200, { 'Content-Type': type }).end(buf)
  } catch {
    res.writeHead(404).end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const page = await browser.newPage()
  page.on('pageerror', console.error)
  await page.exposeFunction('savePart', (name, b64) => {
    if (!/^[\w.-]+$/.test(name)) throw Error(name)
    writeFileSync(resolve(target, name), Buffer.from(b64, 'base64'))
  })
  await page.goto('http://127.0.0.1:' + server.address().port + '/')
  await page.waitForFunction(() => !!window.sourceScene)
  const manifest = await page.evaluate(async () => {
    const { scene, map, assets, skip, street } = window.sourceScene
    const { local, marketWalk, avenue, angle } = await import('./avenue.js')
    const T = await import('./three.module.min.js')
    const textures = new Map()
    for (const [key, t] of Object.entries(assets)) if (t?.isTexture) textures.set(t, key)
    const meshes = [],
      painted = []
    async function texture(t) {
      if (!t) return ''
      if (!textures.has(t)) {
        const src = t.image
        if (!src?.toDataURL) return ''
        const name = 'atlas' + painted.length
        await savePart(name + '.png', src.toDataURL().split(',')[1])
        textures.set(t, name)
        painted.push(name)
      }
      return textures.get(t)
    }
    const to64 = (a) => {
      const b = new Uint8Array(a.buffer)
      let s = ''
      for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768))
      return btoa(s)
    }
    async function add(g, m, name, instances) {
      if (!instances.length || !g.attributes.position) return
      const { position: p, normal: n, uv, color: c } = g.attributes
      if (!n) return
      const tex = await texture(m.map),
        alpha = await texture(m.alphaMap)
      const id = meshes.length
      const data = new Float32Array(p.count * 11)
      for (let i = 0; i < p.count; i++) {
        data.set(
          [
            p.getX(i),
            p.getY(i),
            p.getZ(i),
            n.getX(i),
            n.getY(i),
            n.getZ(i),
            (uv?.getX(i) || 0) * (m.map?.repeat.x || 1),
            (uv?.getY(i) || 0) * (m.map?.repeat.y || 1),
            c ? c.getX(i) : 1,
            c ? c.getY(i) : 1,
            c ? c.getZ(i) : 1,
          ],
          11 * i,
        )
      }
      const indices = g.index
        ? new Uint32Array(g.index.array)
        : Uint32Array.from({ length: p.count }, (_, i) => i)
      await savePart('v' + id, to64(data))
      await savePart('i' + id, to64(indices))
      const transforms = new Float32Array(19 * instances.length)
      instances.forEach(([matrix, tint], i) => {
        transforms.set(matrix.elements, i * 19)
        transforms.set(tint.toArray(), i * 19 + 16)
      })
      await savePart('m' + id, to64(transforms))
      meshes.push({
        id,
        name,
        tex,
        alpha,
        flip: m.map?.flipY,
        tri: indices.length / 3,
        count: instances.length,
        emit: m.emissiveIntensity && m.emissive?.getHex() ? m.emissiveIntensity : 0,
        basic: !!m.isMeshBasicMaterial,
        metal: m.metalness || 0,
        rough: m.roughness ?? 0.72,
      })
    }
    const inZone = (x, z, pad = 0) => {
      const [u, v] = local(x, z)
      return u > -89 - pad && u < 74 + pad && Math.abs(v) < 41 + pad
    }
    for (const o of scene.children) {
      if (
        skip.has(o) ||
        (!street.has(o) && !o.isInstancedMesh && o.name !== 'Shopper') ||
        !o.isMesh ||
        o.userData.sky ||
        o.material?.isShaderMaterial ||
        o.name === 'Walker' ||
        o.name === 'Street traffic' ||
        o.name === 'City bus'
      )
        continue
      const m = o.material,
        g = o.geometry
      if (!m?.color || g.userData.palmLOD === 'far') continue
      if (o.isInstancedMesh) {
        const group = o.userData.all.filter(([matrix]) => {
          const e = matrix.elements
          return inZone(e[12], e[14], Math.min(20, matrix.getMaxScaleOnAxis() * 0.5))
        })
        await add(g, m, o.name, group)
      } else {
        o.updateMatrix()
        if (!inZone(o.position.x, o.position.z) && o.position.length() > 1) continue
        await add(g, m, o.name, [[o.matrix, m.color]])
      }
    }
    for (const [i, g] of assets.fleet.entries())
      await add(g, g.material, 'Drive' + i, [[new T.Matrix4(), new T.Color()]])
    const tour = Array.from({ length: 1001 }, (_, k) => {
      const { point, yaw, pitch } = marketWalk(-60 + k * 0.1)
      return [...local(...point), yaw + angle - Math.PI / 2, pitch]
    })
    // A 10 cm obstacle grid gives the native pawn the same storefront limits.
    const mask = new Uint8Array(1101 * 571)
    for (let j = 0; j < 571; j++)
      for (let i = 0; i < 1101; i++) mask[j * 1101 + i] = +map.blocked(...avenue(i / 10 - 65, j / 10 - 32))
    await savePart('collision.bin', to64(mask))
    return {
      meshes,
      painted,
      tour,
      textures: Object.fromEntries(
        [...textures].map(([t, name]) => [name, t.image?.src?.split('/').pop() || '']),
      ),
    }
  })
  writeFileSync(resolve(target, 'scene.json'), JSON.stringify(manifest))
  for (const g of manifest.meshes)
    console.log(g.id, g.name, g.tex, g.tri, g.count, g.metal, g.basic ? 'lit' : '')
} finally {
  await browser.close()
  server.close()
}
