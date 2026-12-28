import { avenue,local } from '../avenue.js'
// Street coordinates, sight lines and the nearest destination in the original tour.
export const stops = [
  ['hyatt-abc', '하얏트 · ABC Stores 17 카이울라니 쪽', 155.61, -70.64, 160.47, -65.12, 5.35, 'biki'],
  ['tiki', '셰러턴 · 정원과 수영장', 84.6, -33.6, 84.3, -51, 5.03, 'biki'],
  ['garden', '셰러턴 · 풀사이드와 스플래시 바', 98.25, -40.42, 84, -58, 8.15, 'biki'],
  ['passage', '카이울라니 · 카이 프레시 입구', 84.38, -11.95, 84.6, -34, 5.27, 'biki'],
  ['arrival', '셰러턴 · 차량 진입로', 133.4, -44.2, 119.4, -56, 7.39, 'biki'],
  ['to-sea', '셰러턴 수영장 → 쿠히오 해변', 84.45, -39.3, 84.5, -16.8, 4.29, 'portico'],
  ['biki-row', '칼라카우아 · 카이울라니 산책로', 79.49, -10.92, 46.5, -13.18, 4.62, 'biki'],
  ['bakery', '로열 하와이안 센터 · 치즈케이크 팩토리 건너편', -51.74, -8.52, -65, 13, 6.37, 'terrace'],
  ['kai-shops', '카이울라니 · 상가 모퉁이', 131, -26, 114, -19, 7.74, 'biki'],
  ['moana-deck', '모아나 · 수영장 데크', 68.8, 67.67, 61.4, 85, 2.46, 'portico'],
  ['beach-bar', '모아나 · 반얀 코트와 비치 바', 84.02, 55.3, 84.4, 81, 2.92, 'portico'],
  ['aqua-glass', '아쿠아라니 · 선글라스 진열장', -23.3, 131.22, -24.56, 128, 3.61, 'portico'],
  ['aqualani', '아쿠아라니 · 해변 대여소', -19.88, 137.38, -23.83, 128.65, 3.511, 'portico'],
  ['aloha-beach', '알로하 비치 서비스 · 카누', 18.6, 118.78, 11.5, 111.04, 3.72, 'portico'],
  ['dukes-garden', '듀크스 · 바닷가 테이블과 화단', -14.49, 121.26, 4, 113.5, 4.87, 'portico'],
  ['dukes-west', '듀크스 · 서쪽 테라스', -14.49, 121.26, -27, 119.9, 4.53, 'portico'],
  ['royal-west', '로열 하와이안 · 서쪽 해변', ...local(-234,47), ...local(-272,29), 6.24, 'portico'],
  ['helumoa', '쉐라톤 와이키키 · 헬루모아 수영장', ...local(-298.2,8.07), ...local(-296,25), 4.58, 'portico'],
  ['helumoa-walk', '쉐라톤 와이키키 · 바다 산책로', ...local(-286,37.5), ...local(-315,28), 5.83, 'portico'],
  ['helumoa-cove', '쉐라톤 와이키키 · 방파제와 야자수', ...local(-277,48), ...local(-288,11), 7.4, 'portico'],
  ['mai-tai-bar','마이타이 바 · 카운터',...local(-185.02,27.81),...local(-185.8,20.74),4.35,'portico'],
  ['mai-tai','로열 하와이안 · 마이타이 바',...local(-203,28),...local(-186,13),5.26,'portico'],
  ['royal-lawn','로열 하와이안 · 해변 잔디 정원',...local(-214,31),...local(-190,18),5.48,'portico'],
  ['pink-beach','로열 하와이안 · 분홍 파라솔 해변',...local(-168,40),...local(-201,34),5.81,'portico'],
  ['tower-sand','모아나 · 타워 윙 해변',45,122,14,108,5.98,'portico'],
  ['royal-pool', '로열 하와이안 · 말룰라니 풀', -59.38, 143.32, -66, 127, 6, 'portico'],
  ['outrigger-pool', '아웃리거 · 풀 데크', -33, 132, -35, 107, 6.89, 'portico'],
  ['hotel-path', '로열 하와이안과 아웃리거 사이 해변길', -45.65, 138.05, -46.65, 128, 4.34, 'portico'],
  ['dukes-patio', '듀크스 · 해변 테라스', -14.49, 121.26, -14.09, 111.26, 5.22, 'portico'],
  ['dukes-glass', '듀크스 · 유리 난간', -12.42, 113.98, -16.61, 111.9, 3.5, 'portico'],
  ['dukes-room', '듀크스 · 베어풋 바', -12.35, 101.07, -21.1, 99.4, 4.08, 'portico'],
  ['moana-bar', '모아나 · 비치 바 카운터', 81.5, 74.3, 82.53, 82.71, 4.27, 'portico'],
  ['beachside', '쿠히오 · 비치사이드 비스트로', 210.247, 16.91, 207.29, 47, 7.755, 'beach'],
  ['kuhio-grill', '쿠히오 해변 · 맥도날드 건너편', 415.26, 45.4, 420.42, 22.99, 5.43, 'kuhio'],
  ['lookout', '쿠히오 · 구조대 망루와 해변', 221.16, 70.13, 180, 76, 5.84, 'beach'],
  ['surf', '물가에서 보는 다이아몬드 헤드', 112.87, 96.42, 195.54, 97.09, -2.95, 'beach'],
  ['wash', '모아나 앞 파도', 110.33, 100.43, 113.26, 116.43, -1.36, 'bay'],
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
  if (key === 'coast-plan') return 'portico'
  if (['pool', 'pool-depth', 'pool-plan', 'pool-view', 'pool-corner', 'lanai', 'lanai-seat', 'princess'].includes(key))
    return 'biki'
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
