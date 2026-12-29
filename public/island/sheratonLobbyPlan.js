import { contains } from '../map.js'

// Cross sections facing inland, from the Helumoa steps to the porte cochere.
// Approximate widths from the resort directory and lobby walk, not a survey.
// The outside pairs follow the tower bends. The middle pair opens into reception.
export const sections = [
  [
    [-317.36, -21.89],
    [-306.64, -20.31],
  ],
  [
    [-317.9, -26.6],
    [-309.1, -28.4],
  ],
  [
    [-325.7, -33.7],
    [-317.2, -38.6],
  ],
  [
    [-330.7, -43.8],
    [-319.2, -45.7],
  ],
  [
    [-335.5, -51.6],
    [-317.5, -51.6],
  ],
  [
    [-335, -62.2],
    [-316.5, -59.4],
  ],
  [
    [-329.4, -70],
    [-317.9, -64.6],
  ],
  [
    [-324.6, -79.1],
    [-315.2, -74.2],
  ],
  [
    [-318.3, -89.2],
    [-309.3, -83.6],
  ],
  [
    [-313.7, -99.2],
    [-300.7, -93.4],
  ],
  [
    [-309.2, -108],
    [-296.3, -102.8],
  ],
  [
    [-305.7, -114],
    [-296.2, -110],
  ],
  [
    [-302.4, -121.3],
    [-293.7, -117.1],
  ],
]
export const corridor = [...sections.map((s) => s[0]), ...sections.map((s) => s[1]).reverse()]
export const driveRoof = (b) => b.id === 1115388332 && b.h === 3.1 && b.p[0][1] < -100
export const route = sections.map(([[x, z], [a, b]]) => [(x + a) / 2, (z + b) / 2])
export function inLobby(x, z) {
  return x < -293 && x > -336 && z < -20 && z > -122 && contains(corridor, x, z)
}
export const level = (z) => 2.22 + 0.46 * Math.max(0, Math.min(1, (z + 116) / 14))
export function openLobbyEdge(b, i) {
  if (b.id !== 1115388332) return false
  if (driveRoof(b)) return true
  if (b.h === 87.4) return [17, 18, 30, 31, 32].includes(i)
  return b.h === 9.4 && [28, 29, 30, 41, 42, 43].includes(i)
}
export function openLobby(map) {
  const canopy = map.buildings.find(driveRoof)
  const old = map.openGround
  map.openGround = (x, z) =>
    inLobby(x, z) ||
    (canopy && x < -283 && x > -316 && z < -112 && z > -160 && contains(canopy.p, x, z)) ||
    !!old?.(x, z)
  map.openLobbyEdge = openLobbyEdge
  return canopy
}
export function lobbyGround(map, stone) {
  const canopy = openLobby(map)
  if (canopy) {
    stone.flat(canopy.p, 2.211, 0xffebdc, [], 5.2)
    // The OSM roof ends short of the passenger curb. Fill only that crescent.
    const curb = [
      [-285.2, -153],
      [-288, -149],
      [-289.1, -142],
      [-287.5, -136],
      [-283, -130],
      [-279, -125],
    ]
    stone.flat([...canopy.p.slice(2, 8), ...curb], 2.175, 0xe8d4bc, [], 4)
  }
  const start = stone.p.length
  stone.flat(corridor, 2.68, 0xfff2d7, [], 4)
  for (let i = start; i < stone.p.length; i += 3) stone.p[i + 1] = level(stone.p[i + 2])
}
export const lobbyWalk = [
  [-311, -10],
  [-312, -16],
  ...route,
  // Stay on the building side of the wood piers until the striped kiosk.
  [-301, -124],
  [-302.6, -132],
  [-303, -141],
  [-301.6, -145],
  [-297.5, -148.3],
  [-292.5, -152],
  [-285, -158],
  [-285, -176],
]
