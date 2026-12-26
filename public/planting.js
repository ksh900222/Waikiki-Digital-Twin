import * as T from './three.module.min.js'
import { lambert } from './geometry.js'
import { env } from './environment.js'

// Guam's indexed Poly Haven plant meshes. Each record stores vertex and
// index counts followed by positions, normals, UVs and 16-bit indices.
function readBeds(bytes, material, name, distance) {
  let offset = 0
  function take(Type, n) {
    const a = new Type(bytes, offset, n)
    offset += a.byteLength
    return a
  }
  const list = []
  while (offset < bytes.byteLength) {
    const [n, count] = take(Uint32Array, 2)
    const g = new T.BufferGeometry()
    for (const [key, k] of [
      ['position', 3],
      ['normal', 3],
      ['uv', 2],
    ])
      g.setAttribute(key, new T.BufferAttribute(take(Float32Array, k * n), k))
    g.setIndex(new T.BufferAttribute(take(Uint16Array, count), 1))
    offset += 2 * (count % 2)
    g.material = material
    g.name = name
    g.distance = distance
    g.userData.smallPlants = true
    list.push(g)
  }
  return list
}

export function planting(assets, profile, ferns, calathea) {
  const range = profile.name === 'desktop' ? 28 : profile.name === 'ipad' ? 22 : 15
  for (const texture of [assets.fern, assets.leaf, assets.cutout]) texture.flipY = false
  const fronds = lambert({ map: assets.fern })
  const leaves = lambert({ map: assets.leaf, alphaMap: assets.cutout, alphaTest: 0.49 })
  for (const m of [leaves, fronds]) {
    m.shadowSide = T.DoubleSide
    m.onBeforeCompile = (s) => {
      s.uniforms.clock = env.clock
      s.vertexShader =
        'uniform float clock;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        float phase=1.42*clock + instanceMatrix[3].x*.26+instanceMatrix[3].z*.41;
        transformed.xz+=vec2(.022,.013)*sin(phase+position.y*3.)*max(0.,position.y);
      `,
        )
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        outgoingLight+=diffuseColor.rgb*.064;
        #include <opaque_fragment>`,
      )
    }
  }
  const short = readBeds(ferns, fronds, 'Fern', range)
  const tall = readBeds(calathea, leaves, 'Calathea', range)
  return (f, u, y, v, height, seed, wide = false) => {
    const variant = Math.abs(Math.floor(seed * 54.1)) % 2
    const shape = wide ? tall[3 + variant] : short[2 + variant]
    const scale = height / (wide ? 0.16 : 0.237)
    f.solid(
      shape,
      u,
      y,
      v,
      scale * 0.84,
      scale,
      scale * 0.84,
      variant ? 0xd9e3bf : 0xc2d398,
      0,
      0,
      seed * 2.4,
      range,
    )
  }
}
