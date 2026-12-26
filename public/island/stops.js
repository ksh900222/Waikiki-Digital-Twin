import { avenue } from '../avenue.js'
// Street coordinates, sight lines and the nearest destination in the original tour.
export const stops = [
  ['kona', '코나 커피와 호놀룰루 쿠키', -12.2, -221, -11, -213, 4.8, 'kuhio-ave'],
  ['ebinomi', '에비노미 안뜰', -84, -255, -85, -248, 4.65, 'udon'],
  ['laylow', '레이로우 · 하이드아웃', -107, -228, -109, -210, 8.41, 'kuhio-ave'],
  ['lilia', '릴리아 · 와이키키 마켓', 105, -221, 106, -241, 9.25, 'kuhio-ave'],
  ['business', '와이키키 비즈니스 플라자', -143, 1, -186, -44, 33.4, 'center'],
  ['beachcomber', '비치콤버 · 마우이 브루잉', -88, 0, -78, -14, 7.4, 'terrace'],
  ['galleria', 'T 갤러리아', -357, -3, -357, -23, 7.74, 'center'],
  ['circle', '와이키키 서클 호텔', 382, 38, 397, -4, 23.2, 'kuhio'],
  ['eggs', '에그스 앤 띵스', 393, 24, 391, 9, 5.88, 'kuhio'],
  ['espacio', '에스파시오', 351, 24, 352, 3, 11.8, 'kuhio'],
]
const original = new Map(stops.map(([id, , , , , , , nearby]) => [id, nearby]))
export function comparison(key) {
  if (['pool', 'pool-plan', 'pool-view', 'princess'].includes(key)) return 'biki'
  return original.get(key) || key
}
export const destinations = stops.map(([id, label, u, v, a, b, y]) => [
  id,
  label,
  ...avenue(u, v),
  0,
  ...avenue(a, b),
  y,
])
