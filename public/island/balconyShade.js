import * as T from '../three.module.min.js'
import { avenue } from '../avenue.js'
import { env } from '../environment.js'

// Express every surface in the same metre grid as the slabs and partitions.
// This keeps the recess shading intact in the pool mirror and when the
// screen-space contact pass is disabled on a low-resolution phone.
export function balconyShade(material, wing) {
  const [x, z] = avenue(...wing.point(0, -wing.width / 2, 0))
  const [u, v] = avenue(...wing.point(0, 1 - wing.width / 2, 0))
  const axis = new T.Vector4(x, z, u - x, v - z)
  const grid = new T.Vector4(wing.width, wing.floor(0), wing.floor(1) - wing.floor(0), wing.edge(0) - wing.edge(wing.width / 2))
  material.customProgramCacheKey = () => 'balcony-recess'
  material.onBeforeCompile = (s) => {
    s.uniforms.bayAxis = { value: axis }
    s.uniforms.bayGrid = { value: grid }
    s.uniforms.bayDay = env.light
    s.vertexShader = 'uniform vec4 bayAxis; varying vec4 bayPos;\n' +
      s.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vec2 delta=position.xz-bayAxis.xy;
        bayPos=vec4(dot(delta,bayAxis.zw),position.y,dot(delta,vec2(-bayAxis.w,bayAxis.z)),abs(normal.y));
      `)
    s.fragmentShader = 'uniform vec4 bayGrid; uniform float bayDay; varying vec4 bayPos;\n' +
      s.fragmentShader.replace('#include <aomap_fragment>', `
        #include <aomap_fragment>
        float halfSpan=bayGrid.x*.5;
        float lateral=abs(mod(bayPos.x,bayGrid.x)-halfSpan);
        float unit=lateral/halfSpan;
        float lip=1.61+bayGrid.w*(1.-unit*unit);
        float setback=lip-bayPos.z;
        float level=mod(bayPos.y-bayGrid.y,bayGrid.z);
        float horizontal=step(.8,bayPos.w);
        // The divider projects to 1.68 m. Its front and the slab fascia
        // see the sky. Their inside faces only receive bounced light.
        float wall=step(halfSpan-.09,lateral)*(1.-horizontal);
        float edge=mix(lip,1.68,wall);
        float depth=max(0.,edge-bayPos.z);
        float access=1.-smoothstep(.0,edge+.14,depth);
        float side=mix(1.-smoothstep(.0,.56,halfSpan-lateral),0.,wall);
        float joint=wall*(1.-smoothstep(.02,.49,min(level,abs(bayGrid.z-.195-level))));
        float shade=(.31+.69*access)*(1.-.33*side)*(1.-.37*joint);
        shade=mix(shade,1.,1.-smoothstep(.005,.095,depth));
        vec3 bounce=mix(vec3(.68,.83,1.02),vec3(.91,.98,1.08),access);
        reflectedLight.indirectDiffuse*=mix(vec3(1.),shade*bounce,bayDay);
        // Thin reveal under the bullnose. Use derivatives to soften it at distance.
        float band=1.-smoothstep(.012,.018+fwidth(setback),abs(setback-.085));
        reflectedLight.indirectDiffuse*=1.-.26*horizontal*band*bayDay;
      `)
  }
}
