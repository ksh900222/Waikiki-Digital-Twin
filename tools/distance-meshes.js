// Keep the same UVs, colours, analytic walk weights and silhouettes at distance.
// Only the index streams are new. Run with node tools/distance-meshes.js.
import { MeshoptSimplifier } from 'meshoptimizer'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { unpack } from '../public/closeups.js'
await MeshoptSimplifier.ready
const chunks = []
for (const name of ['sedan', 'fleet', 'pedestrians']) {
  const bytes = readFileSync('public/assets/' + name + '.bin')
  for (const g of unpack(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))) {
    const { position, normal, uv } = g.attributes
    const attributes = new Float32Array(position.count * 5)
    for (let i = 0; i < position.count; i++)
      attributes.set([normal.getX(i), normal.getY(i), normal.getZ(i), uv.getX(i), uv.getY(i)], i * 5)
    const [indices, error] = MeshoptSimplifier.simplifyWithAttributes(
      Uint32Array.from(g.index.array),
      position.array,
      3,
      attributes,
      5,
      [0.018, 0.018, 0.018, 0.12, 0.12],
      null,
      3 * (name === 'pedestrians' ? 3000 : 4200),
      0.035,
      ['Permissive', 'RegularizeLight'],
    )
    console.log(name, indices.length / 3, error.toFixed(4))
    const chunk = Buffer.alloc(4 + indices.length * 2)
    chunk.writeUInt32LE(indices.length)
    indices.forEach((i, j) => chunk.writeUInt16LE(i, 4 + 2 * j))
    chunks.push(chunk)
  }
}
writeFileSync('public/island/distant.bin', gzipSync(Buffer.concat(chunks), { level: 9 }))
