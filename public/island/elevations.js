import * as T from '../three.module.min.js'
import { design, retailEnvelope, replaced, retailIds, PRINCESS, AINAHAU, OFFICE, BANDS, ARCADE } from './design.js'
import { buildings } from '../city.js'

// A procedural ground-floor pier can stick through an independent shop
// portal. Project both of its local half axes onto the storefront frame.
export function portalClearance(fronts, width = 0.48, depth = 0.78) {
  const lateral = width / 2,
    normal = depth / 2,
    radius = Math.hypot(lateral, normal) + 0.005
  const bays = fronts
    .filter(([, , , w, name, , h]) => name && w >= 3.1 && h >= 3)
    .map(([x, z, a, w]) => ({ x, z, c: Math.cos(a), s: Math.sin(a), half: w / 2 - 0.16 }))
  return (x, z, angle) => {
    const c = Math.cos(angle),
      s = Math.sin(angle)
    return bays.some((b) => {
      const dx = x - b.x,
        dz = z - b.z
      const distance = dx * b.s + dz * b.c - 0.31
      if (Math.abs(distance) > radius) return false
      const along = Math.abs(dx * b.c - dz * b.s)
      const co = Math.abs(c * b.c + s * b.s),
        si = Math.abs(c * b.s - s * b.c)
      if (Math.abs(distance) > lateral * si + normal * co + 0.005 || along > b.half + lateral * co + normal * si)
        return false
      // Also reject glancing misses at the ends of the opening.
      const u = dx - 0.31 * b.s,
        v = dz - 0.31 * b.c
      return (
        Math.abs(u * c - v * s) <= lateral + 0.005 + b.half * co &&
        Math.abs(u * s + v * c) <= normal + 0.005 + b.half * si
      )
    })
  }
}

// Match the base wall quads to the same building identities as the streamed
// balconies. Two buildings sharing a party wall may have different heights.
const key = (x, z, u, v, h) => [x, z, u, v, h].map((t) => Math.round(t * 10)).join(',')
export function elevations(scene, map, kit, assets, profile) {
  const clipsShop = portalClearance(map.streets.fronts)
  const tallPier = portalClearance(map.streets.fronts, 0.58, 1.23)
  const edges = new Map()
  let kind
  const tones = new Map([
    [146843467, 0xf3beb6],
    [152432226, 0xf9f8ef],
    [311287598, 0xe5d8be],
    [1112613120, 0xfbfbf4],
    [49428623, 0xfdfaf2],
    [311592340, 0xe8c3a8],
    [320736536, 0xeaf4fa],
    [321218132, 0xf3aea5],
    [1115017063, 0xf9f9f5],
    [477059432, 0xf4eada],
    [502084732, 0xe6d2b6],
    [1117562091, 0xadc9dc],
    [497168005, 0xfdf7ee],
    [1465139002, 0xe5d6bd],
  ])
  function* shells() {
    for (const source of map.buildings) {
      // Gables above the eaves are modelled separately on Kuhio.
      const b = source.id === 435899648 ? { ...source, h: 3.57 }
        : source.id === 435899647 ? { ...source, h: 3.84 } : retailEnvelope(source)
      if (b.id === 49428531 || b.id === 49428572) continue
      if (retailIds.has(b.id) || replaced(b)) continue
      kind = design(b)
      for (const ring of [b.p, ...b.holes])
        for (let i = 0; i < ring.length; i++) {
          const a = ring[i],
            c = ring[(i + 1) % ring.length]
          edges.set(key(...a, ...c, 2 + b.h), [kind, (b.id % 53) / 53, tones.get(b.id)])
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
        if (shape === 'box' && w === 0.48 && h === 4.04 && d === 0.78 && clipsShop(x, z, args[1])) return
        // Recessed strips and curtain walls don't have projecting balcony slabs.
        if (
          (kind === PRINCESS || kind === AINAHAU || kind === OFFICE || kind === BANDS || kind === ARCADE) &&
          ((h === 0.18 && d === 1.21) || (w === 0.58 && d === 1.23))
        )
          return
        // Preserve the upper portion of tower fins above the shop fascia.
        if (shape === 'box' && w === 0.58 && d === 1.23 && h > 35 && tallPier(x, z, args[1])) {
          const cut = 6.1 - (y - h / 2)
          if (cut > 0) return kit.put(shape, x, y + cut / 2, z, w, h - cut, d, ...args)
        }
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
      const [style, id, tone] = edges.get(
        key(p.getX(i), p.getZ(i), p.getX(i + 1), p.getZ(i + 1), p.getY(i + 2)),
      ) || [0, 0.5]
      const paint = tone && new T.Color(tone)
      for (let j = 0; j < 4; j++) {
        attr.setXY(i + j, style, id)
        if (paint) g.attributes.color.setXYZ(i + j, paint.r, paint.g, paint.b)
      }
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
       if(kind==1.||kind==8.)panel=vec3(.047,.235,.296)*(.83+.77*seed)*(1.-.34*y);
       float fabric=smoothstep(.79,.85,x+seed*.53)*step(.22,seed);
       panel=mix(panel,vec3(.53,.51,.465)*(.7+.18*cos(slot.x*127.)),fabric);
       panel=mix(panel,vec3(.62),seam*.62);
       face=mix(panel,kind==2.?vec3(.91,.69,.457):trim,step(kind==7.?.72:.9,x));
       face*=.99-.53*y*y;
     }
   }
   // Narrow sill shadows, water streaks under the glazing and partial
   // blinds vary per bay while retaining the common building finish.
   float dirt=.5+.5*sin(slot.x*131.+seed*11.);
   float drip=smoothstep(.69,.78,x)*(1.-smoothstep(.78,.9,x))*(1.-smoothstep(.04,.4,y));
   face*=1.-drip*(.08+.085*dirt);
   face*=1.-.18*smoothstep(.91,.995,y);
   diffuseColor.rgb*=face;
 `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
   if((kind==1.||kind==8.) && lampPower>.001){
     float litWindow=step(.37,seed)*smoothstep(.06+.62*fract(seed*12.),.92,lampPower);
     vec3 lamp=mix(vec3(1.,.56,.22),vec3(1.,.87,.59),fract(seed*28.));
     outgoingLight+=lamp*litWindow*glass*shade*curtains*(.16+.61*fract(seed*15.));
   }
   #include <opaque_fragment>`,
      )
      .replace('(.22+.51*fresnel)', '(.087+.41*fresnel)')
}
