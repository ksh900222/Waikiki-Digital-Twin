import { surfacing } from './finishes.js'
import { avenue } from './avenue.js'
import * as T from './three.module.min.js'
import { Batch, rand, pick, mesh, paint, lambert, hypot, PI, cos, sin } from './geometry.js'
import { env } from './environment.js'
import { contains } from './map.js'

function facade(classic, shops, size) {
  return paint(size, size, (c) => {
    c.scale(size / 1024, size / 1024)
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        c.save()
        c.translate(x * 128, y * 128)
        function rect(color, ...args) {
          c.fillStyle = color
          c.fillRect(...args)
        }
        rect('#faf9f1', 0, 0, 128, 128)
        const margin = classic ? 22 : shops ? 4 : 8
        const tint = pick(['#27384a', '#57768a', '#2e404e', '#264453', '#1b313c', '#446881'])
        rect('#505357', margin - 2, 8, 132 - margin * 2, 109)
        rect(tint, margin, 10, 128 - 2 * margin, 104)
        if (rand() < 0.68) {
          rect('rgba(242,234,218,.36)', margin, 10, rand() * 56, 103)
          rect('rgba(242,234,218,.33)', 128 - margin, 10, -rand() * 32, 103)
        }
        rect('#d3dad8', 62, 10, 3, 104)
        rect('#cadae1', margin, 34, 128 - margin * 2, 2)
        if (classic) {
          rect('#fcfbf4', margin - 5, 6, 138 - margin * 2, 5)
          rect('#fcfbf4', margin - 6, 111, 140 - margin * 2, 6)
          rect('#ded9cf', margin, 65, 128 - margin * 2, 4)
        } else if (!shops) {
          rect('rgba(19,46,60,.55)', 0, 69, 128, 48)
          rect('#eae9e1', 0, 72, 128, 4)
          rect('rgba(10,24,34,.46)', 0, 108, 128, 6)
          for (let k = 3; k < 128; k += 9) rect('#c5cbd0', k, 76, 1.6, 38)
          rect('#fcfbf4', 0, 114, 128, 14)
        }
        if (!shops) {
          rect('rgba(35,30,25,.26)', 1, 0, 9, 115)
          rect('rgba(250,246,238,.68)', 0, 0, 5, 117)
        } else {
          rect('rgba(22,27,33,.4)', 0, 5, 128, 105)
          rect('#30424b', 0, 26, 128, 4)
          for (const pos of [15, 105]) rect('rgba(245,195,114,.67)', pos, 38, 6, 3)
          rect('rgba(32,41,49,.45)', 6, 89, 116, 19)
          rect('#ded5c9', 4, 105, 120, 6)
        }
        const shadow = c.createLinearGradient(0, 0, 0, 78)
        shadow.addColorStop(0, 'rgba(20,26,34,.54)')
        shadow.addColorStop(1, 'rgba(20,28,40,0)')
        rect(shadow, 0, 0, 128, 78)
        c.restore()
      }
  })
}

