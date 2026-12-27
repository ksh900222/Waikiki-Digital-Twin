// Hyatt Regency Waikiki Beach Resort & Spa, third-floor plan, sheet 2.
// The two tower centres constrain the scale to about .08 m per drawing
// unit. Source crop x 43..1309, y 45..338. +X faces Waikiki Beach.
// https://assets.hyatt.com/content/dam/hyatt/hyattdam/documents/2022/02/03/1639/Hyatt-Regency-Waikiki-Beach-Resort-and-Spa-Floor-Plan-English.pdf
export const deckWidth = 23.44,
  deckDepth = 101.28
export const pool = { x: 5.08, z: -25.8, w: 8.56, d: 15.76, r: 1.34 }
export const spa = { x: 0.76, z: -49.84, w: 4.16, d: 7.68, r: 0.38 }
export const isDeck = (name) => name === 'SWIM' || name === 'SHOR'
export const deckViews = {
  entry: ['SWIM · 레스토랑 입구', -5.64, -0.84, 0.093, -0.092],
  bar: ['SWIM · 바와 병 진열장', -5.21, -9.83, -2.44, -0.105],
  glass: ['SWIM · 접이식 유리문', -1.06, -8.32, 0.441, -0.085],
  pool: ['수영장 · 다이아몬드 헤드 타워 방향', 5.18, -16.81, 0.072, -0.113],
  cabana: ['수영장 · 에바 타워 방향', 3.67, -36.68, 3.06, -0.083],
  spa: ['온수 욕조와 퍼걸러', 1.16, -43.84, -0.17, -0.183],
  terrace: ['날레아 테라스 · 바다', 6.32, -72.26, 1.59, -0.081],
  shor: ['SHOR · 조식 홀', -4.09, -99.23, 2.74, -0.135],
  lanai: ['SHOR · 접이문과 야외석', 0.68, -94.37, 1.84, -0.094],
}
