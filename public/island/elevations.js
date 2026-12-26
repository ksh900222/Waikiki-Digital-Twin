import * as T from '../three.module.min.js'
import { design, retailIds, OFFICE, BANDS, ARCADE } from './design.js'
import { buildings } from '../city.js'

// Match the base wall quads to the same building identities as the streamed
// balconies. Two buildings sharing a party wall may have different heights.
const key = (x, z, u, v, h) => [x, z, u, v, h].map((t) => Math.round(t * 10)).join(',')
export function elevations(scene, map, kit, assets, profile) {
  const edges = new Map()
  let kind
  function* shells() {
    for (const b of map.buildings) {
      if (retailIds.has(b.id)) continue
      kind = design(b)
      for (const ring of [b.p, ...b.holes])
        for (let i = 0; i < ring.length; i++) {
          const a = ring[i],
            c = ring[(i + 1) % ring.length]
          edges.set(key(...a, ...c, 2 + b.h), [kind, (b.id % 53) / 53])
        }
      yield b
    }
  }
  buildings(
    scene,
    { ...map, buildings: shells() },
    {
      ...kit,
      put(shape, x, y, z, w, h, d, ...args) {
        // Recessed strips and curtain walls don't have projecting balcony slabs.
        if (
          (kind === OFFICE || kind === BANDS || kind === ARCADE) &&
          ((h === 0.18 && d === 1.21) || (w === 0.58 && d === 1.23))
        )
          return
        kit.put(shape, x, y, z, w, h, d, ...args)
      },
    },
    assets,
    profile,
  )
  return (g) => {
    const p = g.attributes.position
    const attr = new T.BufferAttribute(new Float32Array(p.count * 2), 2)
    for (let i = 0; i < p.count; i += 4) {
      const [style, id] = edges.get(
        key(p.getX(i), p.getZ(i), p.getX(i + 1), p.getZ(i + 1), p.getY(i + 2)),
      ) || [0, 0.5]
      for (let j = 0; j < 4; j++) attr.setXY(i + j, style, id)
    }
    g.setAttribute('design', attr)
  }
}
export function rooms(s) {
  s.vertexShader =
    'attribute vec2 design; varying vec2 style;\n' +
    s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nstyle=design;')
  s.fragmentShader =
    'varying vec2 style;\n' +
    s.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
   vec2 slot=fract(vMapUv*8.);
   vec2 number=floor(vMapUv*8.);
   float seed=fract(sin(dot(number,vec2(13.6,41.2))+style.y*127.)*25968.);
   float x=abs(slot.x-.5)*2.,y=slot.y;
   vec3 face=texture2D(map,vMapUv+vec2(floor(style.y*8.)*.125,0.)).rgb;
   vec3 trim=mix(vec3(.94,.89,.79),vec3(.86,.92,.97),style.y);
   vec3 glazing=mix(vec3(.025,.061,.086),vec3(.19,.245,.251),seed*.74);
   float seam=step(.955,fract(slot.x*3.));
   float blind=step(seed*.43+.55,y)*step(.42,seed);
   float kind=floor(style.x+.5);
   if(kind==3.){
     float rows=step(.13,y)*step(y,.962);
     vec3 reflection=mix(vec3(.024,.081,.105),vec3(.14,.29,.38),style.y);
     face=mix(vec3(.153,.18,.17),reflection*(.74+.42*seed)+blind*.064,rows);
     face=mix(face,vec3(.025,.044,.055),max(seam,step(.979,y)));
   }else if(kind==4.||kind==9.){
     float sill=kind==4.?.34:.22;
     float open=step(sill,y)*step(y,.884)*step(x,kind==4.?.978:.71);
     face=mix(trim*(.72+.26*y),mix(glazing+blind*.17,vec3(.51,.49,.44),seam),open);
     face*=1.-.37*step(.94,y);
   }else if(kind==5.){
     face=mix(trim,glazing*.92,step(x,.73)*step(.156,y)*step(y,.88));
     if(x<.73&&x>.69)face*=.41;
     if(x<.023)face=trim*.47;
   }else{
     float edge=smoothstep(.06,.28,face.r);
     face*=mix(vec3(.56,.79,.88),trim*1.24,edge);
     if(kind==1.||kind==8.||kind==2.||kind==7.){
       vec3 panel=glazing*(.9-.48*y);
       if(kind==1.||kind==8.)panel=vec3(.035,.158,.173)*(.77+.66*seed)*(1.-.34*y);
       float fabric=smoothstep(.79,.85,x+seed*.53)*step(.22,seed);
       panel=mix(panel,vec3(.53,.51,.465)*(.7+.18*cos(slot.x*127.)),fabric);
       panel=mix(panel,vec3(.62),seam*.62);
       face=mix(panel,kind==2.?vec3(.91,.69,.457):trim,step(kind==7.?.72:.9,x));
       face*=.99-.53*y*y;
     }
   }
   diffuseColor.rgb*=face;
 `,
      )
      .replace('(.22+.51*fresnel)', '(.087+.41*fresnel)')
}
