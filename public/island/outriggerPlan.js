// Local X increases to the right when facing the ocean from Kalākaua.
// Scale the five narrow retail frontages to the existing podium. Preserve
// the model's passable 4.96 m arch and the double bay on the right.
// Sources: OUTRIGGER 25-0860 property map and Beall leasing plan p.6.
// L105 uses the resort directory tenant, not a claim of current occupancy.
export const retailRow = [
  [-22.3, -15.32, 'Nā Hōkū', 1],
  [-15.32, -8.72, 'Honolulu Cookie Company', 5],
  [-8.72, -2.86, 'Kai Aloha Supply', 4],
  [-2.86, 3.21, 'Florence Marine X', 4],
  [3.21, 9.91, 'SoHa Living', 0],
  [14.87, 27.56, 'Tori Richard', 2],
]
export const archX = (retailRow[4][1] + retailRow[5][0]) / 2
export const podiumU = -14.5
export const entranceU = podiumU - archX
export const shops = retailRow.map(([a, b, name, tile]) => [(a + b) / 2, b - a, name, tile])
export function previousRow(query) {
  return query.get('frontage') === 'legacy' || ['quiksilver', 'beach-cafe'].includes(query.get('shop'))
}
