// Open-ocean swells approach the reef in world space. In the last few metres
// they refract toward the local beach normal and spread into a thin swash.
import * as T from '../three.module.min.js'
import { oceanRange } from './oceanRange.js'
import { toWorld } from '../map.js'
import { shore as baseShore } from '../shore.js'
import { texture } from '../geometry.js'
const loader = new T.TextureLoader()
const [caustics, relief] = await Promise.all(
  ['ripple', 'sand-relief'].map(async (name) =>
    texture(await loader.loadAsync('island/' + name + '.jpg'), true),
  ),
)

export function sections(beach, desktop) {
  const u = [-18000, -4300, -2000, -1200, -900],
    d = []
  for (let x = -720; x < 840; x += x < -430 || x >= 550 ? 5 : desktop ? 0.95 : 1.9) u.push(x)
  u.push(840, 1050, 1400, 1950, 2800, 4300, 18000)
  for (let y = -4; y < 235; y += (y < 11 ? 0.275 : y < 36 ? 0.67 : y < 98 ? 1.36 : 2.27) * (desktop ? 1 : 2))
    d.push(y)
  const nearRows = d.length
  d.push(242, 250, 262, 282, 310, 360, 500, 800, 1300, 2000, 4000, 18000)
  const pos = new Float32Array(u.length * d.length * 3),
    uv = new Float32Array(u.length * d.length * 2)
  const ix = new Uint32Array((u.length - 1) * (d.length - 1) * 6)
  let n = 0,
    k = 0
  for (const x of u) {
    const coast = beach(x)
    for (let i = 0; i < d.length; i++) {
      const [a, b] = toWorld(x, coast + d[i])
      pos[n * 3] = a
      pos[n * 3 + 2] = b
      uv[n * 2] = x
      uv[n * 2 + 1] = d[i]
      if (n >= d.length && i) {
        const m = n - d.length
        ix[k++] = m - 1
        ix[k++] = m
        ix[k++] = n
        ix[k++] = m - 1
        ix[k++] = n
        ix[k++] = n - 1
      }
      n++
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.BufferAttribute(uv, 2))
  g.setIndex(new T.BufferAttribute(ix, 1))
  g.userData.grid = [d.length, nearRows]
  return g
}
const shared = `
 varying vec3 world;
 varying vec2 coast;
 uniform float clock;
 const vec2 tangent=vec2(.8,.6), offshore=vec2(-.6,.8);
 float runup(float x,float t){
   return sin(t*1.42+.066*x+.43*sin(x*.27))*.89+.43*sin(x*.218+t*.96)+.19*sin(x*.44-t*1.27);
 }
 float phase(vec2 q,vec2 x,float t){
   return q.y*.788+t*1.44+.093*q.x+.45*sin(.29*q.x+t*.43)
      +.31*sin(.67*q.x-.24*t)+.22*sin(x.y*.95);
 }
`
const vertex =
  shared +
  `
 varying vec2 slope;
 // Direction, amplitude and wavenumber in the beach tangent frame.
 void swell(vec2 a, float amp, float k, vec2 x, float t, float offset){
   float p=dot(x,a)*k+t*sqrt(9.81*k)+offset;
   float c=cos(p),s=sin(p);
   world.y+=amp*(s-.18*cos(2.*p));
   world.xz+=a*amp*.49*c;
   slope+=a*amp*k*c*(1.+.72*s);
 }
 void main(){
   coast=uv;world=position;slope=vec2(0.);
   float d=uv.y,t=clock;
   float f=smoothstep(.5,14.,d)*(1.-smoothstep(170.,340.,d));
   swell(vec2(-.73,.683),.157*f,.269,position.xz,t,0.);
   swell(vec2(-.4,.9165),.081*f,.506,position.xz,t,1.7);
   swell(vec2(-.915,.404),.045*f,.87,position.xz,t,2.1);
   float p=phase(uv,position.xz,t);
   float amp=(.118+.039*sin(.134*uv.x-.72*t))*smoothstep(-.6,2.2,d)*(1.-smoothstep(7.,25.,d));
   float edge=runup(uv.x,t);
   world.y+=amp*(sin(p)-.24*cos(2.*p))+.127*edge*(1.-smoothstep(-.5,2.4,d));
   world.xz+=offshore*.53*amp*cos(p);
   slope+=offshore*amp*.79*cos(p)*(1.+.96*sin(p));
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }
`
const fragment =
  shared +
  `
 varying vec2 slope;
 uniform sampler2D waves,skyMap,lightNet,floorMap;
 uniform vec3 haze,sunDir,moonDir;
 uniform float light,dusk,moonLight;
 #ifdef USE_MIRROR
 uniform sampler2D mirrorMap;
 uniform mat4 mirrorMatrix;
 uniform float reflectStrength;
 #endif
 float hash21(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
    vec2 b=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash21(b),hash21(b+vec2(1.,0.)),f.x),
    mix(hash21(b+vec2(0.,1.)),hash21(b+1.),f.x),f.y);
 }
 void main(){
   float t=clock,d=coast.y;
   vec2 x=world.xz;
   vec3 view=normalize(cameraPosition-world);
   float dist=distance(cameraPosition,world);
   float nearSea=1.-smoothstep(40.,230.,dist);
   vec2 swell=texture2D(waves,x*.039+vec2(-.008,.013)*t).xy-.5;
   vec2 chop=texture2D(waves,vec2(x.y,-x.x)*.105+t*vec2(.021,.012)).xy-.5;
   vec2 wind=texture2D(waves,x*.353+t*vec2(-.042,.059)).xy-.5;
   vec2 micro=texture2D(waves,x.yx*.879-t*vec2(.103,-.076)).xy-.5;
   vec2 change=(swell*.47+chop.yx*.31+wind*.21+micro*.14);
   change*=mix(.27,1.,smoothstep(-.6,4.,d))*(.58+.42*nearSea);
   vec3 n=normalize(vec3(change.x-slope.x,1.,change.y-slope.y));
   float eye=max(.0,dot(view,n));
   float depth=max(.0,d*.122+world.y);
   vec3 through=refract(-view,n,.75);
   vec2 bed=x+through.xz*min(depth,5.)/max(-through.y,.52);
   vec2 reefPos=(bed+swell*4.)*vec2(1.,1.36);
   float reef=noise(reefPos*.022)*.57+noise(reefPos*.081)*.27+noise(reefPos*.228)*.16;
   float shelf=smoothstep(.355,.73,reef)*smoothstep(6.,33.,d)*(1.-smoothstep(120.,315.,d));
   float blue=smoothstep(25.,281.,d+reef*35.);
   float run=d+runup(coast.x,t);
   float shoal=smoothstep(1.,13.,d+1.4*change.x);
   float sun=max(0.,sunDir.y);
   // Shallow warm sand, ripple shadows and refracted moving sunlight.
   float grit=texture2D(floorMap,bed*.342).r;
   float ca=texture2D(lightNet,bed*.192+t*vec2(.011,.028)).r+
     texture2D(lightNet,bed.yx*.253-t*.035).r;
   float ridge=sin(dot(bed,offshore)*25.+3.*noise(bed*1.8));
   vec3 sand=vec3(.68,.481,.287)*(.69+.56*grit+.072*ridge+sun*ca*.99);
   sand=mix(sand,vec3(.023,.118,.091)*(.42+grit),shelf);
   vec3 water=mix(vec3(.014,.515,.448),vec3(.003,.145,.29),blue);
   water=mix(water,vec3(.002,.056,.139),smoothstep(225.,930.,d));
   water*=1.-.67*shelf;
   vec3 transmission=exp(-max(depth,.0)*vec3(2.25,.865,1.02)/max(.53,-through.y));
   vec3 col=mix(water,sand,transmission);
   col*=.87+.13*sun+change.y*.72+world.y*.41;
   col*=mix(vec3(.024,.039,.087),mix(vec3(1.),vec3(.8,.45,.49),dusk),light);
   vec3 ray=reflect(-view,n);
   vec2 uvSky=vec2(.21+clock*.00012+atan(ray.z,ray.x)/6.283185,.51+asin(clamp(ray.y,0.,1.))/3.14159);
   vec3 reflected=mix(haze,texture2D(skyMap,uvSky).rgb,light*(1.-dusk)*.57);
   #ifdef USE_MIRROR
    if(reflectStrength>0.){
     vec4 clip=mirrorMatrix*vec4(x.x,0.,x.y,1.);
     vec2 coord=.5+.5*clip.xy/max(.001,clip.w);
     vec2 jitter=n.xz*vec2(.116,.39)+vec2(0.,world.y*.12);
     vec2 gap=min(coord,1.-coord);
     float k=smoothstep(.0,.082,min(gap.x,gap.y))*reflectStrength;
     reflected=mix(reflected,texture2D(mirrorMap,clamp(coord+jitter,.002,.998)).rgb,k);
    }
   #endif
   float fresnel=.022+.67*pow(1.-eye,5.);
   col=mix(col,reflected,fresnel*(.91-.25*shoal));
   float highlight=max(0.,dot(ray,sunDir));
   float sparkle=pow(highlight,1440.)*5.6+pow(highlight,228.)*.49+pow(highlight,39.)*.071;
   col+=light*mix(vec3(1.,.97,.88),vec3(1.,.49,.156),dusk)*sparkle*smoothstep(-.012,.015,sunDir.y);
   float silver=max(0.,dot(ray,moonDir));
   col+=moonLight*vec3(.54,.72,1.)*(1.6*pow(silver,970.)+.13*pow(silver,93.)+.016);
   // Foam follows each shoaling crest. Drag the spent froth back down
   // the beach separately, leaving holes and thin strands as it drains.
   vec2 ud=coast+vec2(.13*sin(t+.6*d),.54*t+.41*sin(.74*t+.27*coast.x));
   vec2 warp=vec2(noise(ud*1.18),noise(ud*1.74+31.))-.5;
   vec2 bubbly=ud+.284*warp+.15*wind;
   float fine=noise(bubbly*12.)*.41+noise(bubbly*28.)*.24+noise(bubbly*4.5)*.35;
   float lace=noise(bubbly*2.6)*.48+.52*fine;
   float crest=phase(coast,x,t)+warp.x*.66+fine*.67;
   float curl=smoothstep(.75,.985,sin(crest))*(.59+.41*sin(.21*coast.x+t*.28));
   // Fade the last few centimetres into the real sand mesh. Using the
   // displaced height here also follows the retreating edge between peaks.
   float film=d+world.y/.122+warp.y*.248+(fine-.5)*.278;
   float line=abs(film-.283);
   float front=1.-smoothstep(.082,.29,line);
   float wash=1.-smoothstep(.1,1.96,run+warp.x*.93);
   float froth=wash*.62+curl*.85*(1.-smoothstep(3.,13.,d));
   float foam=smoothstep(.66,.91,lace+froth*.496)*smoothstep(.014,.21,froth);
   foam=max(front*(.47+.53*fine),foam);
   foam+=smoothstep(.64,.79,fine)*min(1.,1.5*froth);
   float whitecap=smoothstep(.109,.21,world.y)*smoothstep(.54,.78,lace+warp.x*.36);
   foam+=whitecap*smoothstep(26.,74.,d)*(.32+shelf);
   vec3 white=vec3(.95,.987,1.)*(.56+.69*fine)*mix(.075,1.,light);
   col=mix(col,white,clamp(foam,0.,1.));
   col=mix(col,haze,smoothstep(380.,5400.,dist)*.95);
   gl_FragColor=vec4(col,smoothstep(.042,.332,film));
   #include <colorspace_fragment>
 }
`
export function shore(scene, map, assets, profile) {
  const first = scene.children.length
  const phone = profile.name === 'phone'
  const reflect = baseShore(scene, map, assets, phone ? { ...profile, reflection: 288 } : profile)
  const [ground, water] = scene.children.slice(first)
  if (!water.material.uniforms?.waves) throw Error('Missing ocean')
  water.geometry.dispose()
  water.geometry = sections(map.beach, profile.name === 'desktop')
  oceanRange(water, ...water.geometry.userData.grid)
  const shader = water.material
  shader.transparent = true
  shader.forceSinglePass = true
  shader.uniforms.lightNet = { value: caustics }
  shader.uniforms.floorMap = { value: assets.sand }
  shader.vertexShader = vertex
  shader.fragmentShader = fragment
  const mat = ground.material,
    compile = mat.onBeforeCompile
  mat.customProgramCacheKey = () => 'wet-sand'
  mat.onBeforeCompile = (s) => {
    compile.call(mat, s)
    s.uniforms.tide = shader.uniforms.clock
    s.uniforms.sandRelief = { value: relief }
    s.uniforms.sandSun = shader.uniforms.sunDir
    s.vertexShader =
      'varying vec3 strand;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nstrand=position;')
    s.fragmentShader =
      'varying vec3 strand;uniform float tide;uniform sampler2D sandRelief;uniform vec3 sandSun;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
   float h=strand.y;
   // Compressed dry sand has stronger relief than the wave-smoothed swash.
   vec3 grain=texture2D(sandRelief,strand.xz*.125).rgb;
   vec2 tilt=grain.rg*2.-1.;
   float day=smoothstep(.01,.34,sandSun.y);
   float reliefLight=dot(tilt,sandSun.xz)*.94-.53*dot(tilt,tilt);
   float dry=smoothstep(.14,.58,h)*(1.-smoothstep(1.73,2.,h));
   outgoingLight*=1.+dry*clamp(day*reliefLight+.74*(.39-grain.b),-.65,.39);
   float wet=(1.-smoothstep(.11,.53,h+.036*sin(strand.x*2.+strand.z+tide*.46)))*smoothstep(-.08,.018,h);
   float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),5.);
   outgoingLight*=mix(vec3(1.),vec3(.72,.64,.55),wet);
   outgoingLight+=wet*sheen*vec3(.13,.19,.24)*min(1.,outgoingLight.g*5.);
   #include <opaque_fragment>`,
      )
  }
  if (!phone) return reflect
  // The coast is hidden from the inner blocks. Do not run the ocean
  // capture there, especially while the courtyard is using its own mirror.
  return (renderer, camera, time) => {
    const { x, z } = camera.position
    const coast = T.MathUtils.smoothstep(map.distance(x, z), -49, -18)
    if (!coast) {
      shader.uniforms.reflectStrength.value = 0
      return
    }
    reflect(renderer, camera, time)
    shader.uniforms.reflectStrength.value *= coast
  }
}
