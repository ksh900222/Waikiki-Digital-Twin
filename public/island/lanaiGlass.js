import * as T from '../three.module.min.js'
import { Batch } from '../geometry.js'
import { avenue } from '../avenue.js'
import { env } from '../environment.js'

// The wing grid, not the wall atlas, sets the door centres and floor heights.
// Curtain openings and occupancy are inferred, stable for each bay.
export function slidingDoors(scene, wings) {
  const panels = new Batch()
  const state = []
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
        for (let k = 0; k < 4; k++) state.push(...bay)
      }
    }
  }
  const geometry = panels.geometry()
  geometry.deleteAttribute('color')
  geometry.setAttribute('bay', new T.Float32BufferAttribute(state, 4))
  const doors = new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { day: env.light, lights: env.lamps },
    vertexShader: `
      attribute vec4 bay;
      varying vec4 room;
      varying vec2 st;
      varying vec3 ray;
      void main(){
        vec3 eye=cameraPosition-position;
        ray=vec3(dot(eye,vec3(normal.z,0.,-normal.x)),eye.y,dot(eye,normal));
        room=bay;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float day,lights;
      varying vec4 room;
      varying vec2 st;
      varying vec3 ray;
      void main(){
        float x=st.x-2.,y=st.y;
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
        vec3 dark=vec3(.005,.012,.016)+day*vec3(.015,.053,.074);
        vec3 drape=vec3(.86,.83,.76)*(.017+.155*day)*(.46+.54*room.z);
        vec3 color=mix(dark,drape*fabric,curtain);
        color+=tint*lamp*(.13+.41*room.z)*(.18+curtain*.57*fabric+glow);
        vec3 sky=mix(vec3(.024,.038,.071),vec3(.38,.65,.85),day);
        color=mix(color,sky,shine);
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
