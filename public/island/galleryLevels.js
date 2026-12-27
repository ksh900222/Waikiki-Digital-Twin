import { plazaClear, plazaLevel } from './plazaStairs.js'

// The other galleries share a straight enclosed flight on the right.
// Visitors enter from the front at street level and leave at the rear upstairs.
export const flight = { start: 4.1, end: 10.4, width: 1.76, slab: 0.16 }
export function levelAt(room, x, z, level) {
  if (room.name === 'H&M') return plazaLevel(x, z, level)
  const { start, end, width } = flight
  if (!room.spec.split || x < room.spec.width / 2 - width) return level
  if (-z < start) return level > 0.5 ? 1 : 0
  return Math.min(1, (-z - start) / (end - start))
}
export function clearFloor(room, x, z, level = 0) {
  if (room.name === 'H&M' && !plazaClear(x, z, level)) return false
  const obstacles = level > 0.5 ? room.upperObstacles : room.obstacles
  return !obstacles?.some(([cx, cz, dx, dz]) => Math.abs(x - cx) < dx + 0.2 && Math.abs(z - cz) < dz + 0.2)
}
export const galleryViews = {
  'H&M': {
    entry: ['1층 · 여성복과 원형 조명', 0, -0.54, -0.17, -0.07],
    display: ['1층 · 접은 의류와 가방', -0.38, -4.23, -2.22, -0.24],
    stairs: ['중앙 계단 · 유리 난간', 0, -6.35, 0, 0.23, plazaLevel(0, -6.35, 0)],
    landing: ['2층 · 중앙 홀', 0, -3.66, 0, -0.34, 1],
    mens: ['2층 · 남성복', -3.91, -10.89, 0.29, -0.12, 1],
    glass: ['1층 · 쇼윈도 안쪽', 0.55, -3.87, 2.68, -0.09],
  },
  FENDI: {
    display: ['1층 · 유리 진열대', 0, -0.5, 0, -0.09],
    stairs: ['1층 · 계단', 4.52, -2.72, 0, 0.21],
    lounge: ['2층 · 소파와 테이블', -1.532, -11.46, 2.88, -0.12, 1],
    fitting: ['2층 · 피팅룸', -3.97, -9.02, -0.28, -0.16, 1],
  },
  MONCLER: {
    display: ['아치형 벽감', -1.02, -4.35, -1.57, -0.06],
    stairs: ['1층 · 계단', 4.52, -2.74, 0, 0.21],
    shoes: ['2층 · 신발과 피팅 벤치', 1.19, -9.22, -2.22, -0.122, 1],
    cases: ['유리 카운터와 조명', -1.22, -9.21, 2.87, -0.102],
  },
  BALENCIAGA: {
    display: ['1층 · 가방 전시 통로', -1.734, -1.853, 0.043, -0.04],
    stairs: ['1층 · 계단', 4.97, -2.61, 0, 0.2],
    caps: ['2층 · 모자와 의류', -0.71, -8.26, Math.PI, -0.21, 1],
  },
}
