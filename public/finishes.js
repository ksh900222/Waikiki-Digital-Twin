import * as T from './three.module.min.js'
import { letters } from './letters.js'
import { env } from './environment.js'

// The paving and asphalt are calibrated in metres. The packed red and
// green channels provide occlusion in joints and variable roughness.
export function surfacing(batch, scene, assets, road = false) {
  const [map, normalMap, arm, height] = road
    ? [assets.asphalt, assets.asphaltNormal, assets.asphaltARM, assets.asphaltHeight]
    : [assets.paving, assets.pavingNormal, assets.pavingARM, assets.pavingHeight]
  const m = new T.MeshStandardMaterial({
    vertexColors: true,
    map,
    normalMap,
    roughnessMap: arm,
    aoMap: arm,
    side: T.DoubleSide,
    normalScale: new T.Vector2(0.92, 0.92),
    roughness: 0.94,
    aoMapIntensity: 1.13,
  })
  m.customProgramCacheKey = () => (road ? 'asphalt' : 'paving')
  m.onBeforeCompile = (s) => {
    s.uniforms.relief = { value: height }
    s.uniforms.skyTint = env.light
    s.fragmentShader =
      'uniform sampler2D relief;uniform float skyTint;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
    // Offset all four samples together for shallow parallax at grazing angles.
    vec3 dpdx=dFdx(vViewPosition), dpdy=dFdy(vViewPosition);
    vec3 viewDir=normalize(vViewPosition);
    vec3 duv=vec3(dFdx(vMapUv),0.);
    vec3 dvv=vec3(dFdy(vMapUv),0.);
    vec2 shift=(duv.xy*dot(viewDir,dpdx)/max(.0000001,dot(dpdx,dpdx))+
                dvv.xy*dot(viewDir,dpdy)/max(.0000001,dot(dpdy,dpdy)));
    float micro=texture2D(relief,vMapUv).r;
    vec2 grain=vMapUv+(micro-.52)*shift*${road ? '.004' : '.009'};
    vec3 albedo=texture2D(map,grain).rgb;
    float wear=texture2D(map,grain*.187).r;
    diffuseColor.rgb*=albedo*${road ? 'vec3(1.77,1.86,1.98)' : 'vec3(1.58,1.31,1.15)'}*(.868+wear*.72);
    diffuseColor.rgb*=mix(.81,1.12,smoothstep(.02,.81,micro));
   `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          T.ShaderChunk.normal_fragment_maps.replaceAll('vNormalMapUv', 'grain'),
        )
        .replace(
          '#include <roughnessmap_fragment>',
          T.ShaderChunk.roughnessmap_fragment.replaceAll('vRoughnessMapUv', 'grain'),
        )
        .replace('#include <aomap_fragment>', T.ShaderChunk.aomap_fragment.replaceAll('vAoMapUv', 'grain'))
        .replace(
          '#include <opaque_fragment>',
          `
      float facing=pow(1.-abs(dot(normal,viewDir)),4.);
      float polish=1.-clamp(roughnessFactor,.0,1.);
      outgoingLight+=skyTint*facing*(.008+.08*polish)*vec3(.75,.84,1.);
      #include <opaque_fragment>`,
        )
  }
  const o = new T.Mesh(batch.geometry(), m)
  o.receiveShadow = true
  o.name = road ? 'Worn asphalt' : 'Kalākaua paving'
  scene.add(o)
  return o
}

