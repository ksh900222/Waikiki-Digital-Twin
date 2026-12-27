// Open service kiosk at the Kaʻiulani passage. +Z is the guest side.
// The sales counter, shield and fruit are inside the portal, so they stay
// in the same place when switching from the street to the order queue.
export function kaiFresh({ frame, B, W, h, bounce, till }) {
  const { put, box } = frame()
  const brown = 0x51342e,
    coffee = 0x321d1d,
    white = 0xfff5e0,
    steel = 0xaaa6a2
  const width = W * 2
  const bar = frame(0, -2.09)
  bar.foot(width, 0.855)
  bar.box(0, 0.506, 0, width, 1.012, 0.81, brown)
  bar.put('board', 0, 1.035, 0, width, 0.071, 0.891, 0xcfcac1)
  for (let i = -3; i <= 3; i++) bar.box(i * 0.591, 0.49, 0.414, 0.582, 0.743, 0.018, 0x65483d)
  bar.put('logo', 1.034, 0.584, 0.431, 1.64, 0.491, 0.028, white)
  bar.put('menu', -0.684, 0.535, 0.432, 1.593, 0.692, 0.032, white)
  // Signs and bottle cooler behind the order window.
  put('menu', 0.24, 2.064, B + 0.531, 2.35, 0.695, 0.072, white)
  box(0.24, 2.069, B + 0.482, 2.42, 0.77, 0.041, coffee)
  const work = frame(0, B + 0.415)
  work.foot(width, 0.716)
  work.put('metal', 0, 0.468, 0, width, 0.931, 0.717, steel)
  work.box(0, 0.94, 0, width, 0.06, 0.76, white)
  for (let i = 0; i < 3; i++) {
    const x = 0.753 + i * 0.423
    work.box(x, 1.062, 0, 0.262, 0.206, 0.299, coffee)
    work.put('glass', x, 1.334, 0, 0.235, 0.337, 0.235, white)
    work.put('tube', x, 1.278, 0, 0.189, 0.173, 0.188, [0x692952, 0xe99823, 0xf2d782][i])
    work.box(x, 1.536, 0, 0.253, 0.045, 0.257, coffee)
  }
  const fridge = frame(-1.609, B + 0.474)
  fridge.put('metal', 0, 1.628, -0.196, 0.83, 1.314, 0.104, coffee)
  for (const side of [-1, 1]) {
    fridge.put('metal', side * 0.392, 1.628, 0.034, 0.049, 1.314, 0.58, coffee)
    fridge.box(0, 1.628 + side * 0.618, 0.034, 0.801, 0.076, 0.58, coffee)
    const post = frame(side * 2.023, -2.112)
    post.put('board', 0, 1.859, 0, 0.131, 1.72, 0.416, brown)
  }
  for (let j = 0; j < 4; j++) {
    fridge.box(0, 1.078 + j * 0.284, 0.219, 0.761, 0.035, 0.184, steel)
    for (let i = -2; i <= 2; i++)
      fridge.put(
        'tube',
        i * 0.14,
        1.21 + j * 0.284,
        0.218,
        0.094,
        0.216,
        0.095,
        [0x9ecece, 0xe0af4b, 0xf2934a, 0x9c4649][j],
      )
  }
  fridge.put('glass', 0, 1.636, 0.324, 0.749, 1.147, 0.02, white)
  till(-1.349, -2.109, 1.069)
  // Cup stacks and water bottles to the left of the fruit.
  for (let j = 0; j < 3; j++) {
    const x = -1.864 + j * 0.138
    put('tube', x, 1.245, -1.954, 0.111, 0.35, 0.111, white)
    for (let i = 0; i < 8; i++) put('tube', x, 1.299 + i * 0.016, -1.954, 0.12, 0.006, 0.12, 0xd9b884)
  }
  for (let i = 0; i < 6; i++) {
    const x = -0.914 + i * 0.129
    put('tube', x, 1.19, -2.052, 0.098, 0.229, 0.098, 0xbddde2)
    put('tube', x, 1.194, -2.052, 0.1, 0.084, 0.1, 0x4e9dad)
    put('tube', x, 1.321, -2.052, 0.062, 0.036, 0.062, white)
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.429 + i * 0.312,
      z = -2.027
    put('rind', x, 1.282, z, 0.251, 0.424, 0.25, i === 1 ? 0xbb8436 : 0xba9447)
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5
      put(
        'oval',
        x + 0.071 * Math.sin(a),
        1.55 + 0.036 * (j % 3),
        z + 0.071 * Math.cos(a),
        0.052,
        0.303,
        0.076,
        j % 2 ? 0x607134 : 0x315734,
        0,
        0.453,
        a,
      )
    }
  }
  // Acrylic guard occupies only the right part of the counter.
  put('glass', 0.823, 1.475, -1.733, 2.353, 0.796, 0.02, white)
  for (const x of [-0.354, 2]) put('metal', x, 1.475, -1.73, 0.024, 0.82, 0.024, steel)
  for (let i = 0; i < 4; i++) {
    const x = 0.017 + i * 0.479
    put('tube', x, 1.122, -1.915, 0.212, 0.103, 0.212, white)
    put('oval', x, 1.178, -1.915, 0.193, 0.063, 0.197, 0x693347)
    for (let j = 0; j < 7; j++)
      put(
        'oval',
        x + 0.066 * Math.cos(j),
        1.214,
        -1.915 + 0.066 * Math.sin(j),
        0.054,
        0.031,
        0.052,
        [0xffdd86, 0xc03b39, 0x443a59][j % 3],
      )
  }
  for (const x of [-1.3, 1.3]) {
    put('spot', x, h - 0.041, -1.835, 0.147, 0.032, 0.148, white)
    bounce(x, h - 0.215, -1.873, 0.816)
  }
}

