// One design for all the edges and wings of each OSM building. Low podiums
// and historic wings have separate treatments from the towers above them.
export const retailIds = new Set([1115287430, 1115287431])
export const [LANAI, PRINCESS, HYATT, OFFICE, BANDS, SCREEN, SLAB, OUTRIGGER, AINAHAU, ARCADE] = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
]
const towers = new Map([
  [49289160, HYATT],
  [49427773, OUTRIGGER],
  [49428703, SLAB],
  [49427658, BANDS],
  [152432226, OFFICE],
  [311287598, OFFICE],
  [477059432, SCREEN],
  [146843467, SLAB],
  [497168005, SCREEN],
  [502084732, BANDS],
  [1115017063, BANDS],
  [1117562091, OFFICE],
  [1115388332, LANAI],
  [162197162, SLAB],
  [304949465, BANDS],
  [7302104, SCREEN],
  [49428658, SLAB],
  [293636206, LANAI],
  [496908736, SCREEN],
  [502267950, SLAB],
  [14905727, ARCADE],
  [1112346649, SCREEN],
])
export function design({ id, n, h }) {
  if (id === 61759072 || (id === 49427658 && n === 7)) return LANAI
  if (id === 49428700) return h > 70 ? AINAHAU : h > 20 ? PRINCESS : BANDS
  if (h < 10) return ARCADE
  return (
    towers.get(id) ??
    (n < 5 ? [ARCADE, SCREEN, BANDS][id % 3] : [LANAI, BANDS, SLAB, LANAI, SCREEN, OFFICE][id % 6])
  )
}
