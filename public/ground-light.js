import * as T from './three.module.min.js'
import { env } from './environment.js'

// A ground-space texture packs two scalar fields: ambient occlusion (red)
// and pools of lamplight (green). Both share the same plan as the geometry.
export function groundLight(scene, map, profile) {
  const canvas = document.createElement('canvas')
  const size = (canvas.width = canvas.height = profile.name === 'phone' ? 1024 : 2048)
  const c = canvas.getContext('2d')
  c.scale(size / 1280, size / 1280)
  c.translate(640, 640)
  const bulbs = []
  const materials = []
  function shade(x, z, radius, alpha, light = false) {
    const color = light ? '0,180,0' : '255,0,0'
    const g = c.createRadialGradient(x, z, 0, x, z, radius)
    for (const [offset, k] of [
      [0, 1],
      [0.34, 0.61],
      [0.7, 0.17],
      [1, 0],
    ])
      g.addColorStop(offset, 'rgba(' + color + ',' + k * alpha + ')')
    c.fillStyle = g
    c.fillRect(x - radius, z - radius, radius * 2, radius * 2)
  }
  function lamp(x, y, z, r = 12) {
    shade(x, z, r, 0.77, true)
    bulbs.push(x, y, z)
  }
  function attach(mesh) {
    materials.push(mesh.material)
    mesh.userData.skipMirror = true
    return mesh
  }
  function finish() {
    c.lineJoin = 'round'
    for (const b of map.buildings) {
      const [x, z] = b.p[0]
      if (Math.abs(x) > 700 || Math.abs(z) > 700) continue
      c.beginPath()
      for (const [u, v] of b.p) c.lineTo(u, v)
      c.closePath()
      for (const [w, a] of [
        [15, 0.09],
        [7, 0.15],
        [3, 0.24],
        [1, 0.3],
      ]) {
        c.lineWidth = w
        c.strokeStyle = 'rgba(255,0,0,' + a + ')'
        c.stroke()
      }
    }
    // Keep the mask opaque so premultiplied alpha survives CanvasTexture upload.
    c.globalCompositeOperation = 'destination-over'
    c.fillStyle = 'black'
    c.fillRect(-640, -640, 1280, 1280)
    const field = new T.CanvasTexture(canvas)
    field.flipY = false
    for (const m of materials) {
      const compile = m.onBeforeCompile,
        cache = m.customProgramCacheKey()
      m.customProgramCacheKey = () => cache + '-site'
      m.onBeforeCompile = (s) => {
        compile.call(m, s)
        s.uniforms.site = { value: field }
        s.uniforms.daylight = env.light
        s.uniforms.lampPower = env.lamps
        s.vertexShader =
          'varying vec2 siteUV;\n' +
          s.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n siteUV=position.xz/1280.+.5;',
          )
        s.fragmentShader =
          'varying vec2 siteUV;uniform sampler2D site;uniform float daylight,lampPower;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          vec2 mask=texture2D(site,siteUV).rg;
          float edge=max(abs(siteUV.x-.5),abs(siteUV.y-.5));
          mask*=1.-smoothstep(.47,.5,edge);
          outgoingLight*=1.-mask.r*.87;
          outgoingLight+=vec3(.82,.42,.13)*mask.g*lampPower*(.24+diffuseColor.r);
          #include <opaque_fragment>`,
          )
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(bulbs, 3))
    const m = new T.ShaderMaterial({
      uniforms: { lampPower: env.lamps },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(1450./max(1.,-eye.z),3.,74.);
      }`,
      fragmentShader: `uniform float lampPower;
      void main(){
        float d=length(gl_PointCoord-.5);
        float glow=1.4*exp(-54.*d)+.38*exp(-8.*d)+.82*(1.-smoothstep(.025,.098,d));
        gl_FragColor=vec4(1.,.8,.52,glow*lampPower);
      }`,
    })
    scene.add(new T.Points(g, m))
  }
  return { lamp, shade, attach, finish }
}
