import { unpack } from './closeups.js'
import * as T from './three.module.min.js'
import { env } from './environment.js'

// Millimetre positions, signed unit normals and normalised 16-bit UVs.
// Share the buffers between the display car and nearby street traffic.
export function sedan(bytes, assets) {
  const [g] = unpack(bytes)
  g.name = 'Electric sedan'
  g.material = finish(assets, assets.evPaint, assets.evFinish, assets.evNormal)
  return g
}
export function fleet(bytes, assets) {
  const cars = unpack(bytes)
  const m = finish(assets, assets.fleetPaint, assets.fleetFinish, assets.fleetNormal)
  cars.forEach((car, i) => {
    car.name = ['SUV', 'Crossover', 'Pickup', 'Coupe SUV'][i]
    car.material = m
  })
  return cars
}
function finish(assets, evPaint, evFinish, evNormal) {
  for (const t of [evPaint, evFinish, evNormal]) t.flipY = false
  const material = new T.MeshStandardMaterial({
    map: evPaint,
    metalnessMap: evFinish,
    roughnessMap: evFinish,
    normalMap: evNormal,
    metalness: 0.7,
    roughness: 0.86,
    normalScale: new T.Vector2(0.66, 0.66),
  })
  material.onBeforeCompile = (s) => {
    s.uniforms.skyMap = { value: assets.sky }
    s.uniforms.dayLevel = env.light
    s.fragmentShader =
      'uniform sampler2D skyMap;uniform float dayLevel;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec3 r=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
      vec3 sky=texture2D(skyMap,vec2(.21+atan(r.z,r.x)/6.28318,.51+asin(clamp(r.y,-1.,1.))/3.14159),3.*roughnessFactor).rgb;
      float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);
      vec3 reflected=mix(vec3(.086,.086,.08),sky,smoothstep(-.12,.47,r.y));
      outgoingLight+=dayLevel*reflected*(1.-roughnessFactor)*(.23+.57*edge);
      #ifdef USE_INSTANCING
        // Showroom strip lights and warm indirect fill
        outgoingLight+=.34*diffuseColor.rgb+vec3(.8,.76,.72)*smoothstep(.965,.998,abs(cos(13.*r.z)))*smoothstep(.42,.8,r.y)*(1.-roughnessFactor);
      #endif
      #include <opaque_fragment>`,
      )
  }
  return material
}