export function buildings(scene, map, kit, assets, profile) {
  const walls = [new Batch(), new Batch(), new Batch()],
    roofs = new Batch()
  const { put } = kit
  for (const b of map.buildings) {
    const { id, p, holes, h, n } = b
    const royal = id === 61759072,
      moana = id === 49427658 && n === 7,
      classic = royal || moana
    const hyatt = id === 49289160
    const x = p.reduce((a, v) => a + v[0], 0) / p.length,
      z = p.reduce((a, v) => a + v[1], 0) / p.length
    const nearby = hypot(x, z) < 490
    const col = royal
      ? 0xffac9e
      : hyatt
        ? 0xe7d2bc
        : moana
          ? 0xfffdf5
          : pick([0xf1ede4, 0xfffaf0, 0xe0e3df, 0xffefd8, 0xeacfb2, 0xfff8ef])
    const trim = royal ? 0xf69c92 : moana ? 0xffffff : col
    const top = h + 2
    const roofRing =
      id === 14905727 && holes.length
        ? [
            ...p.slice(0, 3),
            avenue(-25, -13.5),
            avenue(-25, -23),
            avenue(-4, -23),
            avenue(-4, -13.57),
            ...p.slice(3),
          ]
        : p
    roofs.flat(
      roofRing,
      top,
      classic ? (royal ? 0xc76545 : 0x716961) : pick([0xd4d1c5, 0xbdbfbc, 0xebe7dc]),
      b.roofOpening ? [...holes, b.roofOpening] : holes,
      8,
    )
    for (const ring of [p, ...holes]) {
      for (let i = 0; i < ring.length; i++) {
        if (id === 49427773 && ring === p && (h > 40 ? [1, 2, 3].includes(i) : i === 7 || i === 1)) continue
        // The diagonal wall formerly cut through the display room.
        const showroom = id === 14905727 && ring === p && i === 3 && holes.length
        const [a, c] = showroom ? avenue(5.21, -16.82) : ring[i],
          [u, v] = ring[(i + 1) % ring.length]
        const w = hypot(u - a, v - c)
        if (w < 0.05) continue
        // The market has a recessed arcade instead of a continuous glass wall.
        if (
          id === 14905727 &&
          holes.length &&
          ((ring === p && i === 2) || (ring === holes.at(-1) && i >= 13 && i <= 14))
        )
          continue
        const midX = (a + u) / 2,
          midZ = (c + v) / 2,
          angle = -Math.atan2(v - c, u - a)
        const columns = Math.max(1, Math.round(w / (classic ? 3.25 : 4.1)))
        const bottom = Math.min(6.1, top)
        const open = (map.openGround && id === 49427773 && ring === p && h > 40 && i === 0) ||
          (ring === p && map.openLobbyEdge?.(b, i))
        if (!open)
          walls[2].quad([a, 1.91, c], [u, 1.91, v], [u, bottom, v], [a, bottom, c], col, columns / 8, 0.125)
        if (top > bottom)
          walls[+classic].quad(
            [a, bottom, c],
            [u, bottom, v],
            [u, top, v],
            [a, top, c],
            col,
            columns / 8,
            Math.max(1, n - 1) / 8,
          )
        if (!open && h > 35 && w > 6 && Math.hypot(midX, midZ) < 750) {
          // Vertical piers and recessed window bays break up the skyline.
          const spacing = hyatt ? 1 : 2 + (id % 3)
          for (let k = 0; k < columns; k += spacing) {
            const f = k / columns
            put(
              'box',
              a + (u - a) * f,
              2 + h * 0.5,
              c + (v - c) * f,
              hyatt ? 0.42 : 0.58,
              h,
              1.23,
              trim,
              angle,
            )
          }
          if (hyatt) {
            put('box', midX, top - 1.2, midZ, w + 1, 2.8, 1.7, trim, angle)
            put('box', midX, top + 0.3, midZ, w + 1.15, 0.18, 1.89, 0xfff7e5, angle)
          }
        }
        if (!nearby) continue
        put('box', midX, top + 0.27, midZ, w + 0.22, 0.62, 0.46, trim, angle)
        if (w > 3) {
          put('box', midX, bottom - 0.04, midZ, w + 0.18, 0.34, 1.55, trim, angle)
          if (w > 8 && hypot(midX, midZ) < 510) {
            const sign = contains(p, midX + sin(angle) * 0.4, midZ + cos(angle) * 0.4) ? -1 : 1
            for (let j = 0; j < w / 10; j++) {
              const f = (j + 0.5) / Math.ceil(w / 10)
              map.lighting.lamp(
                a + (u - a) * f + sign * sin(angle) * 0.8,
                5.72,
                c + (v - c) * f + sign * cos(angle) * 0.8,
                8,
              )
            }
          }
          if (!open && w > 6 && hypot(midX, midZ) < 360) {
            for (let j = 0; j < columns; j++) {
              const f = j / columns
              put('box', a + (u - a) * f, 3.99, c + (v - c) * f, 0.48, 4.04, 0.78, trim, angle)
            }
          }
        }
        if (w > 6 && n >= 4 && hypot(midX, midZ) < 380) {
          for (let j = 1; j < n; j++) {
            put(
              'box',
              midX,
              bottom + ((h - 4.1) * j) / (n - 1),
              midZ,
              w + 0.25,
              classic ? 0.22 : 0.18,
              classic ? 0.94 : 1.21,
              trim,
              angle,
            )
          }
          if (hyatt || classic) {
            put('box', a, 2 + h / 2, c, classic ? 0.76 : 1.48, h, classic ? 0.76 : 1.48, trim, angle)
          }
        }
      }
    }
    if (nearby && h > 8 && contains(p, x, z) && !holes.some((r) => contains(r, x, z))) {
      put('box', x, top + 1, z, 6.5, 2, 5, 0xecebe4, 0.72)
      for (let j = 0; j < 5; j++) {
        const xx = x + rand() * 19 - 9,
          zz = z + rand() * 16 - 8
        if (contains(p, xx, zz)) {
          put('box', xx, top + 0.62, zz, 2.3, 1.25, 2.4, 0xc5c6bd, 0.72)
          put('pole', xx, top + 1.32, zz, 1.45, 0.12, 1.45, 0x566365)
        }
      }
    }
  }
  const roof = roofs.add(scene, { map: assets.concrete })
  roof.material.color.setScalar(1.7)
  walls.forEach((b, i) => {
    const m = b.add(scene, { map: facade(i === 1, i === 2, profile.atlas) }).material
    m.onBeforeCompile = (s) => {
      s.uniforms.dayLight = env.light
      s.uniforms.sunset = env.dusk
      s.uniforms.lampPower = env.lamps
      s.vertexShader =
        'varying vec3 facadePos;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n facadePos=position;')
      s.uniforms.skyReflection = { value: assets.sky }
      s.fragmentShader =
        'varying vec3 facadePos; uniform float dayLight,sunset,lampPower;uniform sampler2D skyReflection;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        vec2 pane=floor(vMapUv*8.);
        vec2 offset=floor(facadePos.xz*.01);
        float lit=fract(sin(dot(pane+offset*13.,vec2(43.23,72.86)))*4524.);
        float glass=1.-smoothstep(.21,.50,diffuseColor.r);
        vec3 ray=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
        vec3 cloud=texture2D(skyReflection,vec2(.21+atan(ray.z,ray.x)/6.28318,.51+asin(clamp(ray.y,-1.,1.))/3.14159)).rgb;
        float fresnel=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);

        vec3 reflected=mix(vec3(.031,.06,.077),cloud*vec3(.57,.74,.9),smoothstep(-.15,.35,ray.y));
        reflected=mix(reflected,reflected*vec3(1.3,.75,.58),sunset);
        outgoingLight*=mix(.67,1.,smoothstep(2.,15.,facadePos.y));
        outgoingLight=mix(outgoingLight,reflected,glass*dayLight*(.22+.51*fresnel));
        float lower=1.-smoothstep(4.,7.,facadePos.y);
        vec3 hue=mix(vec3(1.,.48,.16),vec3(1.,.88,.63),fract(lit*33.1));
        float curtains=.16+.84*smoothstep(.05,.52,fract(vMapUv.y*8.));
        // Fixed thresholds per room stagger the evening switch-on and dawn fade.
        float start=.04+.72*fract(lit*53.7);
        float occupied=step(.68-lower*.44,lit)*smoothstep(start,start+.22,lampPower);
        vec2 roomUV=fract(vMapUv*8.);
        float fabric=.82+.18*cos(roomUV.x*94.)*step(.56,fract(lit*7.));
        float shade=1.-.42*length(roomUV-vec2(fract(lit*23.),.68));
        outgoingLight+=hue*occupied*glass*(.075+.46*fract(lit*19.))*curtains*fabric*shade;
        outgoingLight+=vec3(.082,.037,.012)*lampPower*lower;
        #include <opaque_fragment>`,
        )
    }
  })
  // The Moana's pitched roof, sea-facing verandas and central pediment.
  function hip(x, z, length, width, y, rise, angle, col) {
    const roof = new Batch()
    const pos = (a, b, h) => [x + a * cos(angle) - b * sin(angle), y + h, z + a * sin(angle) + b * cos(angle)]
    const l = length / 2,
      d = width / 2
    for (const s of [-1, 1]) {
      roof.quad(pos(-l, d * s, 0), pos(l, d * s, 0), pos(l - d, 0, rise), pos(-l + d, 0, rise), col)
      roof.quad(
        pos(l * s, -d, 0),
        pos(l * s, d, 0),
        pos((l - d) * s, 0, rise),
        pos((l - d) * s, 0, rise),
        col,
      )
    }
    roof.add(scene)
  }
  hip(36, 46, 53, 15, 24.2, 4, 0.776, 0x686c6b)
  hip(2, 30, 48, 14, 24.2, 3, -0.8, 0x747974)
  hip(52, 75, 64, 15, 24.2, 3, -0.8, 0x747974)
  hip(-250, 11, 43, 33, 18.2, 5, -0.15, 0xc6573b)
  hip(-181, -6, 55, 16, 18.1, 4, 1.414, 0xc6573b)
  for (let i = 0; i <= 9; i++) {
    const x = 9 + i * 3.52,
      z = 42 + i * 3.52
    put('pole', x, 8.85, z, 0.56, 13.7, 0.56, 0xfffdf0)
    put('box', x, 15.8, z, 3.85, 0.6, 3.85, 0xffffff, 0.785)
  }
  // The detailed island version has a continuous glazed ballroom here.
  if (!map.royalBeach) {
    const [x, z, h, w, angle, title, bg] = [-245, 36, 6.4, 18, 0.16, 'THE ROYAL HAWAIIAN', '#9b5852']
    const sign = paint(1024, 96, (c, w, h) => {
      c.fillStyle = bg
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#fff2cd'
      c.textAlign = 'center'
      c.font = 'bold 51px Georgia'
      c.fillText(title, w / 2, 65, 960)
    })
    const m = mesh(scene, new T.PlaneGeometry(w, w * 0.094), lambert({ map: sign }), false)
    m.rotation.y = angle
    m.position.set(x, h, z)
  }
}