// Architectural parts reuse one mesh per finish. Project textures in local
// metres, preserving grain size across lintels, soffits and tall piers.
export function finishes(assets) {
  const shapes = {}
  for (const [id, albedo, norm, rough, metres] of [
    ['koa', assets.wood, assets.woodNormal, assets.woodRough, 2.6],
    ['shell', assets.stone, assets.stoneNormal, assets.stoneRough, 3.85],
    ['plaster', assets.concrete, null, null, 3.5],
  ]) {
    const shape = new T.BoxGeometry()
    shape.name = id
    const m = (shape.material = new T.MeshStandardMaterial({
      map: albedo,
      normalMap: norm,
      roughnessMap: rough,
      normalScale: new T.Vector2(0.57, 0.57),
    }))
    m.customProgramCacheKey = () => id
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace(
        '#include <uv_vertex>',
        `
        vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 p=vec3(position)*dims;
        vec3 face=abs(normal);
        vec2 localUV=face.z>.5?p.xy:face.y>.5?p.xz:p.zy;
        localUV=localUV/${metres.toFixed(2)}+instanceMatrix[3].xz*.18;
        ${T.ShaderChunk.uv_vertex.replace(/\b[A-Z]*MAP_UV\b/g, 'localUV')}
      `,
      )
      s.fragmentShader = s.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec3 grain=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb*= ${id === 'plaster' ? '(.84+.59*grain)' : id === 'koa' ? '(.28+grain*3.7)' : '(.47+grain*1.17)'};
      `,
      )
    }
    shapes[id] = shape
  }
  const brass = (shapes.brass = new T.BoxGeometry())
  brass.material = new T.MeshStandardMaterial({ metalness: 0.54, roughness: 0.24 })
  brass.material.onBeforeCompile = (s) => {
    s.uniforms.reflectSky = { value: assets.sky }
    s.uniforms.day = env.light
    s.fragmentShader =
      'uniform sampler2D reflectSky;uniform float day;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     vec3 r=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
     vec3 skyLight=texture2D(reflectSky,vec2(.21+atan(r.z,r.x)/6.28318,.51+asin(clamp(r.y,-1.,1.))/3.14159),4.).rgb;
     outgoingLight+=day*skyLight*diffuseColor.rgb*.72;
     #include <opaque_fragment>`,
      )
  }
  const glow = (shapes.glow = new T.BoxGeometry())
  glow.material = new T.MeshBasicMaterial()
  const shadow = (shapes.shadow = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2))
  shadow.userData.noShadow = true
  shadow.material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 tc; void main(){tc=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 tc; void main(){vec2 t=tc*tc; gl_FragColor=vec4(.015,.012,.01,.84*(1.-smoothstep(.14,1.,dot(t,t))));}',
  })
  return shapes
}

// Type outlines are extruded, bevelled and bent around the same arc as
// the timber. Letter edges cast their own short shadow on the fascia.
export function inscription(f, text, x, y, z, width, height, color, radius = 0) {
  const path = new T.ShapePath()
  const advance = 175
  const length = [...text].reduce((a, c) => a + letters[c][0] + advance, -advance)
  let cursor = -length / 2
  for (const char of text) {
    const [w, commands] = letters[char]
    for (const [op, a, b, c, d] of commands) {
      const u = ((a + cursor) * width) / length,
        v = ((b - 350) * height) / 700
      if (op === 'M') path.moveTo(u, v)
      if (op === 'L') path.lineTo(u, v)
      if (op === 'Q') path.quadraticCurveTo(u, v, ((cursor + c) * width) / length, ((d - 350) * height) / 700)
      if (op === 'Z') path.currentPath.closePath()
    }
    cursor += w + advance
  }
  const g = new T.ExtrudeGeometry(path.toShapes(false), {
    depth: 0.052,
    curveSegments: 5,
    bevelSegments: 2,
    bevelThickness: 0.004,
    bevelSize: 0.003,
  })
  if (radius) {
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i) / radius,
        r = radius + p.getZ(i)
      p.setXYZ(i, Math.sin(a) * r, p.getY(i), Math.cos(a) * r - radius)
    }
    g.computeVertexNormals()
  }
  g.material = new T.MeshStandardMaterial({
    roughness: 0.32,
    metalness: 0.2,
    emissive: color,
    emissiveIntensity: color === 0x272623 ? 0.03 : 0.32,
  })
  g.name = text
  f.solid(g, x, y, z, 1, 1, 1, color, 0, 0, 0, 120)
}
