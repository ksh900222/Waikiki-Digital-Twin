import * as T from '../three.module.min.js'
import { env } from '../environment.js'
const response = await fetch('island/furniture.bin')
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
export const gore = read('Beach canopy'),
  pad = read('Lounger cushion'),
  pillow = read('Headrest'),
  ceramic = read('Stoneware')
if (pos !== data.byteLength) throw Error('Blender mesh layout')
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
for (const g of [gore, pad, pillow]) {
  g.material = cloth
}
