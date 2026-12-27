# Waikīkī Digital Twin

[와이키키 3D 시뮬레이터 열기](https://ksh900222.github.io/Waikiki-Digital-Twin/) · [자동 비행](https://ksh900222.github.io/Waikiki-Digital-Twin/?auto=1) · [해변 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=beach&auto=1) · [바다 수영](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=bay&auto=1) · [일몰](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=west&time=sunset)

와이키키 베이와 쿠히오 비치에서 칼라카우아 거리, 인터내셔널 마켓 플레이스, 알라와이 운하까지 탐색하는 WebGL 2 시뮬레이터입니다. [괌 프로젝트](https://github.com/ksh900222/Guam-Digital-Twin)의 조작 방식과 일부 렌더링 자산을 활용했습니다.

기본 주소는 휴대폰과 컴퓨터 모두 최신 장면을 엽니다. [카이울라니 수영장 야경](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=pool&time=23:15&speed=0)에서 아래쪽 **속도** 버튼을 확인할 수 있습니다. [비교용 구버전](https://ksh900222.github.io/Waikiki-Digital-Twin/?classic=1)에는 복원한 수영장과 정원이 없습니다. 구버전에서 **최신 버전으로 →**를 누르면 비교를 시작한 시점으로 돌아갑니다.

## 매장 둘러보기

[셰러턴 상가 · 크록스](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=crocs&time=15:30&speed=0) · [하와이안 캐주얼스 내부](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=hawaiian-casuals&inside=1&time=21:00&speed=0) · [저스트 펀 삭스](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=just-fun-socks&inside=1) · [카이 프레시](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=kai-fresh) · [Hy’s](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=hys-steakhouse&inside=1)

1. **위치 이동**에서 **매장 앞으로 이동**을 선택합니다. 거리에서 매장 정면을 바라봐도 입장 버튼이 나타납니다.
2. **들어가기**를 누릅니다. 조이스틱이나 WASD로 이동하고 화면을 끌어 둘러봅니다. 창문 쪽으로 돌아보면 거리 풍경을 볼 수 있습니다. **거리로 나가기** 또는 Esc로 돌아갑니다.
3. 바깥에서 옆으로 걸으며 쇼윈도에 비친 풍경을 확인합니다. 시계로 시간을 바꾸거나 **환경 설정 → 쇼윈도 반사**를 꺼서 차이를 비교합니다. [같은 시각의 크록스 창에서 반사 끄기](https://ksh900222.github.io/Waikiki-Digital-Twin/?shop=crocs&glass=0&time=15:30&speed=0)

매장의 크기와 앞면은 지도상의 건물 및 보행로에 맞췄습니다. [셰러턴 1층 안내도](https://collectionsofwaikiki.com/maps/princess-kaiulani/)의 25번과 41번 위치, [구글 어스의 지붕과 통로](https://earth.google.com/web/@21.2772167,-157.8259785,0a,236d,35y,0h,0t,0r), [하와이안 캐주얼스 영업 공간 영상](https://www.youtube.com/watch?v=yqIsvNI8ESk&t=310s)을 함께 참고했습니다. 식당은 [Hy’s 공식 좌석 배치도](https://hyswaikiki.com/wp-content/uploads/2024/07/HYS-STEAK-HOUSE-FLOOR-PLAN.pdf)의 입구, 바, 부스석과 그릴 위치를 기준으로 배치했습니다. 평면도의 축척과 가구 치수는 추정값입니다. 개별 지점 사진이 없거나 내부가 가려진 곳은 업종별 모형과 추정 치수를 사용합니다. 매장 목록은 현장 영업 여부나 정확한 입점 층을 보장하지 않습니다.

가까운 매장만 진열장, 상품, 가구를 생성합니다. 창의 네 모서리를 통과하는 시야에 맞춰 같은 3D 공간을 그리고 실내에서는 그 공간의 카메라를 직접 조작합니다. 광원은 태양 방향과 유리 입사각, 천장 조명에 따라 바뀝니다. 거리 반사는 한 번에 가까운 한 평면만 계산합니다. 먼 유리나 방향이 다른 유리는 하늘 반사로 근사합니다.

로컬 서버에서 `node tools/shops-browser.js --all`로 매장별 입장과 퇴장, `WK=1 node tools/shops-browser.js`로 모바일 WebKit의 이동과 유리 설정을 확인합니다. `SIMULATOR_URL`에 끝 슬래시를 포함한 기본 주소를 지정할 수 있습니다.

## 하와이 시각과 밤하늘

[해변에서 해 지는 모습 보기](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=wash&time=18:14&look=sun&speed=360) · [셰러턴 풀사이드의 저녁](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=garden&time=18:28&speed=360) · [시리우스가 지나는 밤하늘](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=wash&time=21:00&look=stars&speed=600) · [달빛이 비치는 바다](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=wash&date=2026-04-02&time=05:00&look=moon&speed=60)

오른쪽 위 **시계**에서 하와이 날짜와 시각을 바꿉니다. 기본은 2026년 3월 21일 60배속입니다. 실제 1초에 현지 시각이 1분씩 흐릅니다. **현재 시각**을 누르면 기기 시계를 기준으로 하와이 현지 시각(HST, UTC−10)에 맞춰집니다. **시간 흐름**은 정지 또는 1·60·360·600·1,440배로 조절합니다. 시간 설정은 걷기, 차량, 바람과 파도의 속도에 영향을 주지 않습니다.

**일출**과 **노을**은 선택한 날짜의 일출 직후와 일몰 직전으로 이동합니다. 태양·달·별 버튼은 시선을 한 번 돌립니다. 시점이 그대로 유지되어 천체가 움직이는 모습을 볼 수 있습니다. 건물과 나무가 시야를 가릴 수 있습니다. 별 보기는 하늘이 어두워지면 활성화됩니다. 시각에 따라 태양과 달이 그림자와 수면 반사를 바꾸고, 해 질 무렵 가로등과 수영장 조명이 켜지며 객실마다 점등 시점이 달라집니다. 빛의 세기와 점등 순서는 시각적 근삿값입니다.

와이키키 중심부(북위 21.277°, 서경 157.827°)에서 SunCalc로 태양과 달의 위치 및 달의 밝은 면을 계산합니다. [NASA HEASARC의 예일 밝은별 목록 제5판](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html)에서 겉보기 등급 4.5 이하인 903개 항목을 사용했습니다. 폭발 시 등급이 기록된 T CrB는 제외했습니다. J2000 좌표에 세차와 지방항성시를 적용하며 별의 고유운동·굴절·변광은 생략합니다. 달 표면은 [NASA CGI Moon Kit](https://science.nasa.gov/svs/cgi-moon-kit/)의 LROC 색상 지도(NASA/GSFC/Arizona State University)를 사용합니다.

## 해변에서 운하까지

[카이 프레시에서 수영장까지](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=passage&time=13:20&auto=1&quality=high) · [정원 입구](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=tiki&time=13:20) · [차량 진입로](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=arrival&time=13:20) · [수영장에서 쿠히오 해변까지](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=to-sea&time=13:20&auto=1) · [파도와 모래](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=wash&time=13:20)

휴대폰에서는 왼쪽 이동 패드나 화면 왼쪽을 누른 채 원하는 방향으로 미세요. 멀리 밀수록 빨라지고 손을 떼면 멈춥니다. 오른쪽을 드래그해 시선을 돌리면서 동시에 움직일 수 있습니다. 항공뷰에서는 화면 중앙에서 두 손가락을 모으면 올라가고 벌리면 내려갑니다.

하단의 **속도** 버튼이나 **R** 키로 이동 속도를 1배, 2배, 4배, 8배 순으로 바꿉니다. Shift를 누르는 동안 최대 8배까지 가속합니다. 속도 조절은 직접 걷기, 수영, 비행과 자동 투어에 적용됩니다. 수영장부터 약 218m를 걷는 코스는 시뮬레이터용으로 설정한 경로입니다.

[호텔과 상가의 위성 영상](https://earth.google.com/web/@21.2772167,-157.8259785,0a,236d,35y,0h,0t,0r), [호텔 입구와 수영장 보행 영상](https://www.youtube.com/watch?v=DPV5Tx5hfbw&t=17s), [현관 사진](https://milestomemories.com/review-sheraton-princess-kaiulani/), [모아나 앞 해변 영상](https://www.youtube.com/watch?v=DPV5Tx5hfbw&t=986s)을 대조했습니다. 촬영 시점은 서로 다릅니다. 목각상과 난간, 상점 진열, 서핑보드 보관 위치, 객실 마감은 장면에 맞춰 재구성했습니다. 바다는 해안선으로부터의 거리에 따라 물결, 포말, 모래와 빛의 산란을 표현하며 실제 조석 자료를 사용하지 않습니다. 선체, 보드, 바위, 목각상은 Blender에서 `tools/island_furniture.py`로 생성합니다.

[새 웹 버전 열기](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html) · [하얏트](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=arcade) · [해변 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=beach&auto=1) · [쿠히오 거리 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=kuhio-ave&auto=1) · [알라와이 운하 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=canal&auto=1)

[수영장 수직 항공뷰](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool-plan&quality=high&time=12:20) · [셰러턴 수영장](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool&quality=high&time=12:20) · [상가에서 수영장까지](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=princess&quality=high&time=12:20&auto=1) · [객실 쪽 전망](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool-view&quality=high&time=12:20)

[코나 커피와 호놀룰루 쿠키](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=kona) · [에비노미 안뜰](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=ebinomi) · [레이로우](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=laylow) · [와이키키 비즈니스 플라자](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=business) · [서클 호텔](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=circle)

칼라카우아와 쿠히오를 중심으로 일부 외관을 사진과 대조했습니다. [에비노미 위치 안내](https://www.ebinomi.net/locations.htm)를 참고해 마루가메 뒤 안뜰에 매장을 배치했습니다. 건물과 점포를 모두 개별 확인하지는 못했습니다. 지점별 자료가 부족한 곳은 지도 기반 외곽선에 업종별로 추정한 문과 차양을 조합합니다. 새 버전의 상가에는 입체 모형을 사용합니다. 추가된 시점에서 기존 버전을 선택하면 인근의 기존 시점으로 이동합니다.

새 버전은 오후 4시 40분부터 시작합니다. 하단 **위치 이동**에서 60개 시점을 선택할 수 있습니다. **구버전 비교 ↗** 버튼은 현재 선택한 장소와 날짜·시각·시간 배속으로 기존 웹을 새 탭에서 엽니다. 셰러턴 발코니와 수영장 시점에서 기존 버전을 열면 카이울라니 상가 앞에서 시작합니다. 자유 보행 중에는 선택한 장소의 출발점으로 돌아갑니다. 두 화면에서 이동 중인 사람과 차량은 시점에 따라 달라집니다.

- 원래의 보행 경계, 지형과 건물 윤곽을 공유합니다. 알라와이 운하 약 528m, 쿠히오 거리 약 315m의 보행 경로를 추가했습니다. 걷기나 시선 조작으로 자동 투어를 멈출 수 있습니다.
- Blender Cycles에서 건물 윤곽과 높이를 따라 지면에 들어오는 하늘빛과 벽의 반사광을 계산했습니다. 일조, 그림자, 점등과 수면은 실시간으로 변합니다. 객실 발코니는 멀리서 Cycles 외벽 이미지를 사용하고 가까이에서는 별도 입체 난간과 슬래브를 더합니다. 파라솔과 쿠션, 화분은 Blender로 만든 공유 메시입니다.
- 기본 건물과 지형, 공통 재질은 상주합니다. 80m 단위로 나눈 180개 파일에는 세부 형상 배치와 고해상도 지면 조명이 들어 있습니다. 카메라와 이동 방향을 따라 구역을 미리 읽고, 구역 중심에서 228m 이상 멀어지면 인스턴스 버퍼를 해제합니다. 높이 155m를 넘으면 기본 도시만 표시합니다. 화면 밖이거나 높은 외벽에 가려진 세부 물체는 생략합니다.
- 색상, 조경, 간판, 매장 내부와 상품은 추정한 부분이 있습니다. 반복되는 외장과 실내는 공통 모형을 사용합니다. 매장 입장은 최신 웹 버전의 목록에서 지원합니다. 수영과 비행, 기존 투어는 그대로 사용할 수 있습니다.

### 카이울라니에서 쿠히오 해변까지

[상점가 모퉁이](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=kai-shops) · [모아나 수영장](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=moana-deck) · [반얀 코트](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=beach-bar) · [비스트로 통로](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=beachside) · [구조대 망루](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=lookout)

`public/island/site.js`에는 칼라카우아 애비뉴를 기준으로 한 미터 단위 배치가 들어 있습니다. [카이울라니 층별 안내도](https://collectionsofwaikiki.com/maps/princess-kaiulani/), [모아나 배치도](https://ipoolside-media.s3.amazonaws.com/site/moanasurfrider/images/attachment/Resort_Map.pdf), [호놀룰루시 A100](https://hands.ehawaii.gov/hands/api/opportunity-attachment?attachmentId=50037&id=27558#page=10)을 기존 OpenStreetMap 좌표와 맞췄습니다. [Google Earth 위성사진](https://earth.google.com/web/@21.2762595,-157.8265953,0a,317d,35y,0h,0t,0r)과 [상가 거리 사진](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=21.2769007,-157.8263447&heading=40&pitch=12&fov=100)으로 지붕과 출입구 방향을 대조했습니다.

[해변 영상](https://www.youtube.com/watch?v=KaZ9y2meOfg&t=158s), [파출소 옆 통로](https://www.youtube.com/watch?v=SLocovvJYeQ&t=36s), [호텔 사진](https://www.calypsointhecountry.com/what-i-loved-about-moana-surfrider/), [매점 차양 사진](https://joecoolhawaii.blog.jp/archives/1082215340.html), [카파에마후 안내](https://kapaemahu.com/wp-content/uploads/2022/07/Kapaemahu-Activity-Book-Dual-Language.pdf#page=25)에서 건물과 시설물을 확인했습니다. 촬영 연도가 서로 다릅니다. 난간과 발코니의 치수, 조경, 가구, 이동형 점포, 내장재, 조명은 사진 비례와 주변 자료에서 추정했습니다. 설계도의 신설 예정 보관대를 현재 시설로 가정하지 않았습니다.

사람과 차는 처음 배정된 형상, 색과 텍스처를 유지합니다. 멀어지면 같은 정점 중 일부를 연결해 그리는 삼각형 수를 줄입니다. 경로 끝이나 표시 거리 한계에서는 서서히 사라집니다. `node tools/distance-meshes.js`로 원본 모델에서 인덱스를 다시 생성하고 `SIMULATOR_URL=http://127.0.0.1:5010/ node tools/continuity-browser.js`로 거리별 외형 유지와 해변까지의 자동 산책을 검증합니다.

### 프린세스 카이울라니

[프린세스 윙에서 본 수영장과 모아나](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool-view&time=13:05&speed=0) · [밤에 내려다보는 정원](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool-corner&time=20:16&speed=0) · [아이나하우 9층 바다 전망](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=lanai&time=13:05&speed=0) · [발코니에 앉아서 보는 저녁](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=lanai-seat&time=19:12&speed=0)

발코니 안에서는 조이스틱이나 WASD로 움직이고 화면을 끌어 시선을 돌립니다. **전망 투어**는 그 자리에서 좌우와 아래를 보여 줍니다. **정원으로**를 누르면 수영장 옆 산책로로 내려갑니다. 공중에서 보이는 중심 시점은 바다와 수면이 한 화면에 들어오도록 시야각을 넓힙니다. 다른 장소로 이동하면 이전 시야각이 복원됩니다.

[객실 영상의 난간과 하얏트 방향](https://www.youtube.com/watch?v=yInoQhrxr1w&t=150s), [해질 무렵 난간 너머 모아나](https://www.youtube.com/watch?v=yInoQhrxr1w&t=187s), [풀사이드에서 본 두 동](https://www.youtube.com/watch?v=DPV5Tx5hfbw&t=100s)을 대조했습니다. 두 외벽의 길이와 방향은 지도상의 윤곽에서 잡고 발코니 돌출 폭, 층고, 촬영 위치는 영상에 나타나는 건물 간 겹침으로 추정했습니다. 특정 호실이나 치수를 실측한 모델은 아닙니다.

[호텔 상공](https://earth.google.com/web/@21.2771445,-157.8260556,0a,115d,35y,0h,0t,0r)의 타원형 수면과 정원 경계를 기준으로 무대, 바 앞 식사 공간, 수건 데스크의 위치를 정했습니다. [최근 영상의 카바나와 야간 수면](https://www.youtube.com/watch?v=yInoQhrxr1w&t=202s)을 참고해 목재 차양을 배치했습니다. 촬영 시기에 따라 달라지는 의자와 파라솔 배열은 한 가지 배치로 고정했습니다.

[셰러턴 상가 앞](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=biki-row&time=13:05&speed=0) · [로열 하와이안 센터 맞은편](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=bakery&time=13:05&speed=0)

[대로를 걷는 영상](https://www.youtube.com/watch?v=ZQfNQLNVCKc&t=249s)과 [식당 외관](https://www.youtube.com/watch?v=ZQfNQLNVCKc&t=411s)을 보고 상가 앞 생울타리와 돌 화단, 식당 위의 단차와 청록색 장식을 추가했습니다. 모아나의 세 돌출부와 지붕, 하얏트의 모서리와 발코니는 객실에서 보이는 방향에도 반영했습니다.

[밤 9시 수영장](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool&time=21:00&speed=0&hud=0) · [스플래시 바와 풀사이드](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=garden&time=21:00&speed=0) · [해 질 무렵부터 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/island.html?place=pool&time=18:28&speed=600&auto=1)

[풀사이드 영상 5분 8초](https://www.youtube.com/watch?v=lbo_Hi5omrI&t=308s), [객실에서 본 수영장](https://sowhatshouldwedo.com/oahu/oahu-hotels/sheraton-princess-kaiulani-princess-ocean-view/), [데크에서 찍은 사진](https://kurin8.com/sheraton-princess-kaiulani/)을 참고해 수중등과 스플래시 바 전구, 야자수와 호텔 외벽 조명을 배치했습니다. 수면을 비스듬히 보면 푸른 물 위에 전구와 파라솔이 비치고, 위에서 내려다보면 수중등이 비추는 바닥과 계단이 보입니다. 촬영 시기와 노출이 달라 광원 위치와 색은 추정했습니다.

휴대폰에서는 시야 안에 들어온 가까운 수영장에만 최대 448×256 또는 256×448 크기의 반사 화면을 사용합니다. 중정에서 멀리 떨어진 물체는 반사 대상에서 빼고, 시선과 조명이 고정되면 이전 반사를 재사용합니다. 물결은 계속 움직입니다. 해변으로 가면 바다에 주변 경관을 가로 288픽셀로 반사합니다. 화면 밖이나 건물에 가려진 난간과 화분은 작은 묶음으로 나눠 그리기를 건너뜁니다.

새 버전의 주소에 `&hud=0`을 붙이면 안내를 숨긴 채 시작합니다. 휴대폰은 화면을 터치하고 컴퓨터는 H 키를 누르거나 화면을 두 번 클릭하면 안내를 다시 표시합니다.

[Google 어스](https://earth.google.com/web/@21.27715,-157.826055,0a,260d,35y,0h,0t,0r)와 [스트리트뷰](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=21.27691,-157.82652&heading=44&pitch=11&fov=99)에서 두 상가 지붕과 진입로를 확인했습니다. [호텔 사진](https://www.princesskaiulani.jp/gallery)과 [1층 상가 안내도](https://collectionsofwaikiki.com/maps/princess-kaiulani/)를 참고해 타원형 수영장, 스플래시 바, 반원 무대와 매장을 배치했습니다. 건물 윤곽은 기존 OSM 데이터를 따릅니다. 현장 사진과 지도 이미지는 웹 자산에 포함하지 않았습니다.

[수영장 상공](https://earth.google.com/web/@21.27715,-157.826055,0a,78d,35y,0h,0t,0r)에서 보이는 수면의 비율과 방향을 참고했습니다. 모델의 수면은 약 19.8m × 11.8m로 추정한 타원이며, 긴 축이 북서쪽에서 남동쪽을 향합니다. 위치 이동에서 **셰러턴 수영장 수직 항공뷰**를 선택하면 북쪽을 위로 두고 지도를 대조할 수 있습니다.

매장 폭과 진열, 객실 내부, 가구와 조명 배치는 추정한 부분이 있습니다. 입점 현황은 참고 자료의 촬영·제작 시점에 따라 다를 수 있습니다. 자동 투어는 상가 앞에서 데크까지 약 60m, 수영장 둘레 약 61m를 걷습니다. 물 안으로는 들어가지 않습니다. 주요 호텔과 상업 건물은 OSM 건물별로 외벽과 난간 유형을 지정하고, 그 외 구역은 높이와 건물별 변형을 적용합니다.

### 새 버전 검증과 재생성

저장소 루트에서 `npm ci`와 `npm start`를 실행하고 별도 터미널에서 `node tools/island_browser.js`로 Chrome 60개 시점, 구역 해제와 로딩 오류를 확인합니다. `--measure`를 붙이면 1920×1080 그리기 버퍼에서 칼라카우아 100m 전 구간과 쿠히오 거리·운하·해변 각 32초의 애니메이션 프레임 간격을 기록합니다. `heapMiB`는 Chrome의 자바스크립트 힙이며, `tileBuffersMiB`는 세부 인스턴스 행렬·색상과 조명 페이지의 크기입니다. 브라우저 전체와 GPU 전용 메모리는 별도입니다. 결과는 `previews/island/`에 보관됩니다.

로컬 서버에서 `SIMULATOR_URL=http://127.0.0.1:5010/ node tools/pool-browser.js`를 실행하면 휴대폰의 화면 회전, 수영장과 바다 반사, 조명 전환, 안내 복원을 검사합니다. `WK=1`을 추가하면 WebKit을 사용합니다. 결과 화면은 `previews/poolnight/`에 저장됩니다.

생성 자산이 포함되어 있어 실행에는 Blender가 필요하지 않습니다. 지형을 변경하거나 메시를 재생성할 때는 Mac용 Blender 5.2에서 다음을 실행합니다.

```sh
blender=/Applications/Blender.app/Contents/MacOS/Blender
"$blender" -b --python-exit-code 1 -P tools/island_bake.py
"$blender" -b --python-exit-code 1 -P tools/lanai.py
"$blender" -b --python-exit-code 1 -P tools/island_furniture.py
python3 tools/courtyard.py  # NumPy와 Pillow 필요
node tools/island_tiles.js
npm test
```

## 둘러보기

[칼라카우아 100m 자동 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=block&auto=1&time=16:40&quality=high) · [직접 걷기](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=walk&time=16:40&quality=high) · [아웃리거 현관](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=outrigger&quality=high)

약 63초 동안 마켓 쪽 보도를 따라 걸으며 롤렉스 진열장과 맞은편 아웃리거, 마켓 통로와 전기차 전시장을 바라봅니다. 아웃리거 현관에서는 앞으로 걸어 아치 아래로 들어갈 수 있습니다. 매장 진열품과 호텔 내부는 추정해 만든 장면입니다. 데스크톱에서 `quality=high`는 자동 해상도 조절을 끄고 최대 3840×2160에 해당하는 픽셀 수까지 렌더링합니다. 화면이 끊기면 환경 설정에서 표준 화질을 선택하세요.

첫 화면은 **칼라카우아 거리의 마켓 쪽 보도**입니다. 하단의 **위치 이동**에서 60개 시점 중 하나를 고르세요. [인터내셔널 마켓 플레이스](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=market)에서 정면을 향해 전진하면 맞은편 차도와 목재 차양을 지나 반얀트리 안뜰에 도착합니다.

[마켓 쪽 보도 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=walk&auto=1) · [바다 쪽 보도 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=center&auto=1) · [모아나 정문](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=portico) · [하얏트 아케이드](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=arcade) · [듀크스 레인](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=dukes) · [쿠히오 거리](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=kuhio-ave)

**자동 투어**를 누르면 현재 위치에 따라 칼라카우아 양쪽 보도, 해안 상공, 물가 또는 바다의 정해진 경로를 따라갑니다. [듀크스 레인 산책](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=dukes&auto=1)은 시장 입구에서 시작해 노점과 노호나니 교차로를 지나 쿠히오 거리의 마루가메 우동 앞까지 약 266m를 걷습니다. 경로 근처에서 투어를 다시 누르면 가까운 지점부터 이어집니다. 다른 도심 골목에서는 칼라카우아 산책로로 이동합니다. 직접 조작하면 투어가 끝납니다. 수심이 깊어지면 자동으로 수영을 시작합니다. 미니맵을 누르면 전체 지도가 열립니다.

| 조작 | PC | 터치 화면 |
| --- | --- | --- |
| 이동 | W A S D, Shift로 빠르게 이동 | 왼쪽 영역을 밀기 |
| 시선 | 드래그 또는 방향키 | 오른쪽 영역을 밀기 |
| 항공뷰 전환 | F 또는 하단 버튼 | 하단 버튼 |
| 비행 고도 | E 상승, Q 하강 또는 휠 | 오른쪽에서 두 손가락으로 확대·축소 |
| 화면 안내 | H | 설정에서 숨기고 화면을 터치해 복원 |

기존 버전은 14시 30분부터 시작합니다. 주소에 `?classic=1&place=hyatt&date=2026-03-21&time=16:30&speed=60`과 같이 시작 조건을 지정할 수 있습니다. `time=now`는 현재 하와이 시각에 맞춥니다. `look=sun`, `look=moon`, `look=stars`로 시작 시선을 지정합니다. `lite=1`은 휴대폰용 설정입니다.

## 기기별 렌더링

[셰러턴 쪽에서 다이아몬드 헤드 보기](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=panorama) · [수면에서 바라본 호텔](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=bay) · [야경](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=overlook&time=night)

환경 설정에서 현재 기기 분류를 확인할 수 있습니다. 접속할 때 브라우저 정보와 멀티터치 지원 여부로 한 번 분류합니다. 가로·세로 전환이나 분할 화면에서도 같은 자산을 유지합니다. 안드로이드 태블릿은 아이패드 설정을 사용합니다. 기기별 링크를 열면 자동 판별을 건너뜁니다.

| 설정 | 표준 화질 최대 픽셀 | 그림자 지도 한 변 | 다이아몬드 헤드 표본 간격 | 바다 반사 |
| --- | ---: | ---: | ---: | --- |
| [휴대폰](https://ksh900222.github.io/Waikiki-Digital-Twin/?profile=phone) | 76만 | 1,024 | 32m | 하늘과 햇빛 |
| [아이패드](https://ksh900222.github.io/Waikiki-Digital-Twin/?profile=ipad) | 185만 | 2,048 | 16m | 주변 풍경을 가로 384픽셀로 반사 |
| [컴퓨터](https://ksh900222.github.io/Waikiki-Digital-Twin/?profile=desktop) | 829만 | 4,096 | 8m | 주변 풍경을 가로 704픽셀로 반사 |

휴대폰과 태블릿에는 작은 하늘 파노라마를 사용하고, 휴대폰에서는 물결 텍스처와 식생의 잎 수도 줄입니다. 높은 고도에서는 수면 반사를 단순화합니다. 장면이 복잡해져 프레임 속도가 낮아지면 내부 해상도를 한 변 기준 70%까지 낮추고, 속도가 회복되면 단계적으로 복원합니다. 위치 이동과 충돌 영역은 모든 기기에서 같습니다. 기존 주소의 `lite=1`과 `lite=0`은 각각 휴대폰과 컴퓨터 설정으로 연결됩니다.

## 표현 범위

- [모아나 서프라이더](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=moana), [하얏트 리젠시](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=hyatt), [로열 하와이안](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=royal)과 주변 건물의 외관을 구현했습니다. 마켓 입구와 안뜰은 걸어서 통과할 수 있습니다. 비교용 구버전에는 생성 이미지로 연출한 점포가 남아 있습니다.
- Google 어스와 현장 사진을 눈으로 참고해 칼라카우아 주요 건물의 입구와 보도를 모델링했습니다. 원본 영상이나 Google의 3D 데이터는 제공하지 않습니다. 주변 블록의 점포는 지도 지점과 가까운 외벽에 배치했습니다. 실제 점포의 영업 여부, 입점 층, 간판, 차선 수 및 가로 시설물 위치와 다를 수 있습니다.
- 자동차와 보행자는 주변 분위기를 위한 모형입니다. 신호 주기와 실제 교통 흐름, 차량 충돌은 모사하지 않습니다. 전시장과 가까운 도로에는 Mint의 세단, SUV, 크로스오버, 픽업트럭 모델을, 중거리에는 Kenney 모델을 사용합니다. 원거리 차량과 버스에는 간략한 자체 모델을 씁니다. 가까운 보행자 일부에 네 가지 인물 모델을 재사용합니다. 데스크톱 거리 시점에는 깊이 정보를 이용한 접촉부 그림자를 적용합니다.
- [치즈케이크 팩토리 테라스](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=terrace)와 [전시장](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=gallery)은 외관 사진을 바탕으로 재구성했습니다. 전시 차량은 가상의 일반 세단입니다. 데스크톱에서는 가까운 쇼윈도에 거리 풍경을 반사합니다. 한 번에 한 면을 렌더링하므로 인접한 점포와 시선 전환 시에는 근사 오차가 있습니다. 최신 모바일 버전에서는 가까운 쇼윈도의 거리 반사를 낮은 해상도로 계산합니다.
- 해안선과 도로 및 건물 윤곽은 공개 지도에서 가져왔습니다. 건물 높이는 기록된 높이와 층수를 우선 사용하고, 정보가 없는 경우 면적으로 추정했습니다. 해변 경사와 수심, 방파제, 조경, 차량, 건물 외장과 지붕은 단순화했습니다. 해변 이용객과 수영객은 가상의 모형이며 해저의 색 분포도 시각적으로 추정했습니다. 실시간 날씨나 조수는 반영하지 않습니다.
- 현지 좌표의 원점은 북위 21.277°, 서경 157.827°입니다. X축은 동쪽, Z축은 남쪽이며 단위는 미터입니다. 이동은 주요 건물과 운하 경계에서 제한됩니다. 가구와 식생 등 작은 물체는 통과할 수 있습니다.

## 실행 및 검증

Node.js 22 이상, Python 3, Chrome을 사용합니다. 미리 생성한 지도와 지형이 포함되어 있어 실행 중 지도 API나 키가 필요 없습니다.

```sh
npm ci
npm test
npm start
```

[로컬 화면](http://127.0.0.1:5010/)을 열고 별도 터미널에서 `npm run test:browser`를 실행합니다. WebKit은 `npx playwright-core install webkit` 후 `WK=1 npm run test:browser`로 확인합니다. 아이패드는 `WK=ipad npm run test:browser`로 확인합니다. `npm run test:devices`는 세 프로필에서 화면 회전 전후의 분류, 자산, 그림자 해상도, 반사 버퍼와 전경 렌더링 통계, 보도 양쪽의 투어 경로, 차량 이동 및 마켓 안뜰 진입을 검사합니다. 브라우저 모사 결과로 실제 기기의 발열이나 프레임 속도를 판단할 수는 없습니다. 배포본은 환경 변수 `SIMULATOR_URL`에 전체 주소를 지정합니다. `node tools/sky-browser.js`는 일몰, 점등, 별 보기, 정지, 달빛과 기존 버전의 시계 연동을 검사합니다. 테스트 캡처와 지도 원본 캐시는 Git에서 제외한 `previews/`에 저장합니다. GitHub Pages에는 `public/`만 배포합니다.

지도 데이터를 갱신할 경우 가상 환경에 numpy, pillow, shapely를 설치한 뒤 `python tools/prepare.py`를 실행합니다. Overpass 질의와 Mapzen 지형 타일 응답은 캐시를 우선 사용합니다. 캐시가 없으면 최신 자료를 받아 결과가 바뀔 수 있습니다.

거리 데이터를 재생성하려면 osmium과 Shapely 2를 설치하고 [하와이 OSM 추출 파일](https://download.geofabrik.de/north-america/us/hawaii.html)을 `previews/hawaii.osm.pbf`로 저장한 후 `python tools/streets.py`를 실행합니다. 차량은 [Carve 자동차 묶음](https://www.getcarve.app/assets/collections/car.zip)을 `previews/kenney.zip`으로 저장한 뒤 `python tools/cars.py`로 다시 생성할 수 있습니다.

## 데이터와 라이선스

- [거리 데이터](public/assets/streets.json) © [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright), ODbL 1.0. 점포, 횡단보도, 가로등, 정류장, 도로와 건물 형상을 가공했습니다.
- [Kenney Car Kit](https://kenney.nl/assets/car-kit) · [Carve 배포본](https://www.getcarve.app/assets/car-sedan) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). 차체 비율과 색상을 조정하고 정점과 재질 정보를 묶어 저장했습니다.

- [지도 데이터](public/assets/waikiki.json) © [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright). [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)으로 제공하며, [Overpass API](https://overpass-api.de/) 자료를 로컬 좌표로 변환했습니다.
- 다이아몬드 헤드 지형은 [USGS 3DEP 1m DEM, HI_NOAAMauiOahu_2020_B20](https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1m/Projects/HI_NOAAMauiOahu_2020_B20/TIFF/USGS_1M_4_x62y236_HI_NOAAMauiOahu_2020_B20.tif)에서 추출했습니다. numpy, tifffile, imagecodecs, pyproj를 설치한 후 `python tools/ridge.py`로 다시 생성합니다.
- 오아후 배경 고도는 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)에서 추출했습니다. United States 3DEP (formerly NED), GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data courtesy of NOAA. [출처 안내](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- [Three.js r180 및 waternormals.jpg](https://github.com/mrdoob/three.js/tree/r180)와 [SunCalc](https://github.com/mourner/suncalc)의 라이선스는 각각 [three.LICENSE.txt](public/three.LICENSE.txt)와 [suncalc.LICENSE.txt](public/suncalc.LICENSE.txt)에 있습니다.
- 추가 차량은 Mint의 [SUV](https://mint.gg/free-3d-models/black-suv), [크로스오버](https://mint.gg/free-3d-models/black-crossover-suv), [픽업트럭](https://mint.gg/free-3d-models/single-cab-pickup-truck), [쿠페형 SUV](https://mint.gg/free-3d-models/black-coupe-suv)입니다. CC0 모델의 메시와 재질을 묶어 사용했습니다.
- [Poly Haven 보도블록](https://polyhaven.com/a/pavement_03)과 [아스팔트](https://polyhaven.com/a/asphalt_04)의 색상, 노멀, 표면 거칠기 및 높이 맵을 가공했습니다. CC0입니다.
- 입체 간판에 사용한 [Montserrat](https://github.com/google/fonts/tree/main/ofl/montserrat)는 [SIL Open Font License 1.1](public/Montserrat.LICENSE.txt)입니다. `tools/lettering.py`로 필요한 대문자의 윤곽을 추출합니다.
- [Mint 전기차](https://mint.gg/free-3d-models/white-electric-car)와 보행자 모델 [하와이안 셔츠](https://mint.gg/free-3d-models/man-in-hawaiian-shirt), [여성 반바지](https://mint.gg/free-3d-models/woman-in-shorts), [남성 반바지](https://mint.gg/free-3d-models/man-in-shorts), [폴로셔츠](https://mint.gg/free-3d-models/man-in-polo-shirt)는 CC0입니다. 원본 GLB에서 메시와 텍스처를 추출해 크기와 해상도를 조정했습니다. 재생성 방법은 `tools/closeups.py`에 있습니다.
- 괌 프로젝트에서 가공한 Poly Haven CC0 식물 [고사리](https://polyhaven.com/a/fern_02)와 [칼라데아](https://polyhaven.com/a/calathea_orbifolia_01)를 사용했습니다.
- [Poly Haven CC0](https://polyhaven.com/license) 하늘 및 재질은 [Kloofendal](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), [Qwantani](https://polyhaven.com/a/qwantani_sunset_puresky), [Coast Sand](https://polyhaven.com/a/coast_sand_01), [Palm Tree Bark](https://polyhaven.com/a/palm_tree_bark), [Brown Planks](https://polyhaven.com/a/brown_planks_04), [Coral Stone Wall](https://polyhaven.com/a/coral_stone_wall), [Gravel Concrete](https://polyhaven.com/a/gravel_concrete_02)를 사용했습니다.
