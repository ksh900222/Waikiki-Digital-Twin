import * as T from '../three.module.min.js'
import { env } from '../environment.js'
async function meshes(path, names) {
  const response = await fetch('island/' + path + '.bin')
  if (!response.ok) throw Error('Missing Blender furniture')
  const data = await response.arrayBuffer()
  let pos = 0
  function read(name) {
    const count = new DataView(data).getUint32(pos, true)
    pos += 4
    const buf = new T.InterleavedBuffer(new Float32Array(data, pos, count * 6), 6)
    pos += count * 24
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.InterleavedBufferAttribute(buf, 3, 0))
    g.setAttribute('normal', new T.InterleavedBufferAttribute(buf, 3, 3))
    g.name = name
    return g
  }
  const result = names.map(read)
  if (pos !== data.byteLength) throw Error('Blender mesh layout')
  return result
}
export const [
  [gore, pad, pillow, ceramic],
  [hull, board, basalt],
  [parasol],
  [carving],
  [waa, gunwale, ama],
] = await Promise.all([
  meshes('furniture', ['Beach canopy', 'Lounger cushion', 'Headrest', 'Stoneware']),
  meshes('marine', ['Twin hull', 'Longboard', 'Basalt']),
  meshes('parasol', ['Pool parasol']),
  meshes('carving', ['Courtyard figure']),
  meshes('canoe', ['Outrigger canoe', 'Gunwale', 'Ama']),
])
const cloth = new T.MeshLambertMaterial({ side: T.DoubleSide })
cloth.onBeforeCompile = (s) => {
  s.uniforms.dayCloth = env.light
  s.vertexShader =
    'varying vec3 weave;\n' +
    s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nweave=position;')
  s.fragmentShader =
    'uniform float dayCloth; varying vec3 weave;\n' +
    s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 float thread=sin(weave.x*124.)*sin(weave.z*177.);
 outgoingLight*=1.+.11*thread*(1.-smoothstep(2.,10.,length(vViewPosition)));
 outgoingLight+=dayCloth*diffuseColor.rgb*(gl_FrontFacing?.031:.154);
 #include <opaque_fragment>`,
    )
}
for (const g of [gore, pad, pillow, parasol]) {
  g.material = cloth
}

board.material = new T.MeshStandardMaterial({ roughness: 0.26 })
board.material.onBeforeCompile = (s) => {
  s.vertexShader =
    'varying vec2 deck;\n' +
    s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ndeck=position.xy;')
  s.fragmentShader =
    'varying vec2 deck;\n' +
    s.fragmentShader.replace(
      '#include <color_fragment>',
      `
    #include <color_fragment>
    if(abs(deck.x)<.016)diffuseColor.rgb=vec3(.65,.43,.27);
    if(abs(deck.x)>.396 || abs(deck.y+.253)<.023 || abs(deck.y+.292)<.006)diffuseColor.rgb=vec3(.95,.913,.846);
    if(abs(deck.x)<.161 && deck.y<-.341)diffuseColor.rgb*=.13;
  `,
    )
}
const stone = basalt.attributes.position
const uv = new T.BufferAttribute(new Float32Array(stone.count * 2), 2)
for (let i = 0; i < stone.count; i++)
  uv.setXY(i, stone.getX(i) - 0.58 * stone.getY(i), stone.getZ(i) + 0.84 * stone.getY(i))
basalt.setAttribute('uv', uv)

const timber = carving.attributes.position
const grain = new T.BufferAttribute(new Float32Array(timber.count * 2), 2)
for (let i = 0; i < timber.count; i++)
  grain.setXY(i, timber.getY(i) * 0.72, timber.getX(i) + 0.5 * timber.getZ(i))
carving.setAttribute('uv', grain)