// Paint only the kiosk's lettering and illustrated menu strips in the
// existing sign atlas. The bottom half is reserved for fixture shadows.
export function freshSigns(ctx) {
  ctx.fillStyle = '#fff7e3'
  ctx.fillRect(0, 0, 512, 256)
  ctx.font = '900 84px system-ui'
  ctx.fillStyle = '#147997'
  ctx.fillText('KAI', 116, 49, 193)
  ctx.font = '900 52px system-ui'
  for (const [i, c] of ['#bd802a', '#318d62', '#d57734', '#a53768', '#493473'].entries()) {
    ctx.fillStyle = c
    ctx.fillText('FRESH'[i], 250 + i * 51, 58, 47)
  }
  for (const [j, title] of ['AÇAÍ BOWL', 'SMOOTHIES', 'COFFEE'].entries()) {
    const x = 86 + j * 170
    ctx.fillStyle = ['#fff4c4', '#fce9b9', '#c1c9ff'][j]
    ctx.fillRect(j * 170, 96, 170, 160)
    ctx.fillStyle = '#402d32'
    ctx.font = 'bold 18px system-ui'
    ctx.fillText(title, x, 116)
    for (const [i, text] of [
      ['Banana', 'Papaya', 'Berry'],
      ['Pineapple', 'Mango', 'Coconut'],
      ['Latte', 'Mocha', 'Iced'],
    ][j].entries()) {
      const y = 149 + 39 * i
      ctx.font = 'bold 15px system-ui'
      ctx.fillText(text, x + 16, y, 107)
      ctx.fillStyle = ['#d48b2b', '#902e59', '#ac4d34'][i]
      ctx.fillRect(x - 66, y - 10, 25, 18)
      for (let t = 0; t < 3; t++) {
        ctx.fillStyle = ['#507f2f', '#f7cf4c', '#d93828'][t]
        ctx.fillRect(x - 65 + t * 8, y - 12 + (t % 2) * 4, 7, 8)
      }
      ctx.fillStyle = '#523939'
      ctx.fillRect(x - 66, y + 16, 136, 1)
    }
  }
}
