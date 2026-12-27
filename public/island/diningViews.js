// Positions in metres on the customer side of the counters. Keep the
// regular entrance for visitors who do not choose an interior viewpoint.
export const diningViews = {
  'Starbucks Reserve': {
    brew: ['추출대와 목재 벽', -0.54, -1.07, -0.92, 0.02],
    beans: ['원두와 텀블러', 1.72, -2.04, 1.14, -0.12],
    counter: ['에스프레소 바', -0.28, -6.86, -2.14, -0.08],
  },
  'Nori Bar': {
    seats: ['녹색 부스와 파도 벽화', 0.06, -1.04, 0.27, -0.13],
    sushi: ['스시 바', -0.16, -1.06, -0.55, -0.18],
    wave: ['안쪽 테이블', 1.16, -14.63, 0.39, -0.12],
  },
  'Momosan Waikiki': {
    sea: ['창가와 해변', 0, -3.25, 1.05, -0.12],
    bar: ['바와 테라스', -0.75, -1.31, 0.32, -0.11],
  },
  'Queensbreak Restaurant': {
    sea: ['루프톱과 바다', -0.9, -1.57, 0.64, -0.087],
    bar: ['야외 바', 0, -4.03, -0.238, -0.03],
  },
  'Furusato Sushi': { sea: ['카운터에서 본 해변', -0.12, -6.9, 3.36, -0.089] },
  'The Capital Grille': {
    bar: ['곡선 바', -12.626, -9.853, 0.964, -0.11],
    hall: ['메인 다이닝', -4.366, -10.974, 1.1, -0.11],
    prince: ['프린스 쿠히오 룸', -3.127, -19.234, 0, -0.11],
    king: ['킹 카메하메하 룸', 3.186, -19.647, 0.31, -0.11],
    kalakaua: ['킹 칼라카우아 룸', 7.729, -3.127, 1.62, -0.11],
  },
}
