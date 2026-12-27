import { arcPrint, poke, art as tabora } from './beachArc.js'
import { mahina, subway, letteringInside } from './kaiolu.js'
import { arcadePrint, coffeeShop, lewersShop } from './arcadeShops.js'
import { mac } from './kuhio2229.js'
import { aloh } from './cooper.js'
import { lauLabels, lauKeys, ramp } from './lauulaDrive.js'
import { passageViews, passageLabels } from './seaside325.js'
import { bario, noodle, stixSigns, stixFloor } from './stix.js'
import { han } from './han.js'
import { rivals, sportsScreens } from './malia.js'
import { gyu, yakinikuMenus } from './gyu.js'
import { wave, meet, kahuna, hale, barAtlas, kuhioBarViews } from './kuhioBars.js'
import { mosa, iceLabels } from './lauulaIce.js'
import { desi, leo, plazaSigns } from './seasideFood.js'
import { harumi, scrolls } from './royalDining.js'
import { avenueViews, avenueAtlas } from './royal345.js'
import { royalViews, royalSigns } from './royal353.js'
import { honolua, courtAtlas } from './banyanCourt.js'
import { aroma, aromaAtlas } from './beachcomber.js'
import { saratogaAtlas, saratogaViews } from './saratoga.js'
import { walkAtlas, walkViews as walk280Views } from './walk280.js'
import { northCanvas, northViews } from './beachWalkNorth.js'
import { islandBurger, islandBoard } from './bigIsland.js'
import { seasideLabels, seasideViews } from './seaside333.js'
import { laneLabels, laneViews } from './royalLane.js'
import { hys } from './hys.js'
import { ululani, iceAtlas } from './ululani.js'
import { hallViews, hallAtlas } from './foodHall.js'
import { grind, grindPrint } from './kuhioBreakfast.js'
import { uplift, upliftAtlas } from './kaiulani209.js'
import { greek, wash, paradiseLabels } from './paradise.js'
import { sunGrill, sunSigns } from './sunGrill.js'
import { lunchSites, plateMenu } from './plateLunch.js'
import { coffeeMenu, coffeePlans } from './islandCoffee.js'
import { kingsAtlas } from './kings.js'
import { beachGrill, grillSigns } from './kuhioGrill.js'
import { freshSigns } from './kaiFresh.js'
import * as T from '../three.module.min.js'
import { pouch, packetLabels, giftWrap } from './packages.js'
import { env } from '../environment.js'

const box = new T.BoxGeometry()
// A pinched crown, shallow brim and recessed top share one instanced mesh.
const panama = new T.LatheGeometry(
  [[0,-.48],[.35,-.48],[.497,-.42],[.5,-.366],[.324,-.394],[.287,.33],[.224,.465],[.149,.337],[0,.275]].map(([x,y]) => new T.Vector2(x,y)), 18)
const quartz = new T.LatheGeometry(
  [[0,-.5],[.48,-.5],[.5,.197],[0,.5]].map(([x,y]) => new T.Vector2(x,y)), 6).toNonIndexed()
quartz.computeVertexNormals()
const deckTube = new T.CylinderGeometry(0.5, 0.5, 1, 9)
const tube = new T.CylinderGeometry(0.5, 0.5, 1, 14)
const oval = new T.SphereGeometry(0.5, 10, 7)
const cone = new T.CylinderGeometry(0.31, 0.5, 1, 16)
// Keep the corner normals continuous and reuse the mesh across all upholstery.
const upholstery = new T.BoxGeometry(1, 1, 1, 3, 3, 3)
const inset = new T.Vector3(),
  normal = new T.Vector3()
for (let i = 0; i < upholstery.attributes.position.count; i++) {
  const p = upholstery.attributes.position
  normal.fromBufferAttribute(p, i)
  inset.copy(normal).clampScalar(-0.36, 0.36)
  normal.sub(inset).normalize()
  upholstery.attributes.normal.setXYZ(i, normal.x, normal.y, normal.z)
  inset.addScaledVector(normal, 0.14)
  p.setXYZ(i, inset.x, inset.y, inset.z)
}
// Narrow hanging garments with gathered shoulders and a rippled hem.
const drape = new T.BoxGeometry(1, 1, 1, 1, 2, 6)
const fabricPos = drape.attributes.position
for (let i = 0; i < fabricPos.count; i++) {
  const x = fabricPos.getX(i), y = fabricPos.getY(i), z = fabricPos.getZ(i)
  const fold = Math.sin(z * 18 + y * 0.6)
  fabricPos.setXYZ(i, x * (0.75 - y * 0.18) + fold * 0.115,
    y - (y > 0.4 ? Math.abs(z) * 0.22 : 0.016 * fold), z * (1 - y * 0.14))
}
drape.computeVertexNormals()
const swimRing = new T.TorusGeometry(0.373, 0.127, 8, 24)
const loop = new T.TorusGeometry(0.466, 0.034, 5, 20)
const ring = new T.TorusGeometry(0.46, 0.04, 3, 12)
const pastry = new T.TorusGeometry(0.329, 0.171, 6, 12)
// A creased blade with four faces for the planted wall.
const frond = new T.BufferGeometry()
frond.setAttribute(
  'position',
  new T.Float32BufferAttribute([0, -0.5, 0, -0.5, -0.09, 0, 0, 0, 0.5, 0, 0.5, 0, 0.5, -0.09, 0], 3),
)
frond.setAttribute('uv', new T.Float32BufferAttribute([0.5, 0, 0, 0.41, 0.5, 0.5, 0.5, 1, 1, 0.41], 2))
frond.setIndex([0, 2, 1, 1, 2, 3, 3, 2, 4, 4, 2, 0])
frond.computeVertexNormals()
const gem = new T.IcosahedronGeometry(0.5)
const colors = new Map()
const sides = [-1, 1]