export function roads(scene, map, kit, assets) {
  const street = new Batch(),
    marks = new Batch(),
    walk = new Batch()
  const { put } = kit
  for (const [w, points, name] of map.roads) {
    const main = name === 'Kalākaua Avenue'
    for (let j = 1; j < points.length; j++) {
      const [x, z] = points[j - 1],
        [a, b] = points[j],
        l = hypot(a - x, b - z)
      if (!l || map.distance(x, z) > -12 || map.distance(a, b) > -12) continue
      const dx = (a - x) / l,
        dz = (b - z) / l
      const at = (t, r, y) => [x + dx * t - dz * r, y, z + dz * t + dx * r]
      function stripe(batch, r, width, y, col, start = -0.1, end = l + 0.1) {
        batch.quad(
          at(start, r - width / 2, y),
          at(start, r + width / 2, y),
          at(end, r + width / 2, y),
          at(end, r - width / 2, y),
          col,
          width / 4,
          (end - start) / 4,
        )
      }
      if (w < 0) {
        for (let t = 0.2; t < l - 0.3; t += 0.92) stripe(marks, 0, 2.78, 2.135, 0xedece3, t, t + 0.48)
      } else if (w < 3) stripe(walk, 0, w, 2.072, 0xededdb)
      else {
        if (w >= 6) stripe(walk, 0, w + (main ? 9 : 4), 2.04, main ? 0xf3dac6 : 0xe8e7df, -1, l + 1)
        stripe(street, 0, w, 2.08 + w * 0.002, 0xbdbdc2, -0.85, l + 0.85)
        if (w >= 8 && !(main && hypot(x, z) < 535)) {
          for (const s of [-1, 1]) {
            stripe(marks, s * (w / 2 - 0.42), 0.14, 2.13, 0xfff6dc)
            if (main || w >= 12) {
              for (let t = 1; t < l - 2; t += 7)
                stripe(marks, s * w * 0.166, 0.145, 2.13, 0xf8f6e9, t, t + 2.55)
            }
          }
          if (!main) stripe(marks, 0, 0.16, 2.13, 0xe8b956)
        }
      }
      if (w >= 8 && hypot(x, z) < 550) {
        for (let t = 7; t < l - 4; t += 22 + rand() * 22) {
          const r = (rand() < 0.5 ? -1 : 1) * (w / 2 - 1.92)
          const [cx, , cz] = at(t, r, 2.1),
            angle = -Math.atan2(dz, dx)
          if (main && hypot(cx, cz) < 515) continue
          if (map.streets.junctions.some(([x, z]) => hypot(cx - x, cz - z) < 5.6)) continue
          if (!map.clearOfRoad(cx, cz, true)) continue
          const heading = name === 'Ala Wai Boulevard' || (r > 0 && !main) ? angle + PI : angle
          put(pick(assets.cars), cx, 2.103, cz, 1, 1, 1, 0xffffff, heading, 0, 0, 95)
          map.lighting.shade(cx, cz, 3, 0.83)
          map.obstruct(cx, cz, 1.03)
          for (const d of [-1.38, 1.38]) map.obstruct(cx + dx * d, cz + dz * d, 1.06)
        }
      }
    }
  }
  const asphalt = surfacing(street, scene, assets, true)
  const surface = asphalt.material.onBeforeCompile
  asphalt.material.onBeforeCompile = (s) => {
    surface(s)
    s.uniforms.sunVector = env.sunDir
    s.uniforms.daylightRoad = env.light
    s.fragmentShader =
      'uniform vec3 sunVector;uniform float daylightRoad;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      // Wider mottling and worn tyre paths over the fine aggregate.
      vec2 p=vMapUv;
      float grit=texture2D(map,p*.193).r;
      float lane=fract(p.x*1.143);
      float track=1.-smoothstep(.032,.144,abs(abs(lane-.5)-.23));
      float roadGlance=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);
      vec3 r=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
      outgoingLight*=.89+.49*grit-.105*track;
      outgoingLight+=daylightRoad*roadGlance*(.018+.056*pow(max(0.,dot(r,sunVector)),9.))*vec3(.84,.94,1.);
      #include <opaque_fragment>`,
      )
  }
  map.lighting.attach(asphalt)
  marks.add(scene, {}, false)
  map.lighting.attach(walk.add(scene, { map: assets.concrete }, false))
}
