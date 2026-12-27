import * as T from '../three.module.min.js'
import { Batch } from '../geometry.js'
import { avenue } from '../avenue.js'
import { env } from '../environment.js'

// The wing grid, not the wall atlas, sets the door centres and floor heights.
// Curtain openings and occupancy are inferred, stable for each bay.
export function slidingDoors(scene, wings) {
  const panels = new Batch()
  const state = []
  const openings = []
  for (const [index, wing] of wings.entries()) {
    for (let i = 0; i < wing.bays; i++) {
      const corner = (x, y) => {
        const [u, v] = avenue(...wing.point(i, x, 0.046))
        return [u, y, v]
      }
      for (let j = wing.first; j < wing.levels; j++) {
        const y = wing.floor(j)
        const top = wing.floor(j + 1) - 0.195
        const half = wing.width / 2 - 0.072
        panels.quad(corner(-half, y), corner(half, y), corner(half, top), corner(-half, top), 0xffffff, 2 * half, top - y)
        let seed = (index * 65536 + i * 64 + j + 1) * 1597334677
        const roll = () => {
          seed ^= seed << 13
          seed ^= seed >>> 17
          seed ^= seed << 5
          return (seed >>> 0) / 4294967296
        }
        const bay = [roll(), roll(), roll(), roll()]
        for (let k = 0; k < 4; k++) {
          state.push(...bay)
          openings.push(half, top - y, wing.edge(0) - wing.edge(wing.width / 2))
        }
      }
    }
  }
  const geometry = panels.geometry()
  geometry.deleteAttribute('color')
  geometry.setAttribute('opening', new T.Float32BufferAttribute(openings, 3))
  geometry.setAttribute('bay', new T.Float32BufferAttribute(state, 4))
  const doors = new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { day: env.light, lights: env.lamps, daylight: env.sunDir },
    vertexShader: `
      attribute vec4 bay;
      attribute vec3 opening;
      uniform vec3 daylight;
      varying vec4 room;
      varying vec2 st;
      varying vec3 ray;
      varying vec3 bounds;
      varying vec3 toSun;
      void main(){
        vec3 eye=cameraPosition-position;
        ray=vec3(dot(eye,vec3(normal.z,0.,-normal.x)),eye.y,dot(eye,normal));
        bounds=opening;
        toSun=vec3(dot(daylight,vec3(normal.z,0.,-normal.x)),daylight.y,dot(daylight,normal));
        room=bay;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float day,lights;
      varying vec4 room;
      varying vec2 st;
      varying vec3 ray;
      varying vec3 bounds;
      varying vec3 toSun;
      void main(){
        float x=st.x-bounds.x,y=st.y;
        vec3 eye=normalize(ray);
        // Recess the drapes 14 cm past the sliding tracks. Clamp grazing
        // views at the jamb and filter the pleats at distant balconies.
        vec2 inside=vec2(x,y)-.14*eye.xy/max(.13,eye.z);
        float edge=abs(inside.x+.46*(room.y-.5));
        float folds=cos(inside.x*47.+room.z*6.);
        float fabric=1.+.22*folds*(1.-smoothstep(.02,.095,fwidth(inside.x)));
        float opening=1.73*room.x*room.x;
        float curtain=smoothstep(opening,opening+.042,edge);
        float shine=.04+.45*pow(1.-max(.0,eye.z),5.);
        float lamp=smoothstep(.31+.49*room.x,.97,lights)*step(.66,room.w);
        vec3 tint=mix(vec3(1.,.51,.21),vec3(1.,.86,.61),room.y);
        vec2 delta=inside-vec2(room.z<.5?-1.12:1.12,1.15);
        float glow=1./(1.+3.*dot(delta,delta));
        vec3 dark=vec3(.005,.012,.016)+day*vec3(.015,.127,.197);
        vec3 drape=vec3(.78,.94,.97)*(.017+.248*day)*(.46+.54*room.z);
        vec3 color=mix(dark,drape*fabric,curtain);
        // Skylight grazes the sill. The overhang screens the upper track.
        float exposure=(1.-smoothstep(.74,2.58,y))*(1.-.47*smoothstep(1.15,1.77,abs(x)));
        color*=mix(1.,.44+.56*exposure,day);
        color+=tint*lamp*(.13+.41*room.z)*(.18+curtain*.57*fabric+glow);
        // Project onto the underside of the curved slab and the 1.68 m
        // party walls separately. The door lies 46 mm in front of the shell.
        vec2 slope=toSun.xy/max(.001,toSun.z);
        float jamb=bounds.x-abs(x+1.634*slope.x);
        float run=(bounds.y-y)/max(.001,slope.y);
        float u=clamp((x+run*slope.x)/(bounds.x+.072),-1.,1.);
        float clearRoof=run-(1.564+bounds.z*(1.-u*u));
        float beam=smoothstep(-.075,.075,min(jamb,clearRoof))
                  *smoothstep(.0,.11,toSun.z)*smoothstep(.0,.08,toSun.y);
        color+=beam*curtain*fabric*vec3(.32,.285,.23)*toSun.z;
        vec2 reflected=vec2(x,y)-eye.xy*(1.634/max(.025,eye.z));
        float visible=smoothstep(-.16,.16,min(bounds.x-abs(reflected.x),min(reflected.y,bounds.y-reflected.y)));
        vec3 sky=mix(vec3(.024,.038,.071),vec3(.38,.65,.85),day);
        sky*=mix(.42,1.,visible)*(.92-.34*eye.y);
        color=mix(color,sky,shine);
        float spec=pow(clamp(dot(eye,vec3(-toSun.xy,toSun.z)),0.,1.),380.);
        color+=beam*spec*vec3(2.7,2.43,1.96);
        float rail=min(abs(abs(x)-.58),abs(abs(x)-1.74));
        float frame=1.-smoothstep(.016,.023+fwidth(x)*.55,rail);
        color=mix(color,vec3(.032,.031,.028)*(.36+day),frame);
        if(abs(x)>1.77 || y>2.51 || y<.055) color=vec3(.87,.78,.68)*(.04+.39*day);
        color*=.62+.38*smoothstep(0.,.34,2.-abs(x))*(1.-smoothstep(2.13,2.82,y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  }))
  doors.name = 'Kaiulani sliding doors'
  doors.userData.poolMirror = true
  scene.add(doors)
  return doors
}
