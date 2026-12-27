import { finishes } from './finishes.js'
import { windows } from './windows.js'
import * as T from './three.module.min.js'
import { Batch, cos, sin, PI, rand, pick, texture } from './geometry.js'
import { env } from './environment.js'
import { avenue, angle } from './avenue.js'

export function workshop(scene, map, kit, assets, profile) {
  const styles = finishes(assets)
  const reflections = windows(scene, profile),
    clear = new Batch()
  const glass = new Batch(),
    signs = new Batch(),
    stone = new Batch(),
    wood = new Batch()
  const atlas = document.createElement('canvas')
  const scale = profile.name === 'phone' ? 0.5 : 1
  const columns = assets.signColumns || 6,
    atlasWidth = columns * 340 + 8
  atlas.width = atlasWidth * scale
  atlas.height = 4096 * scale
  const ctx = atlas.getContext('2d')
  ctx.scale(scale, scale)
  const labels = new Map()
  // Cache repeated street signs.
  function label(text, bg, fg, font) {
    const key = typeof text === 'function' ? text : [text, bg, fg, font].join('/')
    if (labels.has(key)) return labels.get(key)
    const i = labels.size
    // Pack the detailed district into 78 rows without growing the phone texture.
    const h = assets.signColumns ? 52 : 60,
      w = 340,
      left = (i % columns) * w,
      top = Math.floor(i / columns) * h
    if (top + h > 4096) throw Error('Sign atlas exhausted')
    ctx.fillStyle = bg
    ctx.fillRect(left, top, w, h)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = font.replace('SIZE', '37px')
    ctx.shadowColor = 'rgba(0,0,0,.68)'
    ctx.shadowBlur = scale * 2.5
    ctx.shadowOffsetY = scale * 2
    if (typeof text === 'function') {
      // Repeated illustrated signs share a single atlas cell.
      ctx.save()
      ctx.translate(left, top)
      ctx.beginPath()
      ctx.rect(0, 0, w, h)
      ctx.clip()
      ctx.shadowBlur = ctx.shadowOffsetY = 0
      text(ctx, w, h)
      ctx.restore()
    } else ctx.fillText(text, left + w / 2, top + h * 0.545, w * 0.91)
    ctx.shadowBlur = ctx.shadowOffsetY = 0
    const rect = [(left + 2) / atlasWidth, 1 - (top + h - 2) / 4096, (w - 4) / atlasWidth, (h - 4) / 4096]
    labels.set(key, rect)
    return rect
  }
  function panel(batch, points, [u, v, w, h]) {
    const i = batch.p.length / 3
    for (const [k, a, b] of [
      [0, 0, 0],
      [1, 1, 0],
      [2, 1, 1],
      [3, 0, 1],
    ])
      batch.point(...points[k], 0xffffff, u + a * w, v + b * h)
    batch.idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  let signUV
  function frame(x, z, a) {
    const pos = (u, y, v) => [x + u * cos(a) + v * sin(a), y, z - u * sin(a) + v * cos(a)]
    const at = (u, v) => {
      const [xx, , zz] = pos(u, 0, v)
      return [xx, zz]
    }
    const solid = (shape, u, y, v, w, h, d, col, tilt = 0, roll = 0, turn = 0, range = 0) =>
      kit.put(styles[shape] || shape, ...pos(u, y, v), w, h, d, col, a + turn, tilt, roll, range)
    const box = (...args) => solid('box', ...args)
    const pole = (u, y, v, r, h, col) => solid('pole', u, y, v, r, h, r, col)
    const beam = (from, to, r, col, shape = 'pole') => kit.beam(pos(...from), pos(...to), r, col, shape)
    const rect = (u, y, v, w, h) => [
      pos(u - w / 2, y - h / 2, v),
      pos(u + w / 2, y - h / 2, v),
      pos(u + w / 2, y + h / 2, v),
      pos(u - w / 2, y + h / 2, v),
    ]
    function sign(
      u,
      y,
      v,
      w,
      h,
      text,
      bg = '#223b38',
      fg = '#fff3da',
      font = 'bold SIZE Georgia',
      start = 0,
      end = 1,
    ) {
      const [s, t, du, dv] = label(text, bg, fg, font)
      panel(signs, rect(u, y, v, w, h), [s + start * du, t, du * (end - start), dv])
    }
    // A shared opening can switch tenants without rebuilding the street.
    function variantSign(u, y, v, w, h, variants) {
      const cells = variants.map((args) => label(...args))
      const index = signs.p.length / 3
      panel(signs, rect(u, y, v, w, h), cells[0])
      return (i) => {
        const [s, t, ds, dt] = cells[i]
        signUV.set([s, t, s + ds, t, s + ds, t + dt, s, t + dt], index * 2)
        signUV.needsUpdate = true
      }
    }
    function pane(u, y, v, w, h) {
      reflections.add(pos(u, y, v), a, w)
      clear.quad(...rect(u, y, v, w, h), 0xffffff)
    }
    function room(u, y, v, w, h, name, tile, glass = 0.024, trim) {
      profile.showrooms.open({ pos, box, pane }, u, y, v, w, h, name, tile, glass, trim)
    }
    function display(u, y, v, w, h, tile, name = '', gap = 0.024) {
      if (profile.showrooms && w > 1.8 && h > 1.8) return room(u, y, v, w, h, name, tile, gap)
      reflections.add(pos(u, y, v), a, w)
      panel(glass, rect(u, y, v, w, h), [
        (tile % 2) * 0.5 + 0.004,
        1 - (1 + Math.floor(tile / 2)) / 3 + 0.006,
        0.492,
        0.322,
      ])
    }
    function cladding(u, y, v, w, h, timber = false) {
      const b = timber ? wood : stone
      b.quad(...rect(u, y, v, w, h), 0xffffff, w / 3, h / 3)
    }
    function sub(u, v, turn = 0) {
      return frame(...at(u, v), a + turn)
    }
    const block = (u, v, r) => map.obstruct(...at(u, v), r)
    const shade = (u, v, r, alpha) => map.lighting.shade(...at(u, v), r, alpha)
    const lamp = (u, y, v, r) => map.lighting.lamp(...pos(u, y, v), r)
    const plant = (...args) => assets.plant({ solid }, ...args)
    return {
      projected: Boolean(profile.showrooms),
      room,
      pane,
      plant,
      at,
      pos,
      sub,
      box,
      pole,
      beam,
      solid,
      sign,
      variantSign,
      display,
      cladding,
      block,
      shade,
      lamp,
    }
  }
  const strip = (u, v, reverse = false) => frame(...avenue(u, v), angle + (reverse ? PI : 0))
  function shop(f, width, title, tile, height = 4.1, style = 0) {
    const { box, sign, display, cladding, beam, shade, lamp } = f
    const h = height - 0.23,
      w = width - 0.24,
      y = 2.23
    const trim = [0x383734, 0xe2c28c, 0xf1eee3, 0x77462b, 0x22433e, 0xc8d0cb][tile] || 0x444b4e
    const bg = ['#252627', '#254539', '#414745', '#6a3e28', '#194042', '#1e4264'][tile] || '#46433e'
    const cream = style === 1 ? '#ded2be' : bg
    const face = style === 1 ? '#28251f' : '#fff3d9'
    box(0, y + h / 2, 0.17, width, h, 0.32, 0x373b3c)
    if (tile >= 0) display(0, y + (h - 0.73) / 2, 0.345, w, h - 0.73, tile, title)
    else cladding(0, y + h / 2, 0.345, w, h)
    for (const side of [-1, 1]) {
      box((side * w) / 2, y + h / 2, 0.42, 0.29, h, 0.46, style === 1 ? 0xede3d2 : 0xd7c7ab)
      box((side * w) / 2, y + 0.17, 0.46, 0.33, 0.34, 0.51, 0x82796b)
      box(side * 1.02, y + (h - 0.73) / 2, 0.48, 0.085, h - 0.73, 0.14, trim)
      box(side * 0.048, y + 1.21, 0.51, 0.055, 2.42, 0.11, trim)
      beam([side * 0.17, y + 0.85, 0.643], [side * 0.17, y + 1.48, 0.643], 0.039, 0xd9cba8)
      if (w > 7.4) box(side * w * 0.32, y + (h - 0.73) / 2, 0.44, 0.061, h - 0.73, 0.118, trim)
    }
    if (tile < 0) {
      box(0, y + 1.22, 0.39, 2.1, 2.44, 0.086, 0x23333a)
      for (let k = 0; k < 6; k++) box(0, y + 0.22 + k * 0.39, 0.45, 1.98, 0.025, 0.08, trim)
    }
    box(0, y + 0.085, 0.46, w, 0.16, 0.24, trim)
    box(0, y + 2.43, 0.49, 2.12, 0.095, 0.13, trim)
    box(0, y + h - 0.38, 0.46, w, 0.78, 0.35, style === 1 ? 0xe0d7c5 : Number('0x' + bg.slice(1)))
    box(0, y + h - 0.775, 0.495, w, 0.069, 0.44, trim)
    if (title)
      sign(
        0,
        y + h - 0.38,
        0.648,
        Math.min(w - 0.12, Math.max(3, title.length * 0.335 + 0.8)),
        0.665,
        title === 'ABC' ? 'ABC STORES' : title,
        cream,
        face,
        tile === 0 || tile === 4 ? 'bold SIZE Arial' : 'bold SIZE Georgia',
      )
    shade(0, 0.3, w * 0.65, 0.43)
    if (style === 2) {
      const col = pick([0x294a41, 0x8a3d2b, 0x224561, 0x957154])
      box(0, y + h - 0.72, 1.09, w, 0.095, 1.56, col, 0.27)
      box(0, y + h - 1, 1.84, w, 0.26, 0.069, col)
      for (const side of [-1, 1])
        beam(
          [side * (w / 2 - 0.17), y + h - 1.28, 0.54],
          [side * (w / 2 - 0.17), y + h - 0.946, 1.8],
          0.04,
          trim,
        )
    }
    if (title) lamp(0, y + h - 0.84, 0.84, 6)
  }
  function finish() {
    const showroom = clear.add(scene, { transparent: true, depthWrite: false }, false)
    showroom.name = 'Showroom glass'
    showroom.userData.pane = showroom.userData.skipMirror = true
    const glassMesh = glass.add(scene, { map: assets.shops }, false)
    glassMesh.userData.pane = true
    const signMesh = signs.add(scene, { map: texture(new T.CanvasTexture(atlas)) }, false)
    signUV = signMesh.geometry.attributes.uv
    for (const m of [
      glassMesh,
      signMesh,
      stone.add(scene, { map: assets.stone, normalMap: assets.stoneNormal }),
      wood.add(scene, { map: assets.wood, normalMap: assets.woodNormal }),
    ])
      m.userData.skipMirror = true
    for (const [m, window] of [
      [showroom, true],
      [glassMesh, true],
      [signMesh, false],
    ]) {
      m.material.customProgramCacheKey = () => (m === showroom ? 'clear-glass' : window ? 'shops' : 'signage')
      m.material.onBeforeCompile = (s) => {
        s.uniforms.lightLevel = env.light
        s.uniforms.solar = env.sunDir
        s.uniforms.shopGlass = profile.showrooms?.controls.glass || { value: 1 }
        s.uniforms.clouds = { value: assets.sky }
        s.fragmentShader =
          'uniform float lightLevel; uniform vec3 solar; uniform float shopGlass; uniform sampler2D clouds;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            (window
              ? `
          vec3 ray=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
          vec3 sky=texture2D(clouds,vec2(.21+atan(ray.z,ray.x)/6.28318,.51+asin(clamp(ray.y,-1.,1.))/3.14159)).rgb;
          vec3 reflection=mix(vec3(.043,.072,.075),sky,smoothstep(-.08,.46,ray.y));
          // STREET REFLECTION
          float grazing=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
          ${
            m === showroom
              ? profile.showrooms
                ? `
          float cosine=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
          // Schlick response for two glass-air boundaries and a grazing sun glint.
          float fresnel=.042+.958*pow(1.-cosine,5.);
          float reflected=2.*fresnel/(1.+fresnel);
          float sunDisk=pow(max(0.,dot(normalize(ray),solar)),650.);
          outgoingLight=reflection*(.8+.26*lightLevel)+vec3(1.,.84,.53)*sunDisk*lightLevel*3.4;
          diffuseColor.a=shopGlass*min(.94,reflected+.105*lightLevel+.21*sunDisk*lightLevel);
          `
                : 'outgoingLight=reflection*lightLevel;diffuseColor.a=.15+.49*grazing;'
              : 'outgoingLight=mix(diffuseColor.rgb*(.56-.29*lightLevel)+outgoingLight*.14,reflection,(.26+.63*grazing)*lightLevel);'
          }
        `
              : `
          outgoingLight+=diffuseColor.rgb*(.79-.53*lightLevel);
        `) + '\n#include <opaque_fragment>',
          )
        if (window) reflections.shader(s)
      }
    }
    return reflections.update
  }
  return { frame, strip, shop, finish, sedan: assets.sedan }
}
