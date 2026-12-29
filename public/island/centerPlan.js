import { avenue, local } from '../avenue.js'
import { contains } from '../map.js'
import { lobbyWalk } from './sheratonLobbyPlan.js'
import { ribbon } from './royalCourtPlan.js'

// Royal Hawaiian Center directory, level 1. U follows Kalakaua towards
// Diamond Head, V runs towards the beach. The courtyard widths are estimates.
const world = (path) => path.map((p) => avenue(...p))
const approach = [
  [-299.3, 99.32],
  [-294, 96],
  [-287, 94],
  [-280.4, 94],
]
const crossB = [
  [-280.4, 86],
  [-280.3, 72],
  [-278, 63],
  [-275, 59],
  [-273.3, 54],
  [-272, 45],
  [-272, 34],
  [-272, 22],
  [-272, 13.5],
]
const gardens = [
  [-265, 95],
  [-251, 94],
  [-241, 92.8],
  [-235, 89.7],
  [-232.9, 84],
  [-231, 76],
  [-230, 69],
  [-231, 61],
  [-228, 54],
  [-225, 49],
  [-224, 41],
  [-225, 32],
  [-222, 24],
  [-222, 14],
]
const alley = [
  [-276, 59],
  [-264, 58],
  [-251, 56],
  [-241, 56],
  [-229, 55],
]
const b = world([...approach, ...crossB])
export const centerRoutes = {
  'center-walk': [...lobbyWalk.slice(0, -1), ...b],
  'center-court': b,
  'center-grove': world([...approach, ...gardens]),
  'center-return': [...b].reverse().concat(lobbyWalk.slice(0, -1).reverse()),
}
const plaza = [
  [-297, 62],
  [-297, 45],
  [-277, 45],
  [-277, 25],
  [-267, 25],
  [-267, 44],
  [-260, 48],
  [-239, 48],
  [-239, 62],
  [-266, 62],
  [-276.6, 63],
  [-276.6, 93],
  [-284.2, 93],
  [-284.2, 65],
]
export const palmBed = [
  [-270, 56],
  [-268, 52],
  [-264, 50],
  [-259, 50],
  [-256, 52],
  [-257, 54],
  [-263, 55],
  [-268, 57],
]
export const stream = [
  [-222, 79],
  [-218, 77],
  [-215, 70],
  [-215, 64],
  [-218, 59],
  [-217, 55],
  [-212, 50],
  [-212, 46],
  [-216, 44],
  [-220, 48],
  [-222, 56],
  [-221, 63],
  [-224, 71],
]
export const oldBay = (x, z) => Math.hypot(x + 264.27, z + 169.93) < 0.1
export function openCenter(map) {
  const prev = map.openGround,
    edge = map.openLobbyEdge
  map.openGround = (x, z) => {
    if (x > -287 && x < -155 && z < -135 && z > -250) {
      const [u, v] = local(x, z)
      if ((contains(plaza, u, v) && !contains(palmBed, u, v)) || (u > -242 && u < -206 && v > 38 && v < 51)) return true
    }
    return !!prev?.(x, z)
  }
  map.openLobbyEdge = (b, i) =>
    (b.id === 360158975 && ((b.h === 29 && i >= 2) || (b.h === 10.5 && b.p[0][0] > -220))) || !!edge?.(b, i)
  const blocked = map.blocked
  map.blocked = (x, z) =>
    blocked(x, z) || (x > -257 && x < -170 && z < -135 && z > -225 && contains(stream, ...local(x, z)))
}
export function centerGround(map, stone, grass, water) {
  openCenter(map)
  // Separate the elevated connection to C from the pedestrian court below it.
  map.streets.fronts = map.streets.fronts.filter(([x, z]) => !oldBay(x, z))
  const shell = map.buildings.find((b) => b.id === 360158975 && b.h === 29)
  if (shell)
    shell.roofOpening = world([
      [-291, 46],
      [-251, 46],
      [-251, 63],
      [-291, 63],
    ])
  const lawn = [
    [-301, 97],
    [-294, 89],
    [-242, 88],
    [-241, 27],
    [-205, 16],
    [-205, 66],
    [-223, 96],
    [-268, 111],
    [-300, 104],
  ]
  grass.flat(world(lawn), 2.224, 0x799449, [world(stream)], 3.2)
  water.flat(world(stream), 2.184, 0x214f47)
  stone.flat(
    world([
      [-299, 89],
      [-273, 89],
      [-262, 90],
      [-244, 90],
      [-244, 96],
      [-275, 97],
      [-298, 96],
    ]),
    2.246,
    0xfff3df,
    [],
    5.1,
  )
  stone.flat(
    world([
      [-238, 42],
      [-219, 39],
      [-221, 46],
      [-227, 53],
      [-238, 55],
    ]),
    2.253,
    0xffedde,
    [],
    4.9,
  )
  stone.flat(world(plaza), 2.256, 0xffead4, [world(palmBed)], 5.4)
  grass.flat(world(palmBed), 2.27, 0x658340, [], 2)
  for (const [i, path] of [
    [0, [...approach, ...gardens]],
    [1, alley],
    [
      2,
      [
        [-272, 32],
        [-272, 14],
      ],
    ],
    [
      3,
      [
        [-224, 37],
        [-224, 14],
      ],
    ],
  ]) {
    ribbon(stone, world(path), i === 0 ? 4.85 : 6.9, 2.265 + i * 0.006, 0xfff3df)
  }
  stone.flat(
    world([
      [-301, 14],
      [-205, 14],
      [-205, 29],
      [-301, 29],
    ]),
    2.249,
    0xffe5c6,
    [],
    5.3,
  )
}
