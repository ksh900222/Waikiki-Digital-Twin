import * as T from './three.module.min.js'

// Recover local curvature from depth. Opposite samples cancel on a plane, even
// at a grazing angle. Falloff in metres prevents halos from the distant skyline.
export function contactPass(renderer, scene, camera, profile, map, radius = 1.45) {
  const compact = profile.name !== 'desktop'
  if (compact && radius >= 1) return () => renderer.render(scene, camera)
  const pairs = compact ? 7 : 18
  const size = new T.Vector2()
  const target = new T.WebGLRenderTarget(1, 1, {
    samples: Math.min(renderer.capabilities.maxSamples, compact ? 2 : 4),
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    colorSpace: T.SRGBColorSpace,
  })
  target.texture.name = 'Contact color'
  const uniforms = {
    src: { value: target.texture },
    depthMap: { value: target.depthTexture },
    viewport: { value: size },
    clip: { value: new T.Vector2(camera.near, camera.far) },
    focal: { value: 1 },
  }
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: 'varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `
      varying vec2 tc;
      uniform sampler2D src,depthMap;
      uniform vec2 clip,viewport;
      uniform float focal;
      float depth(vec2 uv){
        float d=texture2D(depthMap,uv).r;
        return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
      }
      float horizon(float diff,float radius){
        // Limit the depth neighbourhood to the contact footprint in the
        // short-radius pass so moving figures do not darken distant sand.
        float weight=1.-smoothstep(${radius < 1 ? '.34*radius,1.18*radius' : '.6,2.45'},abs(diff));
        return diff*inversesqrt(radius*radius+diff*diff)*weight;
      }
      void main(){
        vec3 rgb=texture2D(src,tc).rgb;
        float z=depth(tc);
        if(z<90.){
          float occ=0.;
          vec2 dir=vec2(.866,.5);
          mat2 turn=mat2(-.73737,.67549,-.67549,-.73737);
          for(int i=0;i<${pairs};i++){
            float r=.027+${radius.toFixed(2)}*pow((float(i)+.5)/${pairs}.,2.);
            vec2 delta=dir*clamp(r*focal/z,1.2,${radius < 1 ? '34.' : '86.'})/viewport;
            float a=z-depth(tc+delta), b=z-depth(tc-delta);
            occ+=max(0.,horizon(a,r)+horizon(b,r)-.073);
            dir=turn*dir;
          }
          rgb*=exp(-occ*${(1.728 / pairs).toFixed(4)}*(1.-smoothstep(45.,90.,z)));
        }
        // Warm sunlit surfaces and preserve cooler skylight in shadows.
        float luma=dot(rgb,vec3(.2126,.7152,.0722));
        vec3 balance=mix(vec3(.94,.98,1.032),vec3(1.045,1.019,.989),smoothstep(.028,.47,luma));
        rgb=pow(max(vec3(0.),rgb*balance),vec3(1.065))*1.146;
        vec3 bright=max(vec3(0.),rgb-.72);
        rgb=min(rgb,vec3(.72))+bright/(1.+bright*1.76);
        rgb*=1.-.17*dot(tc-.5,tc-.5);
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`,
    }),
  )
  quad.frustumCulled = false
  const pass = new T.Scene()
  pass.add(quad)
  // Share one depth buffer between the street and the occupied shop.
  // Portal and mirror draws stay ungraded so the final image is graded once.
  return (world = scene, lens = camera) => {
    if (
      (lens === camera && (camera.position.y > 12 || map.distance(camera.position.x, camera.position.z) > -30)) ||
      (compact && renderer.getPixelRatio() < 1)
    ) return renderer.render(world, lens)
    uniforms.clip.value.set(lens.near, lens.far)
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x, size.y)
    uniforms.focal.value = lens.projectionMatrix.elements[5] * size.y * 0.5
    renderer.setRenderTarget(target)
    renderer.render(world, lens)
    renderer.setRenderTarget(null)
    // Keep statistics for both draws.
    renderer.info.autoReset = false
    renderer.render(pass, lens)
    renderer.info.autoReset = true
  }
}
