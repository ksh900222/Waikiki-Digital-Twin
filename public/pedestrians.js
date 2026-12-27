import { sandGait } from './sand.js'
import * as T from './three.module.min.js'
import { unpack } from './closeups.js'
import { env } from './environment.js'
import { paint } from './geometry.js'

export function pedestrians(bytes, texture) {
  const bodies = unpack(bytes)
  texture.flipY = false
  // Weights for a two-segment leg and the opposite shoulder. Bind to
  // each person's own hip and knee heights before scaling to the scene.
  for (const g of bodies) {
    g.computeBoundingBox()
    const height = g.boundingBox.max.y
    const pos = g.attributes.position
    const weights = new Float32Array(pos.count * 4)
    const smooth = T.MathUtils.smoothstep
    for (let i = 0; i < pos.count; i++) {
      const h = pos.getY(i) / height,
        x = pos.getX(i) / height
      const hand = smooth(Math.abs(x), 0.096, 0.133) * smooth(h, 0.35, 0.46) * (1 - smooth(h, 0.735, 0.84))
      weights.set(
        [
          height,
          Math.sign(x),
          (1 - hand) * (1 - smooth(h, 0.38, 0.566)) * Math.min(1, Math.abs(x) * 75),
          hand,
        ],
        4 * i,
      )
    }
    g.setAttribute('joints', new T.BufferAttribute(weights, 4))
    g.name = 'Pedestrian'
  }
  const materials = [false, true, 'sand'].map((moving) => {
    const mat = new T.MeshLambertMaterial({ map: texture })
    mat.customProgramCacheKey = () => (moving === 'sand' ? 'sand' : moving ? 'stride' : 'idle')
    mat.onBeforeCompile = (s) => {
      s.vertexShader =
        'varying vec2 outfit;\n' +
        s.vertexShader.replace(
          '#include <uv_vertex>',
          `
      #include <uv_vertex>
      outfit=vec2(position.y/joints.x,fract(length(modelMatrix[1].xyz)*18.));
      `,
        )
      s.fragmentShader =
        'varying vec2 outfit;\n' +
        s.fragmentShader.replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        vec3 cloth=mix(vec3(1.18,.65,.55),vec3(.45,.87,1.15),outfit.y);
        float shirt=smoothstep(.48,.54,outfit.x)*(1.-smoothstep(.77,.84,outfit.x));
        diffuseColor.rgb*=mix(vec3(1.),cloth,shirt);
      `,
        )
      s.uniforms.elapsed = env.clock
      s.vertexShader =
        'uniform float elapsed;attribute vec4 joints;\n' +
        (moving === 'sand' ? sandGait : '') +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        float H=joints.x;
        float h=position.y/H;
        float phase=modelMatrix[3].x*.08+modelMatrix[3].z*.22;
        transformed.x+=.004*H*sin(phase+elapsed*1.66)*smoothstep(.32,.97,h);
        ${
          moving === 'sand'
            ? `
        float gait=elapsed*.9+length(modelMatrix[1].xyz)*18.;
        vec2 foot=stepPose(gait+(joints.y<0.?.5:0.));
        float knee=1.-smoothstep(.07,.30,abs(h-.26));
        transformed.y+=joints.z*foot.x*(1.-smoothstep(.11,.48,h));
        transformed.z+=joints.z*(foot.y*(1.-smoothstep(.065,.49,h))+knee*foot.x);
        transformed.z-=joints.w*.61*foot.y;
        transformed.x+=.018*cos(gait*6.283185)*smoothstep(.18,.55,h);
        transformed.y+=.019*abs(sin(gait*6.283185))*smoothstep(.13,.47,h);`
            : moving
              ? `
        float cycle=elapsed*5.6;
        float swing=joints.y*sin(cycle);
        float lift=max(0.,joints.y*cos(cycle));
        float knee=min(0.,h-.258);
        float bend=.59*lift*lift;
        vec2 delta=vec2(knee*(cos(bend)-1.),knee*sin(bend));
        float hip=.297*swing+.23*lift;
        vec2 leg=vec2(h-.512,position.z/H)+delta;
        vec2 posed=mat2(cos(hip),-sin(hip),sin(hip),cos(hip))*leg;
        transformed.yz+=H*joints.z*(posed-vec2(h-.512,position.z/H));
        transformed.y-=H*(.021*swing*swing-.003);
        transformed.z-=H*joints.w*.102*swing;
        transformed.x+=.016*H*cos(cycle)*smoothstep(.18,.55,h);`
              : ''
        }
      `,
        )
    }
    return mat
  })
  const depths = materials.map((mat, i) => {
    const depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
    depth.customProgramCacheKey = () => (i === 2 ? 'sand-depth' : i ? 'walk-depth' : 'idle-depth')
    depth.onBeforeCompile = mat.onBeforeCompile
    return depth
  })
  const shadow = new T.MeshBasicMaterial({
    map: paint(64, 64, (c) => {
      const gradient = c.createRadialGradient(32, 32, 2, 32, 32, 32)
      gradient.addColorStop(0, '#0009')
      gradient.addColorStop(1, '#0000')
      c.fillStyle = gradient
      c.fillRect(0, 0, 64, 64)
    }),
    transparent: true,
    depthWrite: false,
  })
  const plane = new T.PlaneGeometry(0.82, 1.16)
  return (index, walking, beach = false) => {
    const mode = beach && walking ? 2 : +walking
    const o = new T.Mesh(bodies[index % 4], materials[mode])
    o.receiveShadow = true
    o.customDepthMaterial = depths[mode]
    o.userData.bodyIndex = index % 4
    o.name = walking ? 'Walker' : 'Shopper'
    o.userData.skipMirror = true
    const contact = new T.Mesh(plane, shadow)
    contact.rotation.x = -Math.PI / 2
    contact.position.y = 0.009
    o.add(contact)
    return o
  }
}
