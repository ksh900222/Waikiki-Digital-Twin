// Only serve the generated scene, its dependencies and the Pages public tree.
import { createServer } from 'node:http'
import { createReadStream, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extname, resolve, relative } from 'node:path'
const dir = fileURLToPath(new URL('.', import.meta.url))
const project = resolve(dir, '../..'),
  art = resolve(project, 'SourceArt/Generated'),
  pub = resolve(project, '../public')
const manifest = JSON.parse(readFileSync(resolve(art, 'walk.json')))
const files = new Map()
function add(key, path) {
  if (!key.includes('..')) files.set('/' + key, { path })
}
add('', resolve(dir, 'index.html'))
add('walk.js', resolve(dir, 'walk.js'))
for (const key of ['three.module.min.js', 'three.core.min.js', 'three.LICENSE.txt'])
  add(key, resolve(pub, key))
for (const key of ['route.csv', 'collision.bin']) add(key, resolve(project, 'Content/Route', key))
add('walk.json', resolve(art, 'walk.json'))
for (const { name } of manifest.assets) add(name + '.wkm', resolve(art, 'Blocks', name + '.wkm'))
for (const [key, name] of Object.entries(manifest.textures))
  add('texture/' + key, name ? resolve(pub, 'assets', name) : resolve(art, key + '.png'))
// Mount the same static public tree as Pages. Never follow links or serve previews.
add('tour/', resolve(pub, 'index.html'))
for (const f of readdirSync(pub, { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue
  const path = resolve(f.parentPath, f.name)
  const key = relative(pub, path)
  if (!key.split('/').some((part) => part.startsWith('.'))) add('tour/' + key, path)
}
const types = {
  '.css': 'text/css',
  '.json': 'application/json',
  '.js': 'text/javascript',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.csv': 'text/csv',
  '.txt': 'text/plain',
}
const port = Number(process.env.PORT || 8797)
createServer((req, res) => {
  const ip = req.socket.remoteAddress
  if (!/^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip)) return res.writeHead(403).end()
  const item = files.get(req.url.split('?')[0])
  if (!item || !['GET', 'HEAD'].includes(req.method)) return res.writeHead(404).end()
  const ext = extname(item.path)
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Content-Length': statSync(item.path).size,
    'Cross-Origin-Resource-Policy': 'same-origin',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': ['.wkm', '.png', '.jpg'].includes(ext) ? 'private, max-age=3600' : 'no-store',
  })
  if (req.method === 'HEAD') return res.end()
  const file = createReadStream(item.path)
  file.on('error', () => res.destroy()).pipe(res)
  res.on('close', () => file.destroy())
}).listen(port, '0.0.0.0', () => console.log('Listening on 0.0.0.0 port', port))
