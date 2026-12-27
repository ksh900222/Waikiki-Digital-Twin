import { cooperViews } from './cooper.js'
import { marineViews } from './marineSurf.js'
import { stixViews } from './stix.js'
import { hanViews } from './han.js'
import { maliaViews } from './malia.js'
import { gyuViews } from './gyu.js'
import { kuhioBarViews } from './kuhioBars.js'
import { mosaViews } from './lauulaIce.js'
import { plazaViews } from './seasideFood.js'
import { restaurantViews } from './royalDining.js'
import { royalViews } from './royal353.js'
import { islandBurger, islandViews } from './bigIsland.js'
import { laneViews } from './royalLane.js'
import { hys, hysViews } from './hys.js'
import { ululani, iceViews } from './ululani.js'
import { hallViews } from './foodHall.js'
import { nalu, naluViews } from './lewersCourt.js'
import { westViews } from './beachWest.js'
import { chang, changViews } from './plazaWest.js'
import { walkViews } from './beachWalkDining.js'
import { targetViews } from './targetCafe.js'
import { breakfastViews } from './kuhioBreakfast.js'
import { greek, greekViews } from './paradise.js'
import { ocean, oceanViews } from './blueOcean.js'
import { sunGrill, sunViews } from './sunGrill.js'
import { lunchViews } from './plateLunch.js'
import { coffeeViews } from './islandCoffee.js'
import { beachGrill, grillViews } from './kuhioGrill.js'
import { cookieViews } from './cookies.js'
// Positions in metres on the customer side of the counters. Keep the
// regular entrance for visitors who do not choose an interior viewpoint.
import { deckViews } from './hyattPlan.js'
export const diningViews = {
  [chang]: changViews,
  [islandBurger]: islandViews,
  ...laneViews,
  [hys]: hysViews,
  [ululani]: iceViews,
  [nalu]: naluViews,
  ...hallViews,
  ...westViews,
  ...walkViews,
  ...targetViews,
  ...breakfastViews,
  [greek]: greekViews,
  [ocean]: oceanViews,
  ...maliaViews,
  ...stixViews,
  ...cooperViews,
  ...marineViews,
  ...hanViews,
  ...gyuViews,
  ...kuhioBarViews,
  ...mosaViews,
  ...plazaViews,
  ...restaurantViews,
  ...royalViews,
  [sunGrill]: sunViews,
  ...lunchViews,
  [beachGrill]: grillViews,
  SWIM: deckViews,
  SHOR: { shor: deckViews.shor, lanai: deckViews.lanai, ...deckViews },
  ...cookieViews,
  ...coffeeViews,
  'Kai Fresh': {
    entry: ['주문 창구', 0, -0.34, 0, -0.135],
    till: ['계산대와 메뉴', -1.39, -0.57, -0.312, -0.111],
    glass: ['과일과 투명 가림판', 0.94, -0.65, 0.186, -0.26],
  },
  'Musubi Cafe Iyasume Monarch': {
    entry: ['모나크 · 팬과 기념품', 0.347, -0.682, -0.17, -0.07],
    case: ['도시락과 벽면 메뉴', -0.568, -3.684, -1.271, -0.276],
    counter: ['안쪽 계산대', 0.026, -6.292, 0.851, -0.14],
  },
  'Holoholo Café & Market': {
    entry: ['식료품 통로', 0, -3.71, 0.27, -0.163],
    gifts: ['입구 기념품', -0.066, -0.461, -1.165, -0.251],
    drinks: ['냉장 진열장', -2.376, -7.072, -0.546, -0.117],
    till: ['계산대', -0.213, -11.214, -0.664, -0.096],
  },
  Mikawon: {
    entry: ['주문대와 홀', 1.051, -0.58, 0.115, -0.067],
    tables: ['벽면과 식탁', 0.539, -4.607, -1.484, -0.119],
    counter: ['주문 창구', 0.573, -2.68, 1.006, -0.019],
  },
  'Musubi & Bento IYASUME': {
    entry: ['씨사이드 도시락 선반', -0.37, -0.815, 0.126, -0.131],
    case: ['무스비 진열대', -0.148, -2.698, 0.309, -0.391],
    fridge: ['음료 냉장고', -0.551, -1.943, -0.439, -0.248],
  },
  'Musubi Cafe Iyasume': {
    entry: ['비치워크 입구', 0.48, -0.39, -0.083, -0.072],
    case: ['무스비와 메뉴', 0.026, -2.819, -1.423, -0.383],
    drinks: ['냉장고와 기념품', 0.176, -3.963, 0.351, -0.182],
  },
  Jamba: {
    entry: ['주문대와 메뉴', -0.71, -0.78, 0.262, -0.116],
    case: ['스낵과 음료', -0.054, -1.507, -0.497, -0.273],
  },
  'Slice of Waikiki': {
    entry: ['씨사이드 · 타일 카운터', -2.11, -1.26, 0.58, -0.116],
    trays: ['피자 진열대', 0.13, -2.26, 0.39, -0.19],
    mural: ['벽면 장식', 1.53, -2.77, 1.33, 0],
  },
  'Slice of Waikiki Pizza': {
    entry: ['이전 전 쿠히오 판매 창구', 0, -0.39, 0.015, 0.016],
    trays: ['창구 아래 진열장', -0.858, -1.12, 0.28, -0.59],
  },
  'Il Gelato Hawaii': {
    entry: ['쿠히오 · 분홍색 벽과 카운터', 1.374, -0.37, -0.598, -0.081],
    flavors: ['젤라토 용기', -1.27, -1.973, 0.54, -0.53],
    side: ['야자수 벽 장식', -2.295, -1.73, -1.21, -0.05],
  },
  'Il Gelato': {
    entry: ['루워스 · 꺾인 진열대', 1.63, -0.81, -0.32, -0.19],
    flavors: ['왼쪽 젤라토 진열대', 0.46, -2.91, -1.34, -0.45],
    pastries: ['디저트 진열장', 1.58, -3.36, 0.33, -0.11],
  },
  'Waffle and Berry': {
    entry: ['쇼핑 플라자 지하 홀', 1.25, -0.46, -0.09, -0.081],
    dining: ['창가 테이블과 바', 1.12, -6.384, -1.11, -0.12],
    order: ['와플 주문대', 1.07, -9.326, -0.21, -0.09],
  },
  'Seoul Tofu House': {
    entry: ['계단과 유리문', 0, -0.46, 0, 0.062],
    door: ['중간참에서 본 입구', 0, -2.74, -0.18, 0.018],
    hall: ['식탁과 조리창', 0.016, -6.685, 0.023, -0.054],
    kitchen: ['오픈 키친', 0.026, -10.448, 1.36, -0.053],
    glass: ['식당에서 본 계단', -0.441, -7.669, 3.49, -0.193],
  },
  "Luigi's Pizza": {
    entry: ['입구와 입간판', 0, -0.45, 0, 0.075],
    counter: ['피자 진열대', 0.171, -5.703, -0.29, -0.249],
    glass: ['유리문과 거리', -0.232, -5.216, 3.57, -0.163],
  },
  'Secret Spot': {
    bar: ['모자이크 바', -1.51, -0.731, 0.347, -0.101],
    drinks: ['바 스툴과 진열장', 1.874, -3.164, -0.608, -0.11],
  },
  'Dukes Lane Market & Eatery': {
    market: ['마켓 입구', 0, -0.41, 0.063, 0.163],
    goods: ['진열대 사이', 0.046, -6.904, -0.687, -0.178],
    cooler: ['냉장 코너', 2.393, -7.197, 0.619, -0.129],
  },
  EbiNomi: {
    order: ['주문대와 원형 조명', 0, -0.54, -0.18, -0.06],
    case: ['유리 진열장', 0, -3.63, 2.41, -0.29],
  },
  'SATO SEAFOOD': {
    counter: ['메뉴와 냉장고', 0.14, -0.39, -0.04, -0.12],
    mural: ['벽화와 주방', -0.86, -1.36, 1.38, -0.09],
  },
  'KONO’S NORTHSHORE': {
    register: ['주문 창구', 0, -0.41, 0.15, -0.13],
    drinks: ['음료와 메뉴판', 0.15, -1.96, -1.19, 0.04],
  },
  'Donut King': {
    trays: ['도넛 진열장', -0.72, -0.83, -0.84, -0.42],
    frost: ['쇼케이스와 조명', -3.94, -0.97, 0.99, -0.14],
  },
  'Surf N Turf Tacos': {
    order: ['주문대', -1.42, -1.33, 0.28, 0.05],
    grill: ['오픈 키친', 1.69, -2.43, -0.47, -0.23],
  },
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
