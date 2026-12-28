import { reflectionPass } from './reflections.js'
import * as T from './three.module.min.js'
import { Batch, mesh } from './geometry.js'
import { env } from './environment.js'
import { toWorld, clamp } from './map.js'
export function shore(scene, map, assets, profile) {
  // Cross sections use the same profile for collision, surf and dry sand.
  const land = new Batch(),
    sea = new Batch()
  const us = [-18000, -4000, -1900]
  for (let i = -1560; i < -480; i += 18) us.push(i)
  for (let i = -480; i < 660; i += profile.surfStep) us.push(i)
  for (let i = 660; i <= 1560; i += 18) us.push(i)
  us.push(1950, 2800, 4300, 18000)
  function strip(batch, ds, water) {
    us.forEach((u, i) => {
      ds.forEach((d, j) => {
        const [x, z] = toWorld(u, map.beach(u) + d)
        const c = new T.Color(0x91a075)
        c.lerp(new T.Color(0xd6d0be), clamp((d + 60) / 22, 0, 1))
        c.lerp(new T.Color(0xffeee0), clamp((d + 30) / 10, 0, 1))
        c.lerp(new T.Color(0xcbab92), clamp((d + 5) / 4, 0, 1))
        const n = batch.p.length / 3,
          l = ds.length
        batch.point(x, water ? 0 : clamp(-d * 0.122, -4, 2), z, c, water ? u : x / 4, water ? d : z / 4)
        if (i && j) batch.idx.push(n - l - 1, n - l, n, n - l - 1, n, n - 1)
      })
    })
  }
  strip(land, [-1500, -120, -60, -36, -27, -20, -16.4, -12, -5, -2, 0, 8, 40], false)
  strip(
    sea,
    [
      -6, 0, 1, 2, 3, 5, 7, 10, 14, 18, 23, 30, 40, 50, 65, 90, 130, 190, 300, 450, 600, 1100, 1600, 3800,
      18000,
    ],
    true,
  )
  const ground = land.add(scene, { map: assets.sand }, false)
  map.sandMaterial = ground.material
  map.lighting.attach(ground)
  ground.material.normalMap = assets.normal
  ground.material.normalScale.set(0.54, 0.54)
  ground.material.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      `
      vec3 sand=texture2D(map,vMapUv).rgb;
      vec3 coarse=texture2D(map,vMapUv.yx*.246).rgb;
      float grit=(texture2D(map,vMapUv*4.31).g-.23)*.65;
      diffuseColor.rgb*=mix(sand*vec3(1.66,1.92,2.26),vec3(.83,.78,.73),.4)*(.86+coarse.g*.50+grit);
    `,
    )
  }
  const water = new T.ShaderMaterial({
    defines: profile.reflection ? { USE_MIRROR: 1 } : {},
    uniforms: {
      ...env,
      mirrorMap: { value: null },
      mirrorMatrix: { value: new T.Matrix4() },
      reflectStrength: { value: 0 },
      skyMap: { value: assets.sky },
      waves: { value: assets.water },
      haze: { value: scene.fog.color },
    },
    side: T.DoubleSide,
    vertexShader: `uniform float clock;varying vec3 P; varying vec2 q;
    void main(){
      q=uv; P=position;
      P.y+=.10*sin(q.y*.52+clock*1.65+sin(q.x*.12))+.055*sin(q.x*.54-clock)+.06*sin(clock*1.38+q.x*.055);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
    }`,
    fragmentShader: `varying vec3 P;varying vec2 q;
    uniform sampler2D waves,skyMap;
    #ifdef USE_MIRROR
      uniform sampler2D mirrorMap;
      uniform mat4 mirrorMatrix;
      uniform float reflectStrength;
    #endif
    uniform float clock,light,dusk,moonLight;uniform vec3 sunDir,haze,moonDir;
    float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float t=clock,d=q.y;
      vec3 v=normalize(cameraPosition-P);
      float rangeM=length(cameraPosition-P);
      vec2 a=texture2D(waves,P.xz*.045+t*vec2(.007,.011)).xy-.5;
      vec2 b=texture2D(waves,P.zx*.102+t*vec2(-.012,.009)).xy-.5;
      vec2 r=texture2D(waves,P.xz*.012+t*vec2(-.004,-.003)).xy-.5;
      vec2 swell=(a+b*.61+r*.58)*.54;
      vec3 n=normalize(vec3(swell.x,1.,swell.y+.036*sin(d*.52+t*1.65)));
      // Blurred coral heads cut by broad sandy channels in the reef flat.
      vec2 bed=P.xz+swell*mix(2.2,10.,smoothstep(4.,130.,d));
      vec2 flow=vec2(bed.x*.85+bed.y*.36,bed.y*1.18);
      float basin=noise(flow*.011)+.4*noise(flow*.026);
      float heads=noise(bed*.057)+.42*noise(bed*.16)+.23*noise(bed*.62);
      float reef=smoothstep(.78,1.35,heads*.56+basin*.82)*smoothstep(7.,43.,d);
      float depth=d+7.*swell.x+(basin-.56)*95.*smoothstep(7.,60.,d);
      float blue=smoothstep(62.,360.,depth);
      vec3 col=mix(vec3(.62,.77,.59),vec3(.16,.67,.53),smoothstep(-1.,23.,d));
      col=mix(col,vec3(.008,.49,.41),smoothstep(9.,125.,depth));
      col=mix(col,vec3(.003,.19,.31),blue);
      col=mix(col,vec3(.005,.065,.165),smoothstep(300.,950.,depth));
      col=mix(col,vec3(.017,.143,.131)*(.6+.46*heads),reef*.91*(1.-blue));
      col*=.88+.24*light+swell.y*.75;
      col*=mix(vec3(.037,.058,.125),mix(vec3(1.),vec3(.71,.42,.51),dusk),light);
      float fresnel=.028+.74*pow(1.-clamp(dot(n,v),0.,1.),4.);
      vec3 ray=reflect(-v,n);
      vec2 skyUV=vec2(.21+clock*.00012+atan(ray.z,ray.x)/6.283185,.51+asin(clamp(ray.y,0.,1.))/3.14159);
      vec3 reflected=mix(haze,texture2D(skyMap,skyUV).rgb,light*(1.-dusk)*.52);
      #ifdef USE_MIRROR
        if(reflectStrength>.0){
          vec4 clip=mirrorMatrix*vec4(P.x,0.,P.z,1.);
          vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
          vec2 jitter=swell*vec2(.085,.29);
          vec2 edge=min(uv,1.-uv);
          float blend=smoothstep(.0,.06,min(edge.x,edge.y))*reflectStrength;
          reflected=mix(reflected,texture2D(mirrorMap,clamp(uv+jitter,.002,.998)).rgb,blend);
        }
      #endif
      col=mix(col,reflected,fresnel);
      col*=1.-.33*exp(-abs(d)*.62);
      float shine=max(dot(ray,sunDir),0.);
      col+=mix(vec3(1.,.96,.82),vec3(1.,.51,.19),dusk)*light*smoothstep(-.012,.015,sunDir.y)*(pow(shine,920.)*7.+.24*pow(shine,47.));
      float silver=max(0.,dot(ray,moonDir));
      col+=moonLight*vec3(.54,.72,1.)*(1.6*pow(silver,970.)+.13*pow(silver,93.)+.016);
      float ripple=noise(q*.49+t*.26)+noise(q*1.93+t*.32)*.56;
      float lace=noise(q*6.+swell*5.+t*.26);
      float edge=d+ripple*1.3+1.12*sin(t*1.65+q.x*.07);
      float front=sin(d*.94+t*1.73+sin(q.x*.18)+ripple*1.65);
      float foam=(1.-smoothstep(.3,3.1,edge))*smoothstep(.41,1.08,ripple+lace*.49);
      foam+=smoothstep(1.53,2.0,front+ripple+.36*lace)*.72*(1.-smoothstep(1.,16.,d));
      float breaker=sin(P.z*.18-P.x*.104+t*1.48+basin*5.+ripple*.88);
      float shelf=smoothstep(.52,.82,noise(P.xz*vec2(.017,.028)+reef*.035));
      float breaking=smoothstep(1.41,2.04,breaker+reef+lace*.41)*shelf;
      foam+=breaking*.68*smoothstep(30.,90.,d)*(1.-smoothstep(130.,305.,d));
      col=mix(col,vec3(.91,.99,1.)*(.036+.94*light),clamp(foam,0.,1.));
      col=mix(col,haze,smoothstep(550.,7000.,rangeM)*.95);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
  })
  const ocean = mesh(scene, sea.geometry(), water, false, false)
  const areas = new Batch()
  for (const p of map.parks) areas.flat(p, 2.016, 0x81a954)
  for (const p of map.pools) areas.flat(p, 2.165, 0x33cccf)
  const canal = new Batch()
  canal.flat(map.canal, 2.18, 0xffffff)
  const river = canal.add(scene, { map: assets.water }, false)
  river.material.onBeforeCompile = (s) => {
    s.uniforms.time = env.clock
    s.fragmentShader =
      'uniform float time;\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `
      vec2 n=texture2D(map,vMapUv*.31+time*vec2(.008,.004)).xy-.5;
      n+=texture2D(map,vMapUv.yx*.69-time*.009).xy-.5;
      float angle=abs(dot(normalize(vViewPosition),normalize(vNormal)));
      diffuseColor.rgb=mix(vec3(.022,.21,.20),vec3(.33,.62,.72),pow(1.-angle,3.)*.61)+n.x*.16;
    `,
      )
  }
  areas.add(scene, {}, false).userData.skipMirror = true
  return reflectionPass(scene, ocean, river, profile)
}
