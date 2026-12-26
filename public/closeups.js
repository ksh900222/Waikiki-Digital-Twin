import * as T from './three.module.min.js'

// tools/closeups.py stores millimetre positions, signed unit normals and
// normalised UV coordinates. Each record starts on a 4-byte boundary.
export function unpack(bytes) {
  const models = []
  let offset = 0
  while (offset < bytes.byteLength) {
    const [n, count] = new Uint32Array(bytes, offset, 2)
    offset += 8
    const g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.BufferAttribute(
        Float32Array.from(new Int16Array(bytes, offset, n * 3), (x) => x * 0.001),
        3,
      ),
    )
    offset += n * 6
    g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes, offset, n * 3), 3, true))
    offset += n * 3 + (n % 2)
    g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(bytes, offset, n * 2), 2, true))
    offset += n * 4
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes, offset, count), 1))
    offset = Math.ceil((offset + count * 2) / 4) * 4
    models.push(g)
  }
  if (offset !== bytes.byteLength) throw Error('Truncated close-up model')
  return models
}
