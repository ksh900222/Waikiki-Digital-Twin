import * as T from './three.module.min.js'
import { Batch, mesh } from './geometry.js'
import { env } from './environment.js'
import { toWorld, clamp } from './map.js'
export function shore(scene, map, assets) {
  // Cross sections use the same profile for collision, surf and dry sand.
  const land = new Batch(),
    sea = new Batch()
  const us = [-18000, -4000, -1900]
  for (let i = -1560; i <= 1560; i += 2) us.push(i)
  us.push(1950, 2800, 4300, 18000)
  function strip(batch, ds, water) {
    us.forEach((u, i) => {
      ds.forEach((d, j) => {
        const [x, z] = toWorld(u, map.beach(u) + d)
        const c = new T.Color(0x91a075)
        c.lerp(new T.Color(0xd6d0be), clamp((d + 60) / 22, 0, 1))
        c.lerp(new T.Color(0xfff6dc), clamp((d + 30) / 10, 0, 1))
        c.lerp(new T.Color(0xc6ad88), clamp((d + 5) / 4, 0, 1))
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
  ground.material.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      `
      vec3 sand=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=mix(sand*vec3(1.62,1.92,2.19),vec3(.83,.79,.72),.36);
    `,
    )
  }
  const water = new T.ShaderMaterial({
    uniforms: { ...env, waves: { value: assets.water }, haze: { value: scene.fog.color } },
    side: T.DoubleSide,
    vertexShader: `uniform float clock;varying vec3 P; varying vec2 q;
    void main(){
      q=uv; P=position;
      P.y+=.10*sin(q.y*.52+clock*1.65+sin(q.x*.12))+.055*sin(q.x*.54-clock)+.06*sin(clock*1.38+q.x*.055);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
    }`,
    fragmentShader: `varying vec3 P;varying vec2 q;
    uniform sampler2D waves;uniform float clock,light,dusk;uniform vec3 sunDir,haze;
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
      float depth=d+4.*swell.x+9.*sin(q.x*.038)*smoothstep(5.,40.,d);
      float reef=noise(P.xz*.033+swell)*.52+noise(P.xz*.083)*.27+noise(P.xz*.009)*.6;
      vec3 col=mix(vec3(.35,.77,.64),vec3(.007,.53,.49),smoothstep(-2.,31.,depth));
      col=mix(col,vec3(.002,.20,.34),smoothstep(23.,190.,depth+reef*45.));
      col=mix(col,vec3(.002,.064,.18),smoothstep(165.,530.,depth));
      col*=1.12-.53*smoothstep(.61,1.16,reef)*smoothstep(12.,48.,d);
      col*=.88+.21*light+swell.y*.75;
      col*=mix(vec3(.045,.066,.15),mix(vec3(1.),vec3(.71,.42,.51),dusk),light);
      float fresnel=.035+.8*pow(1.-max(dot(n,v),0.),4.);
      col=mix(col,haze*(.68+swell.x),fresnel);
      float shine=max(dot(reflect(-v,n),sunDir),0.);
      col+=mix(vec3(1.),vec3(1.,.55,.23),dusk)*light*(pow(shine,560.)*3.+.23*pow(shine,28.));
      float irregular=noise(q*.55+t*.3)+noise(q*2.2+t*.35)*.55;
      float edge=d+irregular*1.3+1.1*sin(t*1.65+q.x*.07);
      float front=sin(d*1.04+t*2.1+sin(q.x*.18)+irregular*1.35);
      float foam=(1.-smoothstep(.4,4.,edge))*smoothstep(.15,.83,irregular);
      foam+=smoothstep(1.32,1.86,front+irregular)*.72*(1.-smoothstep(4.,19.,d));
      foam+=smoothstep(1.43,1.86,sin(d*.30+q.x*.032+t*1.74+reef*6.+irregular*.74)+reef)*.49*smoothstep(68.,123.,d)*(1.-smoothstep(134.,198.,d))*smoothstep(.48,.98,irregular+noise(P.xz*.09)*.67-.48);
      foam*=1.-smoothstep(250.,580.,d);
      col=mix(col,vec3(.90,.98,1.)*(.075+.93*light),clamp(foam,0.,1.));
      col=mix(col,haze,smoothstep(550.,7000.,rangeM)*.95);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
  })
  mesh(scene, sea.geometry(), water, false, false)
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
  areas.add(scene, {}, false)
}