// One batch per primitive, in tenant-local metres. A small procedural atlas
// holds the lettering and the floor occlusion mask, never a view of the room.
export function components(room, assets, dining) {
  const {
    w: opening,
    h,
    n,
    side,
    name,
    spec: { width: w, depth: d, accent, dark, pale, type },
  } = room
  const scene = new T.Scene()
  const groups = new Map()
  const obstacles = (room.obstacles = [])
  const ink = 0x282629,
    gold = 0xd4ad6e,
    white = 0xf9f2e7,
    wood = 0xa16139
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, 512, 512)
  ctx.fillStyle = '#' + accent.toString(16).padStart(6, '0')
  ctx.fillRect(0, 0, 512, 96)
  ctx.fillStyle = '#282425'
  ctx.fillRect(0, 96, 512, 160)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff5de'
  ctx.font = 'bold 48px system-ui'
  ctx.fillText(
    name === 'SEIKO' ? 'Grand Seiko' : name === 'Island Slippery' ? 'ISLAND SLIPPER' : name || 'W A I K Ī K Ī',
    256,
    45,
    470,
  )
  if (name === "Luigi's Pizza" || name === 'Dukes Lane Market & Eatery') {
    const pizza = name === "Luigi's Pizza"
    ctx.fillStyle = pizza ? '#fff4d6' : '#211f1c'
    ctx.fillRect(0, 0, 512, 96)
    ctx.font = pizza ? 'italic bold 64px Georgia' : '60px system-ui'
    ctx.fillStyle = pizza ? '#543624' : '#ffe3be'
    ctx.fillText(pizza ? 'Luigi’s' : 'M A R K E T', pizza ? 131 : 256, 48, pizza ? 214 : 460)
    if (pizza) {
      ctx.fillStyle = '#af252c'
      ctx.font = 'bold 61px system-ui'
      ctx.fillText('PIZZA', 361, 49, 227)
    }
  }
  const branchMenu = {
    'Musubi Cafe Iyasume Monarch': ['MUSUBI', 'BENTO', 'ROLLS'],
    'Holoholo Café & Market': ['COFFEE', 'MARKET', 'DELI'],
    Mikawon: ['BBQ', 'CHICKEN', 'SOUPS'],
    'Musubi & Bento IYASUME': ['MUSUBI', 'BENTO', 'TEA'],
    'Musubi Cafe Iyasume': ['MUSUBI', 'ROLLS', 'DRINKS'],
    Jamba: ['SMOOTHIES', 'JUICE', 'BOWLS'],
    'Slice of Waikiki': ['PIZZA', 'WINGS', 'DRINKS'],
    'Slice of Waikiki Pizza': ['BY THE SLICE', 'WHOLE PIES', 'SODA'],
    'Il Gelato Hawaii': ['GELATO', 'SORBETTO', 'ACAI'],
    'Lahaina Shave Ice': ['SHAVE ICE', 'FLAVORS', 'TOPPINGS'],
    'Nalu Health Bar': ['AÇAÍ BOWLS', 'SMOOTHIES', 'SANDWICHES'],
    'Il Gelato': ['GELATO', 'AFFOGATO', 'COFFEE'],
    'Waffle and Berry': ['WAFFLES', 'BOWLS', 'TOPPINGS'],
    'Seoul Tofu House': ['SOONDUBU', 'BBQ', 'COMBOS'],
    "Luigi's Pizza": ['PIZZA', 'SLICES', 'DRINKS'],
    'Dean & Deluca': ['BAKERY', 'DELI', 'COFFEE'],
    'Alo Cafe': ['AÇAÍ BOWLS', 'SMOOTHIES', 'COFFEE'],
    EbiNomi: ['SHRIMP', 'CURRY', 'PLATES'],
    'SATO SEAFOOD': ['POKE', 'DONBURI', 'SEAFOOD'],
    'Donut King': ['GLAZED', 'FILLED', 'COFFEE'],
    'KONO’S NORTHSHORE': ['BOMBERS', 'PORK', 'SHAKES'],
    'Surf N Turf Tacos': ['TACOS', 'BURRITOS', 'BOWLS'],
  }[name]
  const menu =
    branchMenu ??
    (name === 'Banán'
      ? ['BANANA', 'AÇAÍ', 'TOPPINGS']
      : {
          juice: ['AÇAÍ BOWL', 'SMOOTHIES', 'KONA COFFEE'],
          gelato: ['ICE CREAM', 'SUNDAES', 'SHAKES'],
          coffee: ['ESPRESSO', 'KONA BLEND', 'COLD BREW'],
          sushi: ['SUSHI', 'TEMPURA', 'SAKE'],
          bar: ['ON TAP', 'COCKTAILS', 'WINE'],
          grill: ['SPECIALS', 'SIDES', 'DRINKS'],
        }[type] || ['HOUSE', 'FAVORITES', 'SPECIALS'])
  for (let i = 0; i < 3; i++) {
    const x = 90 + i * 166
    ctx.fillStyle = '#ffc877'
    ctx.font = 'bold 17px system-ui'
    ctx.fillText(menu[i], x, 121, 138)
    for (let j = 0; j < 5; j++) {
      ctx.fillStyle = '#ffefd9'
      ctx.fillRect(x - 66, 145 + j * 20, 72 + 23 * Math.sin(j * 2 + i), 4)
      ctx.fillRect(x + 48, 145 + j * 20, 17, 4)
    }
  }
  // Descriptive sample menus, painted into the existing sign atlas.
  const board = {
    'Musubi Cafe Iyasume Monarch': ['Egg / Bacon', 'Fish / Chicken', 'Shrimp / Salmon'],
    'Holoholo Café & Market': ['Latte / Espresso', 'Snacks / Drinks', 'Salads / Sandwiches'],
    Mikawon: ['Kalbi / Bulgogi', 'Original / Garlic', 'Tofu / Kimchi'],
    'Musubi & Bento IYASUME': ['Egg / Teriyaki', 'Salmon / Chicken', 'Hot / Cold'],
    'Musubi Cafe Iyasume': ['Salmon / Tuna', 'Egg / Shrimp', 'Tea / Juice'],
    Jamba: ['Mango / Berry', 'Orange / Apple', 'Acai / Granola'],
    'Slice of Waikiki': ['Cheese / Pepperoni', 'Chicken / Buffalo', 'Soda / Water'],
    'Slice of Waikiki Pizza': ['Cheese / Sausage', 'Classic / Veggie', 'Cola / Water'],
    'Il Gelato Hawaii': ['Chocolate / Vanilla', 'Mango / Lemon', 'Berry / Banana'],
    'Lahaina Shave Ice': ['SHAVE ICE', 'FLAVORS', 'TOPPINGS'],
    'Il Gelato': ['Pistachio / Vanilla', 'Espresso / Gelato', 'Latte / Mocha'],
    'Waffle and Berry': ['Classic / Banana', 'Acai / Berry', 'Coconut / Honey'],
  }[name]
  if (/^ABC Stores (17|35|52)$/.test(name)) {
    ctx.fillStyle = '#153565'
    ctx.fillRect(0, 0, 512, 96)
    ctx.font = 'bold 64px Arial'
    ctx.fillStyle = '#fff'
    ctx.fillText('ABC STORES', 256, 48, 467)
    for (const [i, label] of ['ISLAND', 'ALOHA', 'FRESH'].entries()) {
      const x = 86 + i * 170
      ctx.fillStyle = ['#326669', '#9a562c', '#386173'][i]
      ctx.fillRect(x - 84, 96, 167, 160)
      ctx.fillStyle = '#ffdf96'
      ctx.font = 'bold 33px Georgia'
      ctx.fillText(label, x, 157, 144)
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 20px Arial'
      ctx.fillText(['SNACKS', 'GIFTS', 'DRINKS'][i], x, 203, 140)
    }
  }
  if (name === 'Hoku Wireless') {
    ctx.fillStyle = '#faf0d9'
    ctx.fillRect(0, 96, 512, 160)
    ctx.font = 'bold 88px Arial'
    ctx.fillStyle = '#ba2730'
    ctx.fillText('SIM CARD', 256, 174, 473)
  }
  if (Object.hasOwn(coffeePlans, name)) coffeeMenu(ctx)
  if (Object.hasOwn(lunchSites, name)) plateMenu(ctx, name)
  if (name === harumi) scrolls(ctx)
  if (name === grind) grindPrint(ctx)
  if (name === uplift) upliftAtlas(ctx)
  if (name === greek || name === wash) paradiseLabels(ctx, name)
  if (name === aloh) {
    ctx.fillStyle = '#543326'
    ctx.fillRect(0, 0, 512, 96)
    ctx.fillStyle = '#ffdfaa'
    ctx.font = 'italic 54px Georgia'
    ctx.fillText('So much Aloha', 256, 47, 462)
  }
  if (Object.hasOwn(lauKeys, name)) lauLabels(ctx, name)
  if (Object.hasOwn(passageViews, name)) passageLabels(ctx)
  if (name === bario || name === noodle) stixSigns(ctx)
  if (name === sunGrill) sunSigns(ctx)
  if (Object.hasOwn(royalViews, name)) royalSigns(ctx, name)
  if (name === beachGrill || name === mac) grillSigns(ctx)
  if (name === 'Kai Fresh') freshSigns(ctx)
  if (board) {
    ctx.fillStyle = '#282425'
    ctx.fillRect(0, 134, 512, 122)
    ctx.font = '18px system-ui'
    board.forEach((line, i) => {
      ctx.fillStyle = '#fff5de'
      line.split(' / ').forEach((word, row) => ctx.fillText(word, 90 + i * 166, 166 + row * 37, 142))
      ctx.fillStyle = '#c5a075'
      ctx.fillRect(41 + i * 166, 233, 98, 2)
    })
  }
  if (name === 'Donut King' || name === 'KONO’S NORTHSHORE') {
    const chalk = name === 'KONO’S NORTHSHORE'
    ctx.fillStyle = chalk ? '#232222' : '#d4edff'
    ctx.fillRect(0, 96, 512, 160)
    const columns = chalk
      ? [
          ['BOMBERS', 'Breakfast', 'Eggs', 'Bacon'],
          ['KALUA PORK', 'Plates', 'Sandwiches', 'Bowls'],
          ['SHAKES', 'Chocolate', 'Vanilla', 'Strawberry'],
        ]
      : [
          ['DONUTS', 'Glazed', 'Chocolate', 'Maple'],
          ['FILLED', 'Cream', 'Custard', 'Jelly'],
          ['DRINKS', 'Coffee', 'Tea', 'Milk'],
        ]
    for (const [i, column] of columns.entries())
      for (const [j, line] of column.entries()) {
        ctx.fillStyle = chalk
          ? j
            ? '#fff4e5'
            : ['#ffd575', '#85eee3', '#ff9c97'][i]
          : j
            ? '#24212f'
            : '#8a2546'
        ctx.font = j ? '19px system-ui' : 'bold 22px system-ui'
        ctx.fillText(line, 88 + 168 * i, 124 + j * 33, 149)
      }
  }
  if (name === 'Surf N Turf Tacos') {
    ctx.fillStyle = '#322922'
    ctx.fillRect(0, 0, 512, 96)
    ctx.fillStyle = '#fff7df'
    ctx.font = 'bold 64px Georgia'
    ctx.fillText('ORDER HERE', 256, 49, 453)
  }
  if (name === 'ROLEX') {
    ctx.fillStyle = '#19321c'
    ctx.fillRect(0, 0, 512, 96)
    ctx.fillStyle = '#ffe7a8'
    ctx.font = 'bold 82px Georgia'
    ctx.fillText('R O L E X', 256, 50, 482)
  }
  if (name === 'H&M') {
    ctx.fillStyle = '#354352'
    ctx.fillRect(0, 0, 512, 96)
    ctx.fillStyle = '#b3edff'
    ctx.font = 'italic 63px Georgia'
    ctx.fillText('H&M Honolulu', 256, 48, 460)
    ctx.fillStyle = '#ad1721'
    ctx.fillRect(0, 96, 512, 160)
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 64px system-ui'
    ctx.fillText(room.lift ? 'MEN' : 'WOMEN', 256, 176)
  }
  if (name === 'TUDOR') {
    ctx.fillStyle = '#e3e1df'
    ctx.fillRect(0, 0, 512, 96)
    ctx.fillStyle = '#27222b'
    ctx.font = 'bold 95px Georgia'
    ctx.fillText(name, 256, 52)
    ctx.fillStyle = '#921228'
    ctx.fillRect(0, 96, 512, 160)
    ctx.fillStyle = '#fff'
    ctx.font = '900 68px system-ui'
    ctx.fillText('BORN TO', 256, 142)
    ctx.font = '900 92px system-ui'
    ctx.fillText('DARE', 256, 212)
  }
  if (room.lift && name !== 'H&M') {
    ctx.fillStyle = name === 'FENDI' ? '#976045' : '#232529'
    ctx.fillRect(0, 96, 512, 160)
    ctx.fillStyle = '#fffcf2'
    ctx.font = 'bold 50px system-ui'
    ctx.fillText('←  2F  /  ' + name, 256, 179, 476)
  }
  if (room.spec.deck) {
    // Both entrances lead to the same deck. Reserve one atlas band per sign.
    ctx.fillStyle = '#493023'
    ctx.fillRect(0, 0, 512, 256)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#73e5e9'
    ctx.font = 'italic bold 82px Georgia'
    ctx.fillText('swim', 256, 44)
    ctx.fillStyle = '#fff4da'
    ctx.font = '72px Georgia'
    ctx.fillText('S H O R', 256, 176)
  }
  if (name === 'Kings & Queens') kingsAtlas(ctx)
  if (Object.hasOwn(laneViews, name)) laneLabels(ctx)
  if (Object.hasOwn(seasideViews, name)) seasideLabels(ctx,name)
  if (Object.hasOwn(avenueViews, name)) avenueAtlas(ctx, name)
  if (name === honolua) courtAtlas(ctx)
  if (name === aroma) aromaAtlas(ctx)
  if (Object.hasOwn(saratogaViews, name)) saratogaAtlas(ctx, name)
  if (Object.hasOwn(walk280Views, name)) walkAtlas(ctx, name)
  if (Object.hasOwn(northViews, name)) northCanvas(ctx, name)
  if (name === islandBurger) islandBoard(ctx)
  if (name === ululani) iceAtlas(ctx)
  if (Object.hasOwn(hallViews, name)) hallAtlas(ctx)
  if (Object.hasOwn(kuhioBarViews, name)) barAtlas(ctx, name)
  if (name === rivals) sportsScreens(ctx)
  if (name === gyu) yakinikuMenus(ctx)
  if (name === mosa) iceLabels(ctx)
  if (name === desi || name === leo) plazaSigns(ctx)
  if (name === coffeeShop || name === lewersShop) arcadePrint(ctx, name)
  arcPrint(ctx, name)
  letteringInside(ctx, name)
  const atlas = new T.CanvasTexture(canvas)
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  function footprint(x, z, a, b) {
    obstacles.push([x, z, a / 2, b / 2])
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 256, 512, 256)
    ctx.clip()
    ctx.fillStyle = 'rgba(27,16,11,.76)'
    ctx.filter = 'blur(5px)'
    const left = 256 + ((x - a / 2) * 512) / w,
      top = 256 - ((z + b / 2) * 256) / d
    ctx.fillRect(left, top, (512 * a) / w, (256 * b) / d)
    ctx.filter = 'none'
    ctx.fillRect(left, top, (512 * a) / w, (256 * b) / d)
    ctx.restore()
  }
  const mat = new T.Matrix4(),
    quat = new T.Quaternion(),
    euler = new T.Euler(),
    v = new T.Vector3(),
    scale = new T.Vector3()
  const modes = {
    box,
    tube: room.spec.deck ? deckTube : tube,
    oval,
    rind: oval,
    cone,
    spot: tube,
    stock: box,
    retailPack: box,
    pouch,
    carton: box,
    aloha: box,
    printSkirt: cone,
    light: box,
    logo: box,
    menu: box,
    mural: box,
    drape,
    metal: box,
    board: box,
    floor: box,
    lining: box,
    frost: box,
    islandCanvas: box,
    landscape: box,
    damask: box,
    stallSign: box,
    flashPrint: box,
    granite: box,
    waveArt: box,
    brick: box,
    gingham: box,
    islandTee: upholstery,
    braid: upholstery,
    quilt: upholstery,
    rug: box,
    constellation: box,
    upholstery,
    loop,
    floatRing: swimRing,
    ring,
    pastry,
    gem,
    quartz,
    panama,
    stripe: box,
    frond,
    laneMenu: box,
    tablecloth: box,
    laneBrick: box,
    fabric: box,
    rock: oval,
    cascade: box,
    swimWater: box,
    deckWater: box,
    sky: box,
    surf: box,
    jade: box,
    breaker: box,
    glass: box,
  }
  const baseY = name === bario || name === noodle ? stixFloor(0, 0) : 0
  function frame(ox = 0, oz = 0, a = 0) {
    const c = Math.cos(a),
      s = Math.sin(a)
    function put(shape, x, y, z, width, height, depth, col, roll = 0, pitch = 0, turn = 0) {
      if (width <= 0 || height <= 0 || depth <= 0) return
      if (!groups.has(shape)) groups.set(shape, { m: [], c: [] })
      const g = groups.get(shape)
      const color = colors.get(col) || new T.Color(col)
      colors.set(col, color)
      v.set(ox + x * c + z * s, y + baseY, oz + z * c - x * s)
      quat.setFromEuler(euler.set(pitch, a + turn, roll, 'YXZ'))
      mat.compose(v, quat, scale.set(width, height, depth))
      mat.toArray(g.m, g.m.length)
      color.toArray(g.c, g.c.length)
    }
    return {
      put,
      box: (...args) => put('box', ...args),
      foot: (width, depth, offsetZ = 0) =>
        footprint(
          ox + offsetZ * s,
          oz + offsetZ * c,
          Math.abs(width * c) + Math.abs(depth * s),
          Math.abs(width * s) + Math.abs(depth * c),
        ),
    }
  }
  const sunlight = new T.Vector3()
  const lights = []
  function bounce(x, y, z, power) {
    lights.push(new T.Vector4(x, y, z, power))
  }
  const uniforms = {
    sun: { value: sunlight },
    elapsed: env.clock,
    day: env.light,
    lift: { value: room.lift || 0 },
    albedo: { value: assets.wood },
    stone: { value: assets.stone },
    labels: { value: atlas },
    door: { value: new T.Vector2(room.spec.entry, opening * 0.5) },
    // Main jambs and meeting stiles are measured in aperture coordinates.
    jamb: { value: new T.Vector4(...(room.trim ?? [0, 1.02, 0.042, 0.073])) },
    coast: { value: room.spec.deck ? 3 : name === 'Queensbreak Restaurant' ? 2 : name === 'Momosan Waikiki' || name === beachGrill || name === sunGrill || Object.hasOwn(laneViews, name) || Object.hasOwn(lunchSites, name) ? 1 : 0 },
    paneOffset: { value: room.panels?.[0]?.[2] ?? 0 },
    dims: { value: new T.Vector3(w, h + (room.spec.stairs?.rise ?? 0), d) },
    pools: { value: [] },
    tile: {
      value: name === poke || name === tabora ? -1 : dining
        ? dining[4]
        : name === mahina || name === subway ? -1 : name === 'KITH'
          ? 2
          : pale || ['Hala Tree Cafe', 'Honolulu Coffee', 'Kai Coffee', 'Cafe Nene'].includes(name)
            ? 1
            : 0,
    },
    reflections: assets.showrooms.controls.glass,
    warmth: { value: dining ? dining[3] : dark ? 1 : pale ? 0.22 : 0.65 },
  }
  function lighting() {
    const sun = env.sunDir.value
    if (room.spec.deck) sunlight.set(sun.dot(n),sun.y,-sun.dot(side))
    else sunlight.set(sun.dot(side), sun.y, sun.dot(n))
  }
  function finish() {
    // At most four local light pools, shared across all instanced batches.
    if (lights.length)
      uniforms.pools.value = Array.from(
        { length: 4 },
        (_, i) => lights[Math.floor(i * Math.max(lights.length / 4, 1))] ?? new T.Vector4(0, 0, 0, 0),
      )
    if (groups.has('carton')) uniforms.wrap = { value: giftWrap() }
    if (groups.has('pouch')) uniforms.packagePrint = { value: packetLabels() }
    for (const [kind, group] of groups) {
      const material = new T.ShaderMaterial({
        uniforms,
        transparent: kind === 'glass',
        depthWrite: kind !== 'glass',
        defines: {
          ['PART_' + kind]: 1,
          ...(Object.hasOwn(laneViews, name) ? { TIKI_PATIO: 1 } : {}),
          ...(Object.hasOwn(passageViews, name) ? { SEASIDE_PASSAGE: 1 } : {}),
          ...(name === ramp ? { PLAZA_RAMP: 1 } : {}),
          ...(baseY ? { STIX: 1 } : {}),
          ...(name === han ? { LILIA: 1 } : {}),
          ...(name === rivals ? { RIVALS: 1 } : {}),
          ...(name === gyu && kind === 'menu' ? { PLAZA_PRINT: 1 } : {}),
          ...((name === desi || name === leo) && (kind === 'menu' || kind === 'stallSign') ? { PLAZA_PRINT: 1 } : {}),
          ...(name === hale ? { HALE_NEON: 1 } : {}),
          ...(name === meet || name === kahuna ? { OHIA_BAR: 1 } : {}),
          ...(name === wave ? { TSUNAMI_BAR: 1 } : {}),
          ...(name === mosa ? { LAUULA: 1 } : {}),
          ...(name === 'Kings & Queens' && kind === 'menu' ? { KINGS_MENU: 1 } : {}),
          ...(name === hys && (kind === 'rug' || kind === 'landscape') ? { HYS: 1 } : {}),
          ...(name === sunGrill && kind === 'floor' ? { TURF: 1 } : {}),
          ROOM_LIGHTS: lights.length ? 1 : 0,
          PLANTED_WALL: name === 'ROLEX' && kind === 'glass' ? 1 : 0,
        },
        vertexShader: `
      varying vec3 p,N,tint;
      varying vec2 tex;
      void main(){
       p=(instanceMatrix*vec4(position,1.)).xyz;
       mat3 m=mat3(instanceMatrix);
       N=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
       tint=instanceColor;
       tex=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
        fragmentShader: `
      varying vec3 p,N,tint;
      varying vec2 tex;
      uniform sampler2D albedo,stone,labels;
      #ifdef PART_pouch
       uniform sampler2D packagePrint;
      #endif
      #ifdef PART_carton
       uniform sampler2D wrap;
      #endif
      uniform float elapsed;
      uniform float day,tile,warmth,reflections;
      #if ROOM_LIGHTS
      uniform vec4 pools[4];
      #endif
      uniform vec3 dims,sun; uniform vec2 door;
      uniform vec4 jamb;
      uniform float paneOffset,coast,lift;
      float transmission(float x){
        float u=abs(x-jamb.x);
        float edge=abs(u-jamb.y)-jamb.z;
        if(jamb.w>0.)edge=min(edge,u-jamb.w);
        return smoothstep(-.021,.034,edge);
      }
      void main(){
       vec3 norm=normalize(N);
       vec3 V=normalize(cameraPosition-p-vec3(0.,lift,0.));
       float W=dims.x*.5, H=dims.y;
       float wall=min(W-abs(p.x),dims.z+p.z);
       vec3 a=tint;
       float gloss=.045;
       #ifdef PART_frond
        float rib=abs(tex.x-.5);
        float leafEdge=abs(tex.y-.48)*1.4+rib;
        float vein=sin(40.*(tex.y-rib*.49));
        a*=.63+.33*tex.y+.074*vein+.36*exp(-rib*83.);
        a*=.68+.51*(1.-smoothstep(.24,.72,leafEdge));
       #endif
       #ifdef PART_laneMenu
        a=texture2D(labels,vec2(tex.x,.505+.24*tex.y)).rgb;
       #endif
       #ifdef PART_tablecloth
        vec2 weave=floor(tex*vec2(15.,11.));
        a=mix(a,vec3(.67,.023,.013),mod(weave.x+weave.y,2.));
       #endif
       #ifdef PART_laneBrick
        vec2 clay=p.xz*vec2(2.7,4.65);
        clay.x+=floor(clay.y)*.5;
        vec2 rim=abs(fract(clay)-.5);
        a*=.46+.77*texture2D(stone,p.xz*.41).r;
        a*=1.-.35*smoothstep(.451,.497,max(rim.x,rim.y));
        vec2 patioUV=vec2(.5+p.x/dims.x,.5+.5*p.z/dims.z);
        a*=.36+.64*texture2D(labels,clamp(patioUV,vec2(.003),vec2(.997,.493))).r;
       #endif
       #ifdef PART_floor
        vec2 st=vec2(p.z,p.x)*1.48;
        vec2 line=smoothstep(vec2(.001),vec2(.008),abs(fract(st+.5)-.5));
        vec2 boardUV=p.xz*vec2(5.72,.57);
        float boardId=floor(boardUV.x);
        float offset=fract(sin(boardId*113.1)*183.357);
        vec2 planks=fract(boardUV+vec2(0.,offset));
        float grout=smoothstep(.0,.024,min(min(planks.x,1.-planks.x),min(planks.y,1.-planks.y)*8.));
        vec3 grain=texture2D(albedo,vec2(p.z*.18+offset,p.x*.38)).rgb;
        vec3 marble=texture2D(stone,st*.25).rgb;
        if(coast>2.5 || tile<-.5) {
          vec2 scale=tile<-.5?vec2(1.64):vec2(1.28,1.82);
          vec2 grid=p.xz*scale;
          if(tile < -1.5){
            grid=p.xz*vec2(1.82,3.64);
            grid.x+=.5*mod(floor(grid.y),2.);
          }
          vec2 joints=abs(fract(grid+.5)-.5);
          a*=(.91+.17*marble)*(.8+.2*smoothstep(.001,.009,min(joints.x,joints.y)));
        } else if(tile>2.5) {
          // Chevron oak boards in L103. Reverse the grain at each mitre.
          float x=p.x-door.x;
          float slope=mod(floor(x/1.4),2.)*2.-1.;
          vec2 plank=vec2(x,p.z+x*slope)*vec2(1./1.4,4.);
          vec2 edge=abs(fract(plank+.5)-.5);
          float seam=smoothstep(.0,.025,min(edge.x*5.6,edge.y));
          float shade=fract(sin(dot(floor(plank),vec2(17.3,81.2)))*1531.);
          vec3 oak=texture2D(albedo,vec2(plank.x*.32,plank.y*.07+shade)).rgb;
          vec3 boards=(.62+.9*oak)*(.62+.72*shade)*(.62+.38*seam);
          a*=tile>3.5 ? mix(vec3(.92), boards, .32) : boards;
        } else if(tile>1.5) {
          float radius=length(vec2(max(abs(p.x)-2.06,0.),p.z+5.7));
          a*=mix(vec3(.95,.66,.46), vec3(.84+.10*offset)*(.62+.38*grout),smoothstep(2.21,2.23,radius));
        } else a*=mix((vec3(.48)+grain*1.32)*(.88+.24*offset)*(.68+.32*grout), (.58+marble)*(.76+.24*min(line.x,line.y)),tile);
        vec2 uv=vec2(p.x/dims.x+.5,.5+p.z/dims.z*.5);
        a*=.19+.81*texture2D(labels,clamp(uv,vec2(.003),vec2(.997,.493))).r;
        gloss=.19;
        #ifdef TURF
         vec3 lawn=texture2D(albedo,p.xz*1.73).rgb;
         float blade=fract(sin(dot(floor(p.xz*173.),vec2(17.31,73.88)))*1601.);
         float closeUp=1.-smoothstep(.002,.015,length(fwidth(p.xz)));
         a=tint*(.55+1.15*lawn)*mix(1.,.46+blade,closeUp)
           *(.19+.81*texture2D(labels,clamp(uv,vec2(.003),vec2(.997,.493))).r);
         gloss=.008;
        #endif
       #endif
       #ifdef PART_lining
        vec2 st=vec2(abs(norm.x)>.5?p.z:p.x,p.y);
        vec3 grain=texture2D(albedo,st*vec2(.31,.75)).rgb;
        vec3 stucco=texture2D(stone,st*.731).rgb;
        float board=1.-smoothstep(.0,.014,abs(fract(st.x*1.14+.5)-.5));
        a*=mix(.81+.65*stucco,(.62+1.52*grain)*(1.-.31*board),smoothstep(.94,.99,1.-p.y*.045));
        a*=.77+.23*smoothstep(.0,.34,min(dims.z+p.z+abs(norm.z),W-abs(p.x)+abs(norm.x)));
        gloss=.017;
       #endif
       #if defined(PART_aloha) || defined(PART_printSkirt)
        // Stagger the repeat and vary the rotation of the five-petal print.
        vec2 uv=tex*vec2(4.,5.);
        #ifdef PART_printSkirt
        uv*=vec2(3.,1.3);
        #endif
        uv.x+=.5*mod(floor(uv.y),2.);
        vec2 q=fract(uv)-.5;
        float angle=atan(q.y,q.x+.0001)+dot(floor(uv),vec2(1.85,.74));
        float petal=.22+.14*cos(angle*5.);
        float flower=1.-smoothstep(petal-.04,petal+.04,length(q));
        vec3 dye=mix(vec3(.9,.81,.61),vec3(.055,.19,.23),step(.55,tint.r));
        a=mix(a,dye,.8*flower);
        a*=.89+.085*cos(tex.x*36.)+.024*sin(tex.x*121.);
        gloss=.014;
       #endif
       #if defined(PART_fabric) || defined(PART_upholstery)
        float weave=sin(p.y*410.)*cos((p.x+p.z)*374.);
        a*=.966+.032*weave;
        gloss=.013;
       #endif
       #ifdef PART_islandCanvas
        vec2 panel = vec2(tint.r+2.*tint.g, tint.b);
        a=texture2D(labels,vec2(.004,.808)+vec2(.25,-.15625)*panel+vec2(.242*tex.x,-.148*(1.-tex.y))).rgb;
       #endif
       #ifdef PART_landscape
        float phase=5.*a.r+floor(p.z)*.9;
        vec3 sky=mix(vec3(.95,.63,.33),vec3(.18,.38,.52),tex.y);
        float ridge=.36+.12*cos(tex.x*5.+phase)+.068*sin(tex.x*17.+phase);
        if(distance(tex*vec2(1.34,1.),vec2(.68+.34*sin(phase),.69))<.105)sky=vec3(1.,.89,.58);
        a=tex.y<ridge?a:sky;
        if(tex.y<.23+.085*sin(tex.x*5.+phase))a=vec3(.067,.156,.12);
        a*=.71+.53*texture2D(stone,tex*.52).r;
        #ifdef HYS
        float patina=texture2D(stone,tex*1.91).r;
        a=mix(a,vec3(.324,.116,.024),.41+.21*sin(p.z*2.))*(.35+patina);
        #endif
       #endif
       #ifdef PART_damask
        vec2 diamond=abs(fract(tex*vec2(33.,6.))-.5);
        float leaf=abs(diamond.x+diamond.y-.5);
        float dotDetail=length(diamond);
        a*=.51+.55*smoothstep(.018,.058,leaf)*smoothstep(.045,.093,dotDetail);
        #ifdef LILIA
         vec2 cell=fract(p.xz*1.62)-.5;
         float r=length(cell),theta=atan(cell.y,cell.x);
         float rose=smoothstep(.16,.22,r+.082*cos(6.*theta));
         a=mix(vec3(.21,.082,.049),vec3(.058,.022,.017),rose);
         a+=vec3(.13,.084,.04)*(1.-smoothstep(.012,.027,abs(r-.32+.047*sin(theta*6.))));
        #endif
        gloss=.014;
       #endif
       #ifdef PART_flashPrint
        a=texture2D(labels,vec2((64.*(tint.r+2.*tint.g+4.*tint.b)+2.+tex.x*60.)/512.,.504+.242*tex.y)).rgb;
       #endif
       #ifdef PART_stallSign
        float band=tint.r+2.*tint.g;
        #if defined(STIX)
        vec2 panelUV=vec2(.25*band+.004+.242*tex.x,.751-.247*(1.-tex.y));
        a=texture2D(labels,tint.b>.5?panelUV:vec2(tex.x,1.-.0625*(band+.98-.96*tex.y))).rgb;
        #elif defined(RIVALS)
        a=texture2D(labels,vec2(.504+.25*tint.r+.242*tex.x,.661-.15625*tint.g+.146*tex.y)).rgb;
        #elif defined(TIKI_PATIO) || defined(PLAZA_PRINT)
        a=texture2D(labels,vec2(tex.x,1.-.0625*(band+.98-.96*tex.y))).rgb;
        #else
        a=texture2D(labels,vec2(tex.x,1.-.125*(band+.98-.96*tex.y))).rgb;
        #endif
       #endif
       #ifdef PART_brick
        vec2 masonry=tex*vec2(20.,27.);
        masonry.x+=.5*mod(floor(masonry.y),2.);
        vec2 brickEdge=abs(fract(masonry)-.5);
        float mortar=smoothstep(.45,.49,max(brickEdge.x,brickEdge.y));
        float clay=fract(sin(dot(floor(masonry),vec2(47.,127.)))*1568.);
        a=mix(a*(.52+.78*clay),vec3(.53,.44,.39),mortar);
       #endif
       #ifdef PART_waveArt
        vec2 uv=tex*vec2(1.4,1.);
        a=mix(vec3(.92,.37,.45),vec3(.98,.81,.4),1.-uv.y);
        if(distance(uv,vec2(.84,.624))<.194)a=vec3(1.,.87,.28);
        for(int i=0;i<4;i++){
          float surf=uv.y-.52+.119*float(i)-.12*sin(6.*uv.x+float(i));
          if(surf<0.)a=mix(vec3(.032,.35,.55),vec3(.24,.78,.73),float(i)/4.);
          if(abs(surf)<.015)a=vec3(.95,.86,.64);
        }
       #endif
       #ifdef PART_gingham
        vec2 checks=tex*vec2(21.,20.);
        vec2 contrast=1.-smoothstep(vec2(.13),vec2(.54),fwidth(checks));
        vec2 stripe=.5+.5*contrast*tanh(5.*sin(6.283185*checks));
        a=mix(vec3(1.,.92,.83),vec3(.52,.015,.026),.5*(stripe.x+stripe.y));
        gloss=.016;
       #endif
       #ifdef PART_islandTee
        vec2 printUV = (tex - vec2(.5,.54))*vec2(1.,1.25);
        float horizon=printUV.y+.045*sin(printUV.x*19.+a.r*5.);
        vec3 ink=horizon<-.035?vec3(.032,.485,.55):mix(vec3(1.,.29,.048),vec3(1.,.84,.19),smoothstep(.0,.21,horizon));
        if(a.r>.55) ink=ink.bgr;
        a=mix(a,ink,(1.-smoothstep(.23,.24,length(printUV)))*smoothstep(.08,.19,fract(printUV.y*21.)));
        gloss=.013;
       #endif
       #if defined(PART_braid) || defined(PART_quilt)
        vec2 thread=mat2(.707,.707,-.707,.707)*tex*vec2(12.,10.);
        vec2 cell=abs(fract(thread)-.5);
        #ifdef PART_braid
         float seam=mix(cell.x,cell.y,mod(dot(floor(thread),vec2(1.)),2.));
         a*=1.04-.43*smoothstep(.37,.5,seam);
        #else
         a*=1.07-.32*smoothstep(.39,.5,max(cell.x,cell.y));
        #endif
        gloss=.23;
       #endif
       #ifdef PART_constellation
        vec2 skyPoint=tex*vec2(105.,68.);
        float star=fract(sin(dot(floor(skyPoint),vec2(22.1,78.2)))*1379.);
        float radius=length(fract(skyPoint)-.5);
        float mist=texture2D(stone,tex*1.5).g;
        a=a*(.43+mist*2.)+vec3(.84,.81,.74)*step(.77,star)*(1.-smoothstep(.01,.18,radius));
        gloss=.08;
       #endif
       #ifdef PART_rug
        #ifdef HYS
        vec2 weave=p.xz*4.6;
        weave.x+=.5*floor(weave.y);
        vec2 motif=fract(weave)-.5;
        float petal=length(motif)+.058*cos(atan(motif.y,motif.x)*6.);
        float thread=1.-smoothstep(.02,.069,abs(petal-.24));
        float silk=texture2D(stone,p.xz*.714).g;
        a=mix(a,vec3(.44,.195,.064),thread*.47)*(.58+silk);
        #else
        vec2 rug=p.xz*vec2(3.,2.);
        rug.x+=.4*floor(rug.y);
        rug+=.16*texture2D(stone,p.xz*.67).rg;
        vec2 dash=abs(fract(rug)-.5);
        float stripe=1.-smoothstep(.17,.21,dash.x);
        a=mix(a,vec3(.78,.75,.68),stripe*(1.-smoothstep(.29,.35,dash.y)));
        #endif
        gloss=.009;
       #endif
       #ifdef PART_panama
        float warp=sin(3.141593*tex.x*92.);
        float weft=cos(p.y*661.+warp);
        a*=.928+.041*weft+.031*warp;
        gloss=.065;
       #endif
       #ifdef PART_stripe
        a*=.63+.32*smoothstep(-.21,.22,sin(tex.x*115.+sin(tex.y*9.)));
        gloss=.024;
       #endif
       #ifdef PART_quartz
        float vein=sin(136.*p.y+3.4*sin(p.x*27.+p.z*31.));
        a=mix(a,vec3(.93,.85,.91),.10+.06*vein+.17*max(norm.y,0.));
        gloss=.76;
       #endif
       #ifdef PART_rock
        a*=.36+1.36*texture2D(stone,(p.xy+p.z*.42)*1.79).rgb;
        gloss=.25;
       #endif
       #ifdef PART_cascade
        float flow=sin(p.y*67.+elapsed*11.+p.x*38.)*.5+.5;
        a=mix(a,vec3(.56,.83,.97),flow*(abs(norm.y)>.7?.11:.68));
        gloss=.38;
       #endif
       #ifdef PART_pouch
        float slot=floor(tint.r*5.+.5);
        a=texture2D(packagePrint,vec2((slot+.028+tex.x*.944)/6.,tex.y)).rgb;
        a*=.956+.044*cos(tex.x*68.+sin(tex.y*8.)*3.);
        gloss=.19;
       #endif
       #ifdef PART_rind
        vec2 cell=tex*vec2(15.,12.);
        cell.x+=.5*mod(floor(cell.y),2.);
        float ridge=dot(abs(fract(cell)-.5),vec2(1.,.84));
        a*=mix(vec3(1.,.93,.56),vec3(.23,.39,.13),smoothstep(.29,.49,ridge));
        a*=.38+.62*smoothstep(.04,.19,ridge);
       #endif
       #ifdef PART_carton
        vec4 ink=texture2D(wrap,tex);
        a=mix(a,ink.rgb,ink.a);
        gloss=.27;
       #endif
       #ifdef PART_retailPack
        // Printed labels belong to the carton face. One solid per pack,
        // independent of the number of marks printed on it.
        vec2 q=tex-vec2(.5,.43);
        vec2 e=abs(q);
        float variety=fract(dot(tint,vec3(8.37,2.71,7.11)));
        vec3 paper=mix(vec3(.93,.84,.74),vec3(.026,.016,.036),step(.44,tint.r+tint.g));
        float oval=length(q*vec2(1.,1.46))-.288;
        float band=max(e.x-.41,e.y-.126);
        float badge=mix(band,oval,step(.55,variety));
        float aa=clamp(fwidth(badge),.006,.11);
        a=mix(a,paper,1.-smoothstep(-aa,aa,badge));
        float line=max(e.x-.28,abs(q.y-.326)-.03);
        a=mix(a,paper,1.-smoothstep(-aa,aa,line));
        float printLine=max(e.x-.185,abs(q.y)-.058);
        a=mix(a,tint,(1.-smoothstep(-aa,aa,printLine))*.85);
        gloss=.14;
       #endif
       #ifdef PART_stock
        float stripe=mod(floor(tex.y*11.),3.);
        vec2 dotCell=fract(tex*vec2(3.,8.))-.5;
        float print=1.-smoothstep(.14,.26,length(dotCell));
        float choice=fract(tint.r*13.+tint.b*5.);
        a=mix(a,mix(vec3(.89,.67,.29),vec3(.052,.091,.15),step(.5,tint.r)),.66*(choice>.5?print:1.-step(.5,stripe)));
        a*=.85+.15*sin(tex.x*26.);
       #endif
       #ifdef PART_board
        a*=.68+1.7*texture2D(albedo,vec2(p.x+p.z,p.y)*vec2(.71,.18)).rgb;
       #endif
       #ifdef PART_granite
        vec2 slab=p.xz+p.yy*.77;
        float fine=texture2D(stone,slab*2.31).r;
        float fleck=fract(52.982*fract(dot(floor(slab*190.),vec2(.06711,.00584))));
        a*=.49+1.56*fine;
        a+=vec3(.26,.245,.22)*smoothstep(.934,1.,fleck);
        gloss=.29;
       #endif
       #ifdef PART_jade
        vec2 slab=p.xz+p.yy*.4;
        float grain=texture2D(stone,slab*.93).r;
        float vein=abs(sin(dot(slab,vec2(8.,-6.))+grain*7.+1.7*sin(slab.y*6.)));
        a*=.68+1.36*grain;
        a+=vec3(.136,.16,.11)*(1.-smoothstep(.0,.12,vein));
        gloss=.49;
       #endif
       #ifdef PART_breaker
        // Curving slate swells and rust-coloured spray, drawn in wall coordinates.
        vec2 q=(tex-vec2(.59,.41))*vec2(1.5,1.);
        float grain=texture2D(stone,tex*2.8).r;
        float angle=atan(q.y,q.x+.0001);
        float curl=length(q)-.27-.047*angle;
        float swell=q.y+.069+.048*sin(12.*q.x+grain);
        float hollow=length(q-vec2(.081,-.05))-.191;
        float lip=max(curl,max(-hollow,-q.y-.42+q.x*1.39));
        float foamEdge=min(swell,lip)+.016*sin(29.*angle)+.019*sin(q.x*78.+grain*5.);
        float foam=1.-smoothstep(.005,.041,abs(foamEdge)+.025*sin(grain*17.));
        float bands=sin(166.*min(curl,swell)+grain*5.);
        vec3 sea=mix(vec3(.013,.044,.078),vec3(.104,.198,.232),.5+.5*bands);
        sea=mix(sea,vec3(.45,.089,.054),smoothstep(.04,.21,q.y));
        a=mix(sea,vec3(.26,.418,.448),step(.0,foamEdge));
        a=mix(a,vec3(.89,.78,.58),foam)*(.74+.69*grain);
       #endif
       #ifdef PART_surf
        // Backlit curling wave on the entrance screen.
        vec2 uv=tex-vec2(.37,.31);
        float radius=length(uv);
        float theta=atan(uv.y,uv.x);
        float crest=radius-.4-.1*sin(theta);
        float spray=texture2D(stone,tex*4.).r;
        float foam=smoothstep(-.12,.08,crest+.19*spray+.018*sin(theta*14.));
        float streak=.5+.5*sin(160.*crest+spray*12.);
        a=mix(vec3(.006,.055,.22),vec3(.018,.35,.66),radius+.22*streak);
        a=mix(a,vec3(.87,.97,1.),foam*(.64+spray));
       #endif
       #ifdef PART_logo
        a=texture2D(labels,vec2(tex.x,.814+.185*tex.y)).rgb;
       #endif
       #ifdef PART_mural
        a=texture2D(labels,vec2(.003+.275*tex.x,.504+.305*tex.y)).rgb;
       #endif
       #ifdef PART_drape
        float fold=.85+.14*cos(tex.x*18.+tex.y*.6);
        a*=fold;
        gloss=.012;
       #endif
       #ifdef KINGS_MENU
        a=texture2D(labels,vec2(.289+.707*tex.x,.504+.305*tex.y)).rgb;
       #elif defined(RIVALS) && defined(PART_menu)
        a=texture2D(labels,vec2(.004+.491*tex.x,.504+.304*tex.y)).rgb;
       #elif defined(PLAZA_PRINT) && defined(PART_menu)
        a=texture2D(labels,vec2((170.*(tint.r+2.*tint.g)+2.+166.*tex.x)/512.,.504+.242*tex.y)).rgb;
       #elif defined(PART_menu)
        a=texture2D(labels,vec2(tex.x,.502+.309*tex.y)).rgb;
       #endif
       #if defined(PART_metal) || defined(PART_loop) || defined(PART_ring) || defined(PART_gem)
        gloss=.55;
       #endif
       vec3 projected=p+sun*((paneOffset-p.z)/max(.01,sun.z));
       projected.x-=door.x;
       float slit=min(door.y-abs(projected.x),H-projected.y);
       float beam=smoothstep(-.08,.08,slit)*transmission(projected.x)
        *smoothstep(.0,.12,sun.z)*smoothstep(.0,.15,sun.y)*day;
       #ifdef LAUULA
        // Project through the lower edge of the red awning and the two
        // exterior parasols. Room z=0 is 0.78 m out from the building.
        float sunHeight=max(.015,sun.y);
        vec2 edgeHit=p.xz+sun.xz*((2.72-p.y)/sunHeight);
        beam*=smoothstep(1.02,1.19,edgeHit.y);
        vec2 shade=p.xz+sun.xz*((2.38-p.y)/sunHeight);
        for(int i=0;i<2;i++){
          vec2 delta=abs(shade-vec2(i==0?-2.409:.23,1.857));
          beam*=smoothstep(1.11,1.26,max(delta.x,delta.y));
        }
       #endif
       float opening=exp(p.z*.42);
       if(coast>2.5){
         vec2 roof=p.xz+sun.xz*(max(H-p.y,0.)/max(.01,sun.y));
         float covered=max(smoothstep(-13.24,-13.,roof.y),1.-smoothstep(-84.35,-84.12,roof.y));
         covered*=1.-smoothstep(3.35,3.62,roof.x);
         float pergola=step(abs(roof.y+49.84),7.1)*step(abs(roof.x-.42),5.6);
         float joist=1.-smoothstep(.065,.107,abs(mod(roof.y+50.414,1.147)-.574));
         beam=(1.-covered)*(1.-pergola*joist)*day*smoothstep(.0,.16,sun.y);
         opening=mix(.92,.28,covered);
       }else if(coast>.5){
         float u=(W-p.x)/max(.001,sun.x);
         vec2 hit=p.zy+u*sun.zy;
         float edge=min(min(-hit.x,dims.z+hit.x),H-.24-hit.y);
         float pane=abs(fract((hit.x+dims.z*.5)/(dims.z-.5)*4.)-.5);
         float east=smoothstep(-.07,.07,edge)*smoothstep(.01,.16,sun.x);
         if(coast>1.5){
           vec2 roof=p.xz+sun.xz*((H-p.y)/max(.01,sun.y));
           east=max(east,smoothstep(3.52,3.72,roof.y+dims.z));
           for(int i=0;i<2;i++){
             vec2 umbrella=vec2(i==0?-2.11:1.92,-3.087);
             float r=length(p.xz+sun.xz*((2.36-p.y)/max(.01,sun.y))-umbrella);
             east*=smoothstep(1.27,1.57,r);
           }
         }else east*=1.-smoothstep(.474,.497,pane);
         beam=max(beam,east*day*smoothstep(0.,.12,sun.y));
         opening=max(opening,coast>1.5?.88:exp((p.x-W)*.32));
       }
       float edge=smoothstep(.0,.56,wall);
       float ao=(.62+.38*edge)*(.78+.22*smoothstep(.0,.35,p.y))*(.84+.16*smoothstep(.0,.27,H-p.y));
       vec2 spot=vec2(abs(p.x)-W*.58,mod(-p.z,2.0)-1.);
       vec3 L=vec3(-sign(p.x)*spot.x,H-p.y+.05,spot.y);
       float lambert=max(0.,dot(norm,normalize(L)));
       float pool=exp(-.6*dot(spot,spot));
       float power=(.31+.16*norm.y+.065*norm.z+(.39+.65*pool)*lambert+.125*pool);
       vec3 lamp=mix(vec3(1.,.97,.93),vec3(1.,.73,.49),warmth);
       vec3 diffuse=lamp*power*1.17+opening*day*vec3(.39,.48,.55)
                   +beam*max(0.,dot(norm,sun))*vec3(1.4,1.12,.76);
       if(coast>2.5){
         float outside=max(step(3.5,p.x),step(-84.24,p.z)*step(p.z,-13.12));
         vec2 rail=vec2(W-.127-p.x,mod(p.z+1.507+4.4655,8.931)-4.4655);
         vec2 post=abs(p.xz-vec2(.42,-49.84))-vec2(5.33,6.929);
         vec2 rim=max(abs(p.xz-vec2(5.08,-25.8))-vec2(4.28,7.88),vec2(0.));
         vec3 lantern=vec3(1.,.62,.28)*(.92/(1.+dot(rail,rail))+2.1/(1.+dot(post,post)));
         vec3 blue=vec3(.022,.12,.31)*exp(-length(rim)-max(p.y,0.));
         diffuse=mix(diffuse,.24*diffuse+lantern+blue,outside*(1.-day));
       }
       #if ROOM_LIGHTS
        for (int j=0;j<4;j++) {
          vec3 delta=pools[j].xyz-p;
          float dist2=max(.045,dot(delta,delta));
          float attenuation=smoothstep(.0,.31,delta.y)*pools[j].w/(.14+dist2);
          diffuse+=vec3(1.,.68,.38)*attenuation*max(0.,dot(norm,delta)*inversesqrt(dist2));
        }
       #endif
       float joint=1.-.37*exp(-min(min(tex.x,1.-tex.x),min(tex.y,1.-tex.y))*60.);
       #ifdef TIKI_PATIO
        vec2 gate=p.xz-vec2(2.65,-.69);
        vec2 stage=p.xz-vec2(2.77,-14.88);
        vec2 bar=p.xz-vec2(6.54,-7.3);
        diffuse+= (1.-day)*(.4+.3*max(0.,norm.y))*(
          vec3(.72,.042,2.86)/(1.+.17*dot(gate,gate))+
          vec3(2.7,.14,1.12)/(1.+.19*dot(stage,stage))+
          vec3(.04,1.65,.96)/(1.+.18*dot(bar,bar)));
       #endif
       #ifdef LAUULA
        vec3 signDelta=vec3(max(0.,abs(p.x-3.48)-1.34),p.y-.57,p.z+2.51);
        float spill=1./(1.+3.8*dot(signDelta,signDelta));
        float booth=smoothstep(1.32,1.74,p.x)*smoothstep(2.42,2.78,-p.z);
        diffuse*=mix(.17+.59*booth,.69,day);
        diffuse+=vec3(.34,.59,1.)*spill*(1.-day);
       #endif
       #ifdef OHIA_BAR
        vec3 backbar=vec3(p.x+3.5,p.y-2.3,max(0.,abs(p.z+8.4)-4.));
        vec3 mural=vec3(p.x-4.,p.y-2.,max(0.,abs(p.z+8.3)-4.));
        diffuse*=mix(.19,.56,day);
        diffuse+=mix(1.,.39,day)*(vec3(.27,.41,2.1)/(1.+dot(backbar,backbar))
           +vec3(1.7,.14,.64)/(1.+dot(mural,mural)));
       #endif
       #ifdef TSUNAMI_BAR
        diffuse*=mix(.34,.68,day);
       #endif
       #ifdef HALE_NEON
        vec3 neon=mix(vec3(.12,1.83,.78),vec3(2.,.29,.13),day);
        vec3 distSign=vec3(p.x-2.54,p.y-1.81,max(0.,abs(p.z+2.55)-.81));
        diffuse+=neon*.68/(1.+3.*dot(distSign,distSign));
       #endif
       #ifdef RIVALS
        vec3 tvDelta=vec3(p.x+2.68,p.y-3.35,max(0.,abs(p.z+8.86)-4.45));
        diffuse*=.41+.21*day;
        diffuse+=vec3(.29,.47,1.31)/(1.+dot(tvDelta,tvDelta));
       #endif
       #ifdef LILIA
        vec3 pendant=p-vec3(-.245,3.074,-2.843);
        float privateHall=smoothstep(10.19,10.43,-p.z);
        vec3 cage=vec3(p.x-2.586,p.y-2.06,mod(-p.z-11.0035,2.395)-1.1975);
        diffuse*=mix(.26,.48,day);
        diffuse+=vec3(2.84,2.28,1.63)/(1.+.62*dot(pendant,pendant));
        diffuse+=privateHall*vec3(1.58,1.08,.67)/(1.+1.39*dot(cage,cage));
       #endif
       #ifdef STIX
        vec3 stixLight=vec3(mod(p.x+1.605,3.21)-1.605,p.y+.51,mod(p.z+1.2,3.81)-1.905);
        diffuse=vec3(.52,.44,.39)+vec3(1.64,1.24,.94)/(1.+dot(stixLight,stixLight)*.53);
        diffuse+=vec3(.21,.45,1.)/(1.+distance(p,vec3(-.7,-.81,-11.05)));
        diffuse+=day*.7*smoothstep(-6.,0.,p.z)*(1.-smoothstep(3.,4.,abs(p.x+11.)));
       #endif
       #ifdef SEASIDE_PASSAGE
        float walk=smoothstep(-1.,2.,p.x);
        float openEnd=max(smoothstep(-10.,0.,p.z),smoothstep(21.,28.,-p.z));
        float dayFill=day*(.15+.42*openEnd);
        vec3 delta=vec3(mod(p.x+.625,1.25)-.625,3.17-p.y,mod(p.z+.04,1.029)-.5145);
        diffuse=vec3(.123,.121,.133)+dayFill*vec3(.91,1.,1.12);
        diffuse+=mix(vec3(.26,.25,.22),vec3(.91,.45,.23),walk)/(1.+.24*dot(delta,delta));
        diffuse=mix(diffuse,vec3(.54,.46,.37)+day*.28,smoothstep(26.,30.,-p.z));
        #ifdef PART_floor
         vec2 seam=abs(fract(p.xz*vec2(.68,.69))-.5);
         a=tint*(.64+.48*texture2D(stone,p.xz*.21).rgb)*(.95-.23*smoothstep(.49,.5,max(seam.x,seam.y)));
         a*=.27+.73*texture2D(labels,clamp(vec2(p.x/dims.x+.5,.5+p.z/dims.z*.5),vec2(.003),vec2(.997,.493))).r;
        #endif
       #endif
       #ifdef PLAZA_RAMP
        vec3 task=vec3(abs(p.x)-1.85,p.y-4.32,mod(-p.z+.045,3.97)-1.985);
        diffuse=vec3(.18,.19,.21)+vec3(.86,.88,.87)/(1.+.25*dot(task,task));
        diffuse+=day*1.05*smoothstep(-10.,0.,p.z);
        #ifdef PART_floor
         a=tint;
         gloss=.026;
        #endif
        a*=.79+.31*texture2D(stone,p.xz*.45+p.xy*.15).rgb;
       #endif
       vec3 rgb=a*ao*diffuse;
       #if defined(LILIA) && defined(PART_quartz)
        rgb=vec3(1.,.91,.76)*(.29+.68*abs(dot(V,norm)))+.11*rgb;
       #endif
       #if defined(PART_box) || defined(PART_board) || defined(PART_stock) || defined(PART_retailPack)
        rgb*=joint;
       #endif
       vec3 R=reflect(-V,norm);
       vec3 hit=p+R*((H-p.y)/max(.01,R.y));
       vec2 mirror=vec2(abs(hit.x)-W*.58,mod(-hit.z,2.)-1.);
       float shine=exp(-3.1*dot(mirror,mirror))*smoothstep(.0,.12,R.y);
       rgb+=gloss*(shine*lamp+.6*opening*day*max(R.z,0.)+pow(max(0.,dot(R,sun)),50.)*beam);
       #if ROOM_LIGHTS && defined(PART_floor)
        for(int i=0;i<4;i++){
          vec3 offset=pools[i].xyz-p;
          float highlight=pow(max(dot(R,normalize(offset)),0.),110.);
          rgb+=vec3(1.,.7,.38)*highlight*pools[i].w*.133;
        }
       #endif
       #if defined(STIX) && defined(PART_floor)
        vec2 seam=abs(fract(p.xz/vec2(.92,.61))-.5);
        rgb*=1.-.23*smoothstep(.492,.5,max(seam.x,seam.y));
       #endif
       float opacity=1.;
       #if defined(PART_light) || defined(PART_spot)
        rgb=a*3.;
       #endif
       #if defined(PART_stallSign) || defined(PART_logo) || defined(PART_menu) || defined(PART_surf)
        rgb+=a*.51;
        #if defined(HALE_NEON) && defined(PART_stallSign)
         rgb=mix(rgb*.54,neon,smoothstep(.35,.74,a.r));
        #endif
        #if defined(LAUULA) && defined(PART_stallSign)
         // Only the pale letters light up behind the counter surround.
         rgb+=smoothstep(.49,.89,a.g)*vec3(.73,1.,1.59)*(1.-day);
        #endif
       #endif
       #ifdef PART_frost
        rgb=tint*mix(.063,1.42,day)*(.63+.37*tex.y)+.082*shine;
       #endif
       #ifdef PART_glass
        // Reflect only rays that return through the opening. The ceiling
        // spots and reflected street light move independently across a pane.
        vec2 q=p.xy+R.xy*((paneOffset-p.z)/max(.001,R.z));
        q.x-=door.x;
        float gap=min(door.y-abs(q.x),min(q.y,H-q.y));
        float windowLight=step(.001,R.z)*smoothstep(.0,.09,gap)
          *transmission(q.x);
        float fresnel=.04+.96*pow(1.-clamp(abs(dot(V,norm)),0.,1.),5.);
        float glare=pow(max(0.,dot(R,sun)),190.)*beam;
        #if ROOM_LIGHTS
         // Intersect the reflected ray with the local lamp lobes. Their
         // apparent angular size falls as the glass gets farther away.
         for(int j=0;j<4;j++){
          vec3 toLamp=pools[j].xyz-p;
          float t=dot(R,toLamp);
          vec3 miss=toLamp-R*t;
          float radius=.012+.006*t*t;
          shine+=pools[j].w*smoothstep(.04,.21,t)*exp(-dot(miss,miss)/radius);
         }
        #endif
        vec3 sky=mix(vec3(.12,.105,.081),vec3(.57,.76,.97),day);
        rgb=mix(vec3(.28,.36,.37),sky,windowLight)+shine*lamp+glare*vec3(4.,3.5,3.);
        #if PLANTED_WALL
         // Intersect the reflected eye ray with the planted wall and its
         // walnut dividers without rendering the room a second time.
         float tWall=(-W+.39-p.x)/min(R.x,-.0001);
         vec3 panel=p+tWall*R;
         float zone=abs(mod(panel.z+2.99+.91,1.82)-.91);
         bool wallHit=R.x<-.001 && tWall>0. && panel.y>0. && panel.y<H && abs(panel.z+2.99)<2.94;
         if(wallHit){
           float detail=texture2D(albedo,panel.zy*.43).g;
           vec3 planting=mix(vec3(.032,.075,.013),vec3(.21,.33,.044),detail);
           vec3 surface=mix(planting,vec3(.047,.026,.015),smoothstep(.66,.72,zone));
           rgb=surface*(1.1+.54*day)+shine*lamp+glare;
         }
        #endif
        opacity=min(.84,.064+.56*fresnel+.086*day*windowLight+.28*shine+.4*glare);
        #if PLANTED_WALL
         if(wallHit) opacity+=.087;
        #endif
        opacity=mix(.044,opacity,reflections);
        rgb=mix(vec3(.46,.56,.57),rgb,reflections);
       #endif
       #if defined(PART_deckWater) || defined(PART_swimWater)
        vec2 uv=p.xz;
        vec2 drift=vec2(elapsed*.032,elapsed*.022);
        vec2 noise=texture2D(stone,uv*.149+drift).rg-texture2D(stone,uv.yx*.193-drift).gr;
        vec2 ripple=sin(uv*vec2(13.,19.)+elapsed*1.18+cos(uv.yx*6.2+elapsed*.71));
        vec2 wave=uv+.36*noise+.104*ripple;
        float angle=pow(1.-clamp(abs(V.y+noise.x*.19+.095*ripple.x),0.,1.),4.);
        float light=exp(-1.63*length(wave-vec2(2.36,-32.12)))+exp(-1.64*length(wave-vec2(-2.,-35.52)));
        vec3 base=mix(vec3(.006,.054,.179),vec3(.024,.422,.51),day);
        vec3 sheen=mix(vec3(.047,.095,.172),vec3(.58,.82,.97),day);
        float caustic=pow(.5+.5*sin(22.*wave.x+3.*sin(13.*wave.y)),6.);
        rgb=mix(base,sheen,angle)+.103*caustic+.043*ripple.y+noise.y*.09+vec3(.2,.82,.99)*light*(1.81-day);
       #endif
       #ifdef PART_swimWater
        vec2 swimUV=(uv+vec2(5.98,13.17))/vec2(4.24,6.56);
        if(dot(swimUV,swimUV)>1.) discard;
        vec2 script=vec2(.5,.656)+vec2(-.62,.241)*(swimUV.yx+.011*ripple);
        float ink=script.y>.504 && script.y<.808 && abs(script.x-.5)<.497 ? texture2D(labels,script).r : 0.;
        vec3 tile=mix(vec3(.012,.053,.22),vec3(.41,.68,.92),ink);
        vec3 glint=vec3(1.,.61,.29)*pow(.5+.5*cos(wave.y*2.6+noise.x),15.);
        rgb=mix(tile*(.43+.56*day)+caustic*.045,day*sheen+(1.-day)*glint,angle*.81)+.014*ripple.x;
       #endif
       #ifdef PART_sky
        float sunSpot=pow(max(dot(-V,sun),0.),190.);
        rgb=mix(vec3(.012,.02,.047),mix(vec3(.62,.79,.98),vec3(.109,.37,.75),clamp(-V.y,0.,1.)),day)+day*sunSpot;
       #endif
       gl_FragColor=vec4(rgb,opacity);
       #include <colorspace_fragment>
      }`,
      })
      const mesh = new T.InstancedMesh(modes[kind], material, group.m.length / 16)
      mesh.instanceMatrix.array.set(group.m)
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(group.c), 3)
      mesh.frustumCulled = false
      scene.add(mesh)
    }
    groups.clear()
    return {
      scene,
      lighting,
      dispose() {
        for (const obj of scene.children) {
          if (obj.isInstancedMesh) {
            obj.dispose()
            obj.material.dispose()
          }
        }
        atlas.dispose()
      },
    }
  }
  return { frame, finish, ink, gold, white, wood, sides, bounce }
}
