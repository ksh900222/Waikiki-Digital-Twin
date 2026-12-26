import { Batch, PI, sin, cos, lambert } from './geometry.js'
import { env } from './environment.js'

// Build one reusable crown. Leaflets curl independently to break up the
// silhouette against the sky. Younger fronds point up, older ones droop.
export function coconut() {
  const b = new Batch()
  let seed = 736
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  for (let i = 0; i < 25; i++) {
    const m = i / 25,
      a = i * 2.399 + random() * 0.14
    const length = 3.55 + random() * 1.14 - 2.04 * m ** 4
    const rise = 1.45 + 6.4 * m + 0.55 * random()
    const arch = 4.96 - 0.83 * m + random() * 0.6
    const sideBend = random() - 0.53
    const pt = (t, s = 0, drop = 0, advance = 0) => {
      const l = length * t + advance,
        w = s + sideBend * t * t
      return [l * cos(a) - w * sin(a), rise * t - arch * t * t - drop, l * sin(a) + w * cos(a)]
    }
    for (let j = 0; j < 18; j++) {
      const t = j / 18,
        u = (j + 1) / 18,
        r = 0.042 * (1.15 - t)
      b.quad(pt(t, -r), pt(u, -r), pt(u, r), pt(t, r), i < 4 ? 0x8a6d32 : 0x849049)
      b.quad(pt(t, 0, r), pt(u, 0, r), pt(u, 0, -r), pt(t, 0, -r), 0x7b783e)
    }
    const colors =
      i < 3
        ? [0x847138, 0x666125, 0x655e36]
        : i < 12
          ? [0x456022, 0x385720, 0x4d7527]
          : [0x789332, 0x70952c, 0x577428, 0x68892e]
    for (const side of [-1, 1])
      for (let j = 0; j < 49; j++) {
        const t = 0.082 + (j + random() * 0.75) * 0.0179
        const width = Math.pow(sin(PI * t), 0.54) * (0.41 + 0.23 * random())
        const spread = width * side * (1 - m * 0.2)
        const lift = width * (0.32 + random() * 0.64) - 0.12 * m,
          twist = 0.1 * (random() - 0.5)
        const lean = 0.14 + 0.46 * t + 0.11 * random()
        const shade = colors[Math.floor(random() * colors.length)]
        const p = pt(t),
          q = pt(t + 0.016)
        const l = pt(t, 0.62 * spread, lift * 0.28 + twist, lean * 0.47)
        const r = pt(t + 0.015, 0.62 * spread, lift * 0.28 + twist + 0.026, lean * 0.47)
        const tip = pt(t, spread, lift, lean)
        const k = b.p.length / 3
        for (const v of [p, q, l, r, tip]) b.point(...v, shade)
        b.idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4)
      }
  }
  const g = b.geometry()
  g.userData.palmLOD = 'near'
  g.name = 'Coconut leaflets'
  g.material = lambert({ vertexColors: true })
  g.material.onBeforeCompile = (s) => {
    s.uniforms.windTime = env.clock
    s.vertexShader =
      'uniform float windTime;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
     #include <begin_vertex>
     float gust=sin(windTime*1.1+dot(instanceMatrix[3].xz,vec2(.08,.12)));
     float bend=smoothstep(.45,5.1,length(position));
     transformed.x+=bend*gust*.16;
     transformed.y+=bend*(.18*gust+.058*sin(windTime*3.3+position.z*2.6));
    `,
      )
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      outgoingLight+=diffuseColor.rgb*vec3(.24,.21,.075);
      #include <opaque_fragment>`,
    )
  }
  return g
}
