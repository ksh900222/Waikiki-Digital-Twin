import { hyattMarket, marketFloor } from './hyattCorner.js'
import { loco, maliaCornerViews } from './royal358.js'
import { arcViews, upstairsWalk, poke, hoku, art, lovely, koa, kaiwa } from './beachArc.js'
import { mahina, alle, whalers, subway, kaioluViews } from './kaiolu.js'
import { outlet, pantry, siam, bac, corner72, districtViews } from './lew408.js'
import { coffeeShop, villageShop, lewersShop, kioskViews } from './arcadeShops.js'
import { kuhioViews, nail, sole, inkShop, mac, ice as gelato } from './kuhio2229.js'
import { upperTenant, cooperViews, nature, tapas, aloh, zigu } from './cooper.js'
import { butcher, aloha, marineViews } from './marineSurf.js'
import { ramp, lobby, desk, wind, lauKeys, lauViews } from './lauulaDrive.js'
import { marketWalk, garage, passageKeys, passageViews } from './seaside325.js'
import { bario, noodle } from './stix.js'
import { han } from './han.js'
import { ihop, rivals } from './malia.js'
import { gyu } from './gyu.js'
import { wave, kahuna, meet, hale, kuhioBarViews } from './kuhioBars.js'
import { mosa } from './lauulaIce.js'
import { desi, leo, plazaViews } from './seasideFood.js'
import { restaurantViews, italy, harumi } from './royalDining.js'
import { avenueViews, noa, collective } from './royal345.js'
import { sam, skewer, royalViews } from './royal353.js'
import { honolua } from './banyanCourt.js'
import { aroma } from './beachcomber.js'
import { earls } from './earls.js'
import { ohana } from './ohana.js'
import { eggs, arnold, saratogaViews } from './saratoga.js'
import { inn, bills, gallery, gem, walkViews as walk280Views } from './walk280.js'
import { rock, tommy, northViews } from './beachWalkNorth.js'
import { islandBurger } from './bigIsland.js'
import { ross, golf, seasideViews } from './seaside333.js'
import { topped, cuckoo, laneViews } from './royalLane.js'
import { hys } from './hys.js'
import { ululani } from './ululani.js'
import { hallViews, burger, pina } from './foodHall.js'
import { courtSites, coco, nalu, escapeRoom } from './lewersCourt.js'
import { westViews, gin, ara, ice } from './beachWest.js'
import { tees, abc, chang } from './plazaWest.js'
import { bagViews } from './kalakauaBags.js'
import { lewersViews } from './lewers.js'
import { walkViews } from './beachWalkDining.js'
import { targetViews } from './targetCafe.js'
import { brunch, grind } from './kuhioBreakfast.js'
import { uplift, nene, neneViews } from './kaiulani209.js'
import { greek, wash } from './paradise.js'
import { suzies } from './kaiulani151.js'
import { ocean } from './blueOcean.js'
import { sunGrill } from './sunGrill.js'
import { lunchSites, monarch, grove } from './plateLunch.js'
import { aloCafe, smoke, units } from './kaiulani159.js'
import { beachGrill } from './kuhioGrill.js'
import { beach, marriott, outrigger } from './cookies.js'
import { boutiqueViews } from './boutiques.js'
import { fronts } from './central.js'
import { galleryViews, clearFloor, levelAt } from './galleryLevels.js'
import { diningViews } from './diningViews.js'
import { wellnessViews } from './wellnessViews.js'
import { chronoViews } from './chronoViews.js'
import { gemsViews } from './gemsViews.js'
import { MathUtils } from '../three.module.min.js'

