import * as T from './three.module.min.js'
import { brightStars } from './bright-stars.js'
import { directions } from './astronomy.js'

export const clouds = `
  vec2 skyUV(vec3 dir,float seconds){
    return vec2(.21+atan(dir.z,dir.x)/6.283185+seconds*.00012,
      .51+asin(clamp(dir.y,-1.,1.))/3.141593);
  }
  float cover(vec3 cloud){
    return (1.-smoothstep(.04,.24,cloud.b-cloud.r))*smoothstep(.38,.75,dot(cloud,vec3(.25,.55,.2)));
  }
`

export function starField(scene, uniforms, phone = false) {
  const geometry = new T.BufferGeometry().setFromPoints(directions)
  geometry.setAttribute(
    'photometry',
    new T.Float32BufferAttribute(
      brightStars.flatMap((s) => s.slice(3)),
      2,
    ),
  )
  const rotation = { value: new T.Matrix4() },
    height = { value: 720 }
  const material = new T.ShaderMaterial({
    uniforms: { ...uniforms, rotation, height },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform mat4 rotation;
      uniform float height;
      attribute vec2 photometry;
      varying vec3 dir;
      varying vec2 flux;
      void main(){
        dir=mat3(rotation)*position;
        flux=photometry;
        // Rotation only. Put the sprites behind every building and mountain.
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.);
        gl_Position=dir.y>0. && p.w>0.?vec4(p.xy,p.w,p.w):vec4(2.,2.,2.,1.);
        gl_PointSize=max(5.,max(${phone ? '1.09' : '.79'},height/720.)*(10.6-1.16*flux.x));
      }`,
    fragmentShader:
      clouds +
      `
      uniform vec3 sunDir,moonDir;
      uniform float moonLight,clock;
      uniform sampler2D dayMap;
      varying vec3 dir;
      varying vec2 flux;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float r=dot(q,q);
        if(r>.25)discard;
        float moon=length(dir-moonDir);
        float visibility=smoothstep(.015,.28,dir.y)*smoothstep(.007,.012,moon);
        visibility*=1.-moonLight*(.22+.67*exp(-moon*6.));
        visibility*=1.-.92*cover(textureLod(dayMap,skyUV(dir,clock),1.).rgb);
        visibility*=smoothstep(.04+.021*flux.x,.15+.028*flux.x,-sunDir.y);
        vec3 tint=mix(vec3(.64,.78,1.),vec3(1.,.95,.86),smoothstep(-.25,.62,flux.y));
        tint=mix(tint,vec3(1.,.53,.28),smoothstep(.62,1.8,flux.y));
        float core=exp(-72.*r)+.055*exp(-18.*r);
        gl_FragColor=vec4(tint*visibility*core*${phone ? '1.6' : '1.'}*pow(10.,-.245*flux.x),1.);
        #include <colorspace_fragment>
      }`,
  })
  const stars = new T.Points(geometry, material)
  stars.name = 'Bright stars'
  stars.frustumCulled = false
  stars.renderOrder = -1
  const viewport = new T.Vector4()
  stars.onBeforeRender = (renderer) => {
    height.value = renderer.getCurrentViewport(viewport).w
    material.uniformsNeedUpdate = true
  }
  scene.add(stars)
  return (sky) => {
    stars.visible = sky.sun.y < -0.008
    rotation.value = sky.rotation
  }
}
