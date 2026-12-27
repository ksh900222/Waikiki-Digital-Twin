// One design for all the edges and wings of each OSM building. Low podiums
// and historic wings have separate treatments from the towers above them.
export const retailIds = new Set([1082574085, 1435183337, 49428641, 49428682, 1115287430, 1115287431])
export const [LANAI, PRINCESS, HYATT, OFFICE, BANDS, SCREEN, SLAB, OUTRIGGER, AINAHAU, ARCADE] = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
]
const towers = new Map([
  [49289160, HYATT],
  [49427773, OUTRIGGER],
  [49428703, SLAB],
  [49427658, BANDS],
  [152432226, SCREEN],
  [1112613120, BANDS], // Waikiki Circle
  [49428623, OFFICE], // Espacio glass behind the full-width lanais
  [1465139002, LANAI],
  [501698014, BANDS],
  [320736536, SCREEN],
  [311592340, LANAI],
  [311583257, SLAB],
  [311490833, SLAB],
  [317883913, BANDS],
  [320735936, BANDS],
  [320738392, LANAI],
  [501698003, SLAB],
  [436002855, BANDS],
  [321218132, LANAI],
  [311592814, LANAI],
  [245567921, BANDS],
  [245567919, BANDS],
  [311287598, OFFICE],
  [477059432, SCREEN],
  [146843467, SLAB],
  [497168005, LANAI],
  [502084732, SLAB],
  [1115017063, BANDS],
  [1117562091, OFFICE],
  [1115388332, LANAI],
  [162197162, SLAB],
  [304949465, BANDS],
  [7302104, SCREEN],
  [49428658, SLAB],
  [293636206, LANAI],
  [496908736, SLAB],
  [502267950, SLAB],
  [14905727, ARCADE],
  [1112346649, SCREEN],
])
// Exclude the full-height restaurant cylinder and a duplicate podium.
// Both the base mesh and streamed detail tiles must agree on the edges.
export function replaced({ id, h }) {
  return (id === 152432226 && h === 70) || (id === 1465139002 && h === 16)
}
export function design({ id, n, h }) {
  if (id === 61759072 || (id === 49427658 && n === 7)) return LANAI
  if (id === 49428700) return h > 70 ? AINAHAU : h > 20 ? PRINCESS : BANDS
  if (h < 10) return ARCADE
  return (
    towers.get(id) ??
    (n < 5 ? [ARCADE, SCREEN, BANDS][id % 3] : [LANAI, BANDS, SLAB, LANAI, SCREEN, OFFICE][id % 6])
  )
}

// Use the two built floors on the Lewers corner for the shell, streamed
// detail and occlusion edges. Keeping the old third level leaves floating rails.
export function retailEnvelope(b) {
  return b.id === 435773742 ? { ...b, h: 6.98, n: 2 } : b
}