const roomViews = { ...passageViews, [nene]: neneViews, ...boutiqueViews, ...diningViews, ...wellnessViews, ...chronoViews, ...gemsViews, ...galleryViews, ...lauViews, ...kuhioViews, ...kioskViews, ...districtViews, ...kaioluViews, ...arcViews, ...maliaCornerViews, [gelato]: { ...diningViews[gelato], ...kuhioViews[gelato] } }
// Preserve the original slugs, including the former walk-up window.
const branchLabels = {
  [loco]: '로열 하와이안 358 · 옛 수영복 매장',
  [poke]: '비치워크 L106 · 포케 바',
  [hoku]: '비치워크 L112 · 나호쿠',
  [art]: '비치워크 L118 · 타보라 갤러리',
  [koa]: '비치워크 옛 2층 · 언더 더 코아 트리',
  [lovely]: '비치워크 옛 203호 · 내부 추정',
  [kaiwa]: '비치워크 옛 2층 · 카이와',
  [mahina]: '서프잭 · 마히나 앤 선즈와 수영장',
  [alle]: '카이올루 403 · 알레그리니 델리',
  [whalers]: '루어스 352 · 옛 웨일러스',
  [subway]: '비치워크 L130 · 옛 서브웨이',
  [outlet]: '쿠히오 2208 · 기념품',
  [pantry]: '알라 와이 2211 · 알로하 드라이브 입구',
  [corner72]: '루어스 408 · 1층',
  [siam]: '루어스 408 · 2층 식당',
  [bac]: '루어스 408 · 2층 바',
  [coffeeShop]: '로열 하와이안 330 · 카페',
  [lewersShop]: '루어스 310 · 폐업 전 모습',
  [villageShop]: '쿠히오 빌리지 2463 · C1',
  [nail]: '쿠히오 2229 · 네일숍',
  [sole]: '쿠히오 2229 · 샌들 매장',
  [inkShop]: '쿠히오 2229 · 200호 전용 계단',
  [mac]: '쿠히오 2237 · 패스트푸드',
  [noa]: '로열 하와이안 345 · 101호',
  [collective]: '로열 하와이안 345 · 102호 갤러리',
  [sam]: '로열 하와이안 353 · 2020–22년 골목',
  [skewer]: '로열 하와이안 353 · 2025년 야외 그릴',
  [honolua]: '반얀 코트 2층 280호 · 2021–23년 모습',
  [aroma]: '칼라카우아 2300 · 로비와 수영장 카페',
  [earls]: '칼라카우아 2280 · 1층 안내대와 2층 식당',
  [ohana]: '사라토가 339 · 타투와 피어싱',
  [eggs]: '사라토가 343 · 기념품과 주문대',
  [arnold]: '사라토가 339 · 골목 안쪽 바',
  [inn]: '비치워크 280 · 1층 안내대',
  [bills]: '비치워크 280 · 과거 카페',
  [gallery]: '비치워크 280 · 과거 갤러리',
  [gem]: '비치워크 280 · 101호 사진 기준',
  [rock]: '비치워크 280 · 1층 록숍',
  [tommy]: '비치워크 298 · 1층 의류 매장',
  [ihop]: '와이키키 말리아 · IHOP 대기실과 창가 홀',
  [rivals]: '와이키키 말리아 · 라이벌스 스포츠 라운지',
  [nature]: '413 시사이드 2층 · 프렌치 다이닝',
  [tapas]: '407 시사이드 2층 · 바',
  [aloh]: '407 시사이드 1층 · 카페',
  [zigu]: '413 시사이드 1층 · 중정과 사케 바',
  [butcher]: '마린 서프 · 더 부처 바',
  [aloha]: '마린 서프 · 알로하 스테이크 하우스',
  [desk]: '라우울라 모퉁이 · 투어 안내',
  [lobby]: '공동 현관 · 레이레이 주얼리 303호',
  [ramp]: '라우울라 · 쇼핑 플라자 주차장',
  [wind]: '시사이드 334 · 103호',
  [marketWalk]: '시사이드 325 · 시장 보행로',
  [garage]: '시사이드 325 · 주차장 입구',
  [bario]: 'STIX 지하 · 바리오 라멘',
  [noodle]: 'STIX 지하 · 호놀룰루 누들',
  [han]: '리리아 104호 · 한노다이도코로',
  [gyu]: '루어스 307 · 규카쿠 2017년 실내',
  [wave]: '쿠히오 2260 · 2017년 당시의 바',
  [kahuna]: '오히아 호텔 · 다 빅 카후나 시절',
  [meet]: '오히아 호텔 · 2025년 티키스 미팅 스폿',
  [hale]: '쿠히오 2310 · 137호 타투 스튜디오',
  [mosa]: '라우울라 거리 2238 · MOSA!',
  [desi]: '로열 하와이안 다이닝 플라자 · 2024년 카레 창구',
  [leo]: '로열 하와이안 다이닝 플라자 · 2024년 그리스 음식 창구',
  [italy]: '로열 하와이안 애비뉴 349',
  [harumi]: '로열 하와이안 애비뉴 339 · 101호',
  [islandBurger]: '와이키키 쇼핑 플라자 · 1층 102호',
  [ross]: '시사이드 333 · 로스',
  [golf]: '시사이드 333 · 오하나 골프 110호',
  [topped]: '로열 하와이안 333 · 주문창',
  [cuckoo]: '로열 하와이안 333 · 야외 마당',
  [hys]: '쿠히오 2440 · 와이키키 파크 하이츠',
  [ululani]: '시사이드 349 · 하얏트 센트릭',
  [grind]: '쿠히오 2443 · 카페',
  [brunch]: '릴리우오칼라니 204 · 스시 스폿과 공용',
  [uplift]: '카이울라니 209 · 9호',
  [nene]: '카이울라니 209 · 12호',
  [greek]: '카이울라니 150 · 1층',
  [wash]: '카이울라니 150 · 2018년 복원',
  [suzies]: '카이울라니 151 · 1층',
  [ocean]: '쿠히오 2449 · 조리실 시점',
  [sunGrill]: '릴리우오칼라니 140 · 푸드트럭',
  [monarch]: '퍼시픽 모나크 · 프린스 에드워드 쪽',
  [grove]: '울루니우 151 · 2025년 테라스',
  ...Object.fromEntries(Object.entries(units).map(([name, unit]) => [name, '카이울라니 159 · ' + unit[3]])),
  [tees]: '루어스 226 · 109호',
  [abc]: '루어스 226 · 100호',
  [chang]: '로열 하와이안 센터 · A105',
  [coco]: '루어스 226 · L124 복원',
  [nalu]: '루어스 226 · 날루 카페',
  [escapeRoom]: '루어스 227 · 구 R112 로비 (폐업)',
  [burger]: '쿠히오 푸드홀 · 버거 카운터',
  [pina]: '쿠히오 푸드홀 · 칸티나',
  [gin]: '비치워크 255 · 긴자 바이린',
  [ara]: '비치워크 255 · 아란치노',
  [ice]: '비치워크 247 · 100호',
  Dior: '칼라카우아 2181 · 1층',
  'Bottega Veneta': '로열 하와이안 센터 B동 · 1층',
  Carludovica: '루어스 227 · 모자 매장',
  'Lemuria Crystal Shop': '비치워크 · 원석 매장',
  'Pull-In': '비치워크 · 의류 매장',
  Taormina: '비치워크 1층 · 1번',
  'Yard House': '비치워크 1층 · 14번',
  Starbucks: '타깃 1층 · 쇼핑몰 쪽',
  Target: '쿠히오 2345 · 1층 식료품',
  'Starbucks Royal Hawaiian': '로열 하와이안 센터 1층 A-104',
  'Starbucks A102': '메리어트 해변 쪽',
  'Starbucks Marriott Lobby': '메리어트 로비',
  'ABC Stores 17': '하얏트 136호 · 카이울라니 맞은편',
  'ABC Stores 35': '레몬 로드',
  'ABC Stores 52': '코아 애비뉴',
  [beachGrill]: '쿠히오 비치 · 2476 Kalākaua 1층',
  'Kings & Queens': '하얏트 1층 113호 · Asato’s',
  alo: '센터 오브 와이키키 · 1층 C-130',
  SWIM: '하얏트 3층 · 풀사이드 바',
  SHOR: '하얏트 3층 · 조식 홀',
  'Hawaii Swim Collective': '아웃리거 1층 · 위치 추정',
  'SoHa Living': '아웃리거 안내도 기준',
  'Kai Aloha Supply': '아웃리거 103호',
  'Florence Marine X': '아웃리거 104호',
  [beach]: '비치워크',
  [marriott]: '메리어트',
  [outrigger]: '아웃리거',
  'Musubi Cafe Iyasume Monarch': '퍼시픽 모나크',
  'Musubi & Bento IYASUME': '씨사이드',
  'Musubi Cafe Iyasume': '비치워크',
  'Slice of Waikiki': '씨사이드',
  'Slice of Waikiki Pizza': '옛 쿠히오 창구 · 이전 전',
  'Il Gelato Hawaii': '쿠히오 · 로열 하와이안',
  'Il Gelato': '루워스',
  'Waffle and Berry': '쇼핑 플라자 지하',
}
const slug = (name) =>
  name
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\u0300-\u036f’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
const $ = (id) => document.getElementById(id)
export function retailControls(rooms) {
  let nearest = null,
    visit = null,
    nav
  const viewpoints = document.createElement('select')
  viewpoints.id = 'diningViews'
  viewpoints.hidden = true
  viewpoints.setAttribute('aria-label', '매장 안에서 위치 이동')
  function viewpoint(key) {
    const spots = roomViews[visit?.room.name]
    if (!spots || !Object.hasOwn(spots, key)) return
    const [, x, z, yaw, pitch, level = 0] = spots[key]
    Object.assign(visit, { x, z, yaw, pitch, level })
    Object.assign(nav.s, { yaw, pitch })
  }
  viewpoints.onchange = () => {
    viewpoint(viewpoints.value)
    viewpoints.value = ''
    $('jump').click()
  }
  const glass = { value: 1 }
  const enter = document.createElement('button')
  enter.id = 'enterShop'
  enter.className = 'glass'
  enter.hidden = true
  function near(room) {
    if (nearest === room) return
    nearest = room
    enter.hidden = !room
    if (room) enter.textContent = room.name.replace(/ +/g, ' ') + ' · 들어가기'
  }
  function leave() {
    if (!visit) return
    Object.assign(nav.s, { yaw: visit.savedYaw, pitch: visit.savedPitch })
    document.body.classList.remove('visiting')
    visit = null
    viewpoints.hidden = true
    nearest = null
    enter.hidden = true
  }
  function start(room) {
    if (!room) return
    const chamfer = room.main?.name === hyattMarket
    room = room.main || room
    if (room.atHit) room.activate()
    nav.stop()
    const spots = roomViews[room.name]
    viewpoints.hidden = !spots
    viewpoints.replaceChildren()
    if (spots) {
      viewpoints.add(new Option((branchLabels[room.name] || room.name) + ' · 실내 위치 이동…', ''))
      for (const [key, [label]] of Object.entries(spots)) viewpoints.add(new Option(label, key))
    }
    const { s } = nav
    visit = {
      room,
      level: 0,
      x: room.spec.entry + (fronts[room.name]?.[1] ?? 0),
      z: -0.37,
      yaw: 0,
      pitch: -0.08,
      savedYaw: s.yaw,
      savedPitch: s.pitch,
    }
    s.yaw = 0
    s.pitch = -0.08
    if (room.name === loco || Object.hasOwn(arcViews, room.name) || Object.hasOwn(kaioluViews, room.name) || Object.hasOwn(districtViews, room.name) || Object.hasOwn(kioskViews, room.name) || Object.hasOwn(kuhioViews, room.name) || Object.hasOwn(cooperViews, room.name) || Object.hasOwn(marineViews, room.name) || Object.hasOwn(lauViews, room.name) || Object.hasOwn(passageViews, room.name) || room.name === bario || room.name === noodle || room.name === han || room.name === ihop || room.name === rivals || room.name === gyu || Object.hasOwn(kuhioBarViews, room.name) || room.name === mosa || Object.hasOwn(plazaViews, room.name) || Object.hasOwn(restaurantViews, room.name) || Object.hasOwn(avenueViews, room.name) || Object.hasOwn(royalViews, room.name) || room.name === honolua || room.name === aroma || room.name === earls || Object.hasOwn(saratogaViews, room.name) || Object.hasOwn(walk280Views, room.name) || Object.hasOwn(northViews, room.name) || room.name === islandBurger || Object.hasOwn(seasideViews, room.name) || Object.hasOwn(laneViews, room.name) || room.name === hys || room.name === ululani || Object.hasOwn(hallViews, room.name) || Object.hasOwn(courtSites, room.name) || Object.hasOwn(westViews, room.name) || room.name === tees || room.name === chang || Object.hasOwn(bagViews, room.name) || Object.hasOwn(lewersViews, room.name) || Object.hasOwn(walkViews, room.name) || Object.hasOwn(targetViews, room.name) || room.name === grind || room.name === brunch || room.name === uplift || room.name === nene || room.name === greek || room.name === wash || room.name === suzies || room.name === ocean || room.name === sunGrill || Object.hasOwn(lunchSites, room.name) || Object.hasOwn(units, room.name) || room.name === beachGrill || room.name === 'Kings & Queens' || room.name === 'Dean & Deluca' || room.name.startsWith('ABC Stores ')) viewpoint('entry')
    if (room.name === art) {
      // Enter at the nearer of the two gallery openings.
      const along = (s.x - room.point.x) * room.side.x + (s.z - room.point.z) * room.side.z
      if (along < 0) visit.x = -arcViews[art].entry[1]
    }
    if (chamfer) viewpoint("kaiulani")
    if (room.spec.deck) viewpoint(room.name === 'SWIM' ? 'entry' : 'shor')
    enter.textContent = room.name.replace(/ +/g, ' ') + ' · 거리로 나가기'
    enter.hidden = false
    document.body.classList.add('visiting')
  }
  enter.onclick = () => (visit ? leave() : start(nearest))
  function bind(controller, query, map) {
    nav = controller
    const { s, tick, go, mode, tour } = nav
    const options = new Map()
    const select = document.createElement('select')
    select.id = 'shopList'
    select.setAttribute('aria-label', '매장 앞으로 이동')
    select.add(new Option('매장 앞으로 이동…', ''))
    function approach({ point, n, side, w, spec, name }) {
      const distances = Object.hasOwn(fronts, name) || name.startsWith('ABC Stores ')
        ? [4.31, 3.68, 5.17, 2.59, 2.28, 1.85, 5.71, 6.4, 1.35]
        : spec.featured
          ? [2.59, 2.28, 3.68, 4.31, 5.17, 1.85, 5.71, 6.4, 1.35]
          : [3.65, 4.25, 3.1, 2.55, 5, 1.8, 5.7, 6.4, 1.3]
      if (name === brunch || name === grind) {
        const p = point.clone().addScaledVector(n, name === brunch ? 5.16 : 3.89)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === ihop || name === rivals) {
        const p = point.clone().addScaledVector(n, name === ihop ? 6.183 : 5.29)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === loco) {
        const p = point.clone().addScaledVector(n, 5.53).addScaledVector(side, maliaCornerViews[loco].entry[1])
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === art) {
        const p = point.clone().addScaledVector(n, 5.52).addScaledVector(side, arcViews[art].entry[1])
        if (!map.blocked(p.x, p.z)) return p
      }
      if (upstairsWalk(name) || name === siam || name === bac) {
        const p = point.clone().addScaledVector(n, 6.69)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(arcViews, name) || Object.hasOwn(kaioluViews, name) || Object.hasOwn(districtViews, name) || Object.hasOwn(kioskViews, name) || Object.hasOwn(kuhioViews, name) || Object.hasOwn(cooperViews, name) || Object.hasOwn(marineViews, name) || Object.hasOwn(lauViews, name)) {
        const p = point.clone().addScaledVector(n, name === ramp ? 4.96 : 4.64)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === marketWalk || name === garage) {
        const p = point.clone().addScaledVector(n, 6.26).addScaledVector(side, name === marketWalk ? 3.45 : -3.19)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === han) {
        const p = point.clone().addScaledVector(n, 4.72).addScaledVector(side, -0.94)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === bario || name === noodle || name === gyu) {
        const p = point.clone().addScaledVector(n, 6.28)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(kuhioBarViews, name)) {
        const p = point.clone().addScaledVector(n, name === hale ? 4.56 : name === wave ? 5.47 : 6.15)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === mosa) {
        const p = point.clone().addScaledVector(n, 5.28).addScaledVector(side, 3.45)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(plazaViews, name)) {
        const p = point.clone().addScaledVector(n, 6.1)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(restaurantViews, name) || Object.hasOwn(avenueViews, name) || Object.hasOwn(royalViews, name) || name === honolua || name === aroma) {
        const p = point.clone().addScaledVector(n, 7.27)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === earls) {
        const p = point.clone().addScaledVector(n, 7.21).addScaledVector(side, -1.38)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(saratogaViews, name)) {
        const p = point.clone().addScaledVector(n, name === eggs ? 6.18 : 5.47)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(walk280Views, name)) {
        const p = point.clone().addScaledVector(n, name === gem ? 5.98 : 6.17)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(northViews, name)) {
        const p = point.clone().addScaledVector(n, name === rock ? 6.98 : 7.34)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === islandBurger) {
        const p = point.clone().addScaledVector(n, 6.97).addScaledVector(side, 1.886)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(seasideViews, name)) {
        const p = point.clone().addScaledVector(n, name===ross?6.95:5.63)
        if (!map.blocked(p.x,p.z)) return p
      }
      if (Object.hasOwn(laneViews, name)) {
        for (const d of [4.59, 3.65, 2.8]) {
          const p = point.clone().addScaledVector(n, d).addScaledVector(side, name === topped ? -5.36 : 2.65)
          if (!map.blocked(p.x, p.z)) return p
        }
      }
      if (Object.hasOwn(hallViews, name)) {
        const p = point.clone().addScaledVector(n, 5.82).addScaledVector(side, name === burger ? 3.67 : -3.67)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(courtSites, name)) {
        const p = point.clone().addScaledVector(n, name === nalu ? 6.74 : name === coco ? 5.49 : 4.76)
        if (name !== coco) p.addScaledVector(side, name === nalu ? -1.98 : -1.46)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(westViews, name)) {
        const p = point.clone().addScaledVector(n, name === ice ? 4.29 : 6.57)
        if (name === ice) p.addScaledVector(side, -2.28)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === chang || name === abc || name === tees) {
        const p = point.clone().addScaledVector(n, name === chang ? 6.768 : 5.314)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === 'Dior' || name === 'Bottega Veneta') {
        const p = point.clone().addScaledVector(n, name === 'Dior' ? 6.64 : 4.96)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === uplift || name === nene) {
        const p = point.clone().addScaledVector(n, 4.13).addScaledVector(side, name === uplift ? 2.73 : -0.67)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === greek || name === wash || name === suzies) {
        const p = point.clone().addScaledVector(n, 4.179)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (name === ocean) {
        const p = point.clone().addScaledVector(n, 2.37).addScaledVector(side, -3.84)
        if (!map.blocked(p.x, p.z)) return p
      }
      if (Object.hasOwn(lunchSites, name)) {
        const shots = name === monarch ? [[5.9, 2.46], [5.61, 0]] : [[5.87, 3.616], [4.306, 2.26]]
        for (const [d, dx] of shots) {
          const p = point.clone().addScaledVector(n, d).addScaledVector(side, dx)
          if (!map.blocked(p.x, p.z)) return p
        }
      }
      if (Object.hasOwn(units, name)) {
        // Keep the camera beside the palm and the queue at the 108 door.
        const dx = name === aloCafe ? -1.57 : name === smoke ? 0.51 : units[name][1]
        for (const d of [3.52, 3.05, 2.6, 4.18]) {
          const p = point.clone().addScaledVector(n, d).addScaledVector(side, dx)
          if (!map.blocked(p.x, p.z)) return p
        }
      }
      if (name === 'Starbucks Royal Hawaiian' || name === 'Starbucks A102' || name === 'Starbucks Marriott Lobby') {
        for (const d of [6.67, 5.4, 4.31, 3.1]) {
          const p = point.clone().addScaledVector(n, d)
          if (!map.blocked(p.x, p.z)) return p
        }
      }
      if (name === 'Kings & Queens') {
        const p = point.clone().addScaledVector(n, 5.1).addScaledVector(side, 1.75)
        if (!map.blocked(p.x, p.z)) return p
      }
      // The covered terrace puts the sliding pair to the right of centre.
      if (name === beachGrill) {
        const p = point.clone().addScaledVector(n, 5.68).addScaledVector(side, 1.35)
        if (!map.blocked(p.x, p.z)) return p
      }
      for (const dx of [0, -0.14, 0.14, -0.31, 0.31, -0.45, 0.45]) {
        for (const d of distances) {
          const p = point
            .clone()
            .addScaledVector(n, d)
            .addScaledVector(side, dx * w)
          if (!map.blocked(p.x, p.z)) return p
        }
      }
    }
    const chosen = [...rooms].filter((r) => r.name && !r.main && r.spec.type !== 'lobby' && (r.point.y < 3 || upperTenant(r.name)))
    chosen.sort(
      (a, b) =>
        Number(!!b.spec.featured) - Number(!!a.spec.featured) ||
        b.w - a.w ||
        a.name.localeCompare(b.name, 'en'),
    )
    for (const room of chosen) {
      // The two unresolved street tags must not take the Beach Walk bookmark.
      if (room.name === 'Honolulu Cookie Company' || room.name === 'ABC') continue
      const key = room.name === inkShop ? 'skin-factory-tattoo' : lauKeys[room.name] ?? passageKeys[room.name] ?? slug(room.name === beach ? 'Honolulu Cookie Company' : room.name)
      if (!key || options.has(key)) continue
      room.start = approach(room)
      if (!room.start) continue
      options.set(key, room)
      const option = new Option(room.name, key)
      if (branchLabels[room.name]) option.label = room.name + ' · ' + branchLabels[room.name]
      select.add(option)
    }
    const sorted = [...select.options]
      .slice(1)
      .sort(
        (a, b) =>
          Number(options.get(b.value).spec.featured) - Number(options.get(a.value).spec.featured) ||
          a.text.localeCompare(b.text, 'en'),
      )
    select.append(...sorted)
    $('choices').before(viewpoints, select)
    $('hud').append(enter)
    function indoorButton(id, title, path) {
      const button = document.createElement('button')
      button.id = id
      button.className = 'indoor'
      button.innerHTML =
        '<i><svg viewBox="0 0 24 24"><path d="' + path + '"/></svg></i><span>' + title + '</span>'
      $('air').before(button)
      return button
    }
    const turn = indoorButton('shopTurn', '뒤돌기', 'M4 12a8 8 0 1 1 2.4 5.7M4 5v7h7')
    turn.onclick = () => {
      if (!visit) return
      s.yaw += Math.PI
      s.pitch = -0.04
    }
    const compare = indoorButton('compareGlass', '유리 반사', 'M3 3h18v18H3ZM12 3v18M6 11l3-3m6 8 3-3')
    const label = document.createElement('label')
    label.textContent = '쇼윈도 반사'
    const toggle = document.createElement('input')
    toggle.type = 'checkbox'
    toggle.id = 'shopGlass'
    toggle.checked = query.get('glass') !== '0'
    toggle.onchange = () => {
      glass.value = Number(toggle.checked)
      compare.setAttribute('aria-pressed', String(toggle.checked))
    }
    compare.onclick = () => toggle.click()
    toggle.onchange()
    label.append(toggle)
    $('hide').before(label)
    const help = document.createElement('p')
    help.textContent =
      '위치 이동에서 매장을 고르거나 유리 앞에서 들어가기를 누르세요. 내부에서는 조이스틱이나 WASD로 이동합니다. 뒤돌기로 거리를 바라보고 유리 반사를 켜고 끄며 비교해 보세요.'
    $('controls').append(help)
    function jump(room) {
      room.activate?.()
      nav.go('walk')
      const { point, start: p } = room
      const target = room.name === art ? point.clone().addScaledVector(room.side, arcViews[art].entry[1]) : Object.hasOwn(passageViews, room.name)
        ? point.clone().addScaledVector(room.side, passageViews[room.name].entry[1])
        : room.name === mosa ? point.clone().addScaledVector(room.side, 3.43) : Object.hasOwn(laneViews, room.name)
        ? point.clone().addScaledVector(room.side, room.name === topped ? -5.36 : 2.65)
        : point
      Object.assign(s, {
        x: p.x,
        z: p.z,
        y: map.floor(p.x, p.z) + 1.85,
        yaw: room.name === beachGrill || room.name === 'Kings & Queens' ? Math.atan2(-room.n.x, room.n.z) : Math.atan2(target.x - p.x, p.z - target.z),
        pitch: upstairsWalk(room.name) ? 0.468 : room.name === siam || room.name === bac ? 0.482 : upperTenant(room.name) ? 0.625 : room.name === beachGrill ? 0.117 : room.name === 'Kings & Queens' ? 0.082 : 0.015,
      })
    }
    select.onchange = () => {
      const room = options.get(select.value)
      if (room) {
        $('jump').click()
        jump(room)
      }
      select.value = ''
    }
    nav.go = (key) => {
      leave()
      go(key)
    }
    nav.mode = (air) => {
      leave()
      mode(air)
    }
    nav.tour = () => {
      leave()
      tour()
    }
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') leave()
      if (e.code === 'Enter' && e.target === document.body && enter.getClientRects().length && !e.repeat)
        enter.click()
    })
    const original = slug(query.get('shop') || '')
    const requested = original === 'crackin-kitchen' ? slug(butcher) : original === 'hawaiian-asian-cafe' ? slug(aroma) : original === 'sacred-art-tattoo' ? slug(ohana) : original === 'gnc' ? 'target' : original === 'mes-bar-b-que' ? 'hanul-bbq' : original
    let initial = options.get(requested === 'abc' ? 'abc-stores-35' : requested)
    // Preserve the old bookmark as an exterior view of the boarded corner.
    let closedCorner = original === 'seaside-bar-grill'
    nav.tick = (dt) => {
      if (closedCorner) {
        closedCorner = false
        nav.go('walk')
        const x = 3.81, z = -342.83
        Object.assign(s, { x, z, y: map.floor(x, z) + 1.85, yaw: 0.806, pitch: 0.109 })
      }
      if (initial) {
        jump(initial)
        if (query.get('inside') === '1') {
          start(initial)
          if (query.get('look') === 'street' && !initial.spec.deck) {
            s.yaw = Math.PI
            visit.setback = true
          } else viewpoint(query.get('look'))
        }
        initial = null
      }
      if (!visit) return tick(dt)
      const k = (name) => Number(s.keys.has(name))
      const yaw = (s.yaw = s.yaw + (k('ArrowRight') - k('ArrowLeft')) * dt * 1.4)
      visit.yaw = yaw
      visit.pitch = s.pitch = MathUtils.clamp(s.pitch + (k('ArrowUp') - k('ArrowDown')) * dt, -1.5, 1.45)
      const step = dt * 1.62
      const f = k('KeyW') - k('KeyS') + s.joy[1],
        r = k('KeyD') - k('KeyA') + s.joy[0]
      const x = visit.x + step * (Math.sin(yaw) * f + Math.cos(yaw) * r)
      const z = visit.z + step * (Math.sin(yaw) * r - Math.cos(yaw) * f)
      const { spec } = visit.room
      const free = (a, b) =>
        (spec.type !== 'corner' || (a < 13.75 - (b * 6) / 23 && a > -13.73 && (b > -13.08 || a > 6.55))) &&
        (visit.room.name === hyattMarket ? marketFloor(a,b) : Math.abs(a) < spec.width * 0.5 - 0.23) &&
        b > -spec.depth + 0.29 &&
        b < -0.21 &&
        clearFloor(visit.room, a, b, visit.level)
      // Wait for the first layout pass so shared links never put a viewer
      // inside a display. Follow only the clear run from the entrance.
      if (visit.setback && visit.room.obstacles) {
        while (visit.z > -2.45 && free(visit.x, visit.z - 0.1)) visit.z -= 0.1
        visit.setback = false
        return
      }
      if (free(x, visit.z)) visit.x = x
      if (free(visit.x, z)) visit.z = z
      if (spec.split) visit.level = levelAt(visit.room, visit.x, visit.z, visit.level)
    }
  }
  return {
    bind,
    near,
    glass,
    get visit() {
      return visit
    },
  }
}
