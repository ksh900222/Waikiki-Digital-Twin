# 칼라카우아 애비뉴 100 m 보행 프로젝트

기존 [와이키키 웹 투어](https://ksh900222.github.io/Waikiki-Digital-Twin/?place=block&auto=1&time=16:40&quality=high)와 분리된 Unreal Engine 5.8용 C++ 프로젝트입니다. **현재는 빌드 전 소스와 장면 데이터입니다.** 엔진에서 컴파일, 맵 생성, 보행, 성능 측정은 아직 검증하지 못했습니다. 실행 파일과 생성된 맵은 저장소에 포함되지 않습니다.

100 m는 인터내셔널 마켓 플레이스 앞 보도를 따라 걷는 거리입니다. 건너편 아웃리거, 차도와 양측 상가, 마켓 입구를 포함합니다. 자유 보행은 길이 110 m, 폭 57 m의 경계 안에서 건물에 막히지 않는 곳으로 제한됩니다. 시야를 채우기 위해 일부 배경 건물과 지면은 이 범위 밖까지 이어집니다.

- 위치와 치수는 웹 버전의 지도 및 거리 모델에 근거해 근사했습니다. 매장 내부와 상품, 외장은 재구성이며 원격 실사 타일을 사용하지 않습니다.
- 소스 메시 167개, 삼각형 1,274,789개, 차량 5종과 쇼윈도 조명 25개를 포함합니다. 움직이는 차량은 12대로 설정했고 보행자는 정지 모형입니다. 작은 소품과 차량에는 충돌 판정이 없습니다.
- 오후 방향광과 대기, 유리 반사, 석재 및 보도·아스팔트의 표면 재질, 소프트웨어 Lumen과 TSR을 사용하도록 설정했습니다. 실제 품질과 성능은 에디터에서 확인해야 합니다.

## Mac에서 첫 빌드

저장소 전체가 필요합니다. 재질 이미지는 상위 폴더의 `public/assets`에서 읽습니다. [Epic 설치 안내](https://dev.epicgames.com/documentation/en-us/unreal-engine/install-unreal-engine)와 [Mac 개발 요구 사항](https://dev.epicgames.com/documentation/en-us/unreal-engine/macos-development-requirements-for-unreal-engine)을 참고해 UE 5.8, Xcode 26.1.1 및 Metal Toolchain을 준비합니다. 전체 Xcode의 첫 실행 설정과 약관 승인을 먼저 마칩니다. 기본 설치 위치가 다르면 `UE_ROOT`를 엔진 설치 폴더로, `DEVELOPER_DIR`를 해당 Xcode의 Contents/Developer로 지정합니다. 터미널에서 저장소 루트를 기준으로 실행합니다.

```sh
cd Unreal
./Tools/run.sh check
./Tools/run.sh build
./Tools/run.sh play
```

빌드 도구는 압축된 소스 메시를 풀고 검증한 다음 WaikikiEditor를 컴파일하고 에디터 Python 스크립트로 `Content/Walk/Kalakaua.umap`을 생성합니다. 위 경로에 맵이 있으면 재생성을 중단합니다. 다시 생성하려면 편집한 자산을 포함해 Content/Walk 폴더 전체를 먼저 별도로 보관하세요. 가져오기 로그는 `Saved/Import.log`에 남습니다.

게임 창에서 자동 보행으로 시작합니다. WASD로 걷고 마우스나 방향키로 시선을 돌리면 수동 보행으로 전환합니다. 스페이스바로 투어를 처음부터 다시 시작합니다. `./Tools/run.sh edit`은 에디터에서 맵을 엽니다. GitHub Pages는 기존 웹 시뮬레이터 전용이며 이 프로젝트에는 브라우저 스트리밍 서버가 없습니다.

## 측정과 검증

- 빌드 이후 `./Tools/run.sh bench`를 실행합니다. 첫 빌드와 측정을 이어서 하려면 `./Tools/run.sh all`을 사용합니다.
- 에디터의 독립 게임 모드에서 1920 × 1080, 렌더 비율 100%, VSync 해제를 요청합니다. 12초 준비 후 초당 1.58 m로 100 m를 이동하며 게임 틱 사이의 실제 시간을 기록합니다. 패키지 빌드 성능과는 다를 수 있습니다.
- `Saved/Run-*/`에 하드웨어 정보, 게임 로그, 원시 CSV 및 요약 JSON을 저장합니다. 전체와 10 m 구간별 평균 FPS, 가장 느린 1%의 평균 프레임 시간 기준 FPS, 95백분위 프레임 시간, 50 ms 초과 횟수를 보고합니다. 뷰포트 크기가 다르거나 코스를 완주하지 못하면 결과를 거부합니다.
- `node Tools/web-baseline.mjs`는 별도로 공개된 웹 버전의 Chrome 애니메이션 프레임 간격을 잽니다. `Tools/inspect_scene.py`는 동일 메시를 별도 조명과 재질로 Blender Cycles에서 검수합니다. 두 도구 모두 언리얼 성능을 측정하지 않습니다.

엔진 없이 Python 3으로 장면 데이터와 측정 계산을 검증할 수 있습니다. 아래 명령은 Unreal 폴더에서 새 체크아웃을 기준으로 실행합니다.

```sh
ditto -x -k SourceArt/Street.zip SourceArt/Generated
python3 Tools/validate.py
python3 Tools/test_report.py
```

소스 자체를 갱신할 때만 저장소 루트에서 `npm ci`를 실행하고 Chrome, Python 3 및 NumPy를 준비한 뒤 아래를 실행합니다. 변환기는 경로와 충돌 파일도 갱신합니다. WK01 파일은 리틀엔디언으로 서명 4바이트, 정점·삼각형 수 각 uint32, 정점별 위치(cm)·법선·UV·선형 RGB 총 11개 float32, 삼각형별 인덱스 3개 uint32 순서입니다.

```sh
node Unreal/Tools/extract.mjs
python3 Unreal/Tools/convert.py
python3 Unreal/Tools/validate.py --pack
```

## 출처

거리와 건물 데이터 © [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Mint 및 Kenney 차량, Mint 보행자, Poly Haven 식생과 재질은 CC0입니다. 간판 글자 윤곽에는 Montserrat(SIL OFL 1.1)를 사용했습니다. 각 원본과 이용 조건은 [저장소 데이터와 라이선스](../README.md#데이터와-라이선스)에 정리되어 있습니다.

## 내부망에서 100m 장면 살펴보기

맥의 프로젝트 루트에서 실행합니다. Node.js가 필요합니다.

```sh
test -f Unreal/SourceArt/Generated/walk.json || ditto -x -k Unreal/SourceArt/Street.zip Unreal/SourceArt/Generated
python3 Unreal/Tools/validate.py
node Unreal/Tools/viewer/server.mjs
```

기본 주소는 `0.0.0.0:8797`이며 `PORT`로 포트를 바꿀 수 있습니다. 맥에서 `http://localhost:8797/`, 같은 네트워크에서는 맥의 IPv4 주소와 같은 포트를 사용합니다. 서버는 루프백과 사설 IPv4 요청에만 장면에 필요한 파일을 전송합니다. 로그인 기능이 없어 같은 내부망의 다른 사람도 자산을 다운로드할 수 있습니다. 신뢰하는 네트워크에서만 사용하고 종료할 때는 Ctrl+C를 누르세요.

100m WebGL 미리보기의 오른쪽 위 시계는 전체 웹 장면과 같은 하와이 날짜·시각, 배속과 천체 방향 보기를 지원합니다. 거리의 회전각을 반영하며 가로등 위치와 상점 조명 데이터로 야간의 보도와 매장 주변을 밝힙니다. 이 조명은 브라우저용입니다.

100m 장면의 **셰러턴 · 해변** 링크는 같은 포트의 [전체 웹 장면](http://localhost:8797/tour/island.html?place=passage&time=13:20)을 엽니다. 이 서버는 `/tour/` 아래에 GitHub Pages와 같은 `public/` 폴더를 제공합니다. 두 장면에서 **속도** 또는 **R** 키로 1·2·4·8배를 순환하며 Shift로 잠시 가속합니다.

브라우저에서 Three.js가 WK01 메시와 재질 목록, 보행 경로, 충돌 그리드를 직접 읽습니다. WASD로 걷고 마우스를 드래그하거나 방향키로 시선을 옮깁니다. 스페이스바로 산책을 처음부터 다시 시작합니다. 조명과 그림자, 유리는 WebGL에서 근사합니다. 이 모드에서는 UE의 Lumen·TSR 또는 Pixel Streaming이 실행되지 않으며 프레임 속도는 접속한 장치 성능에 달려 있습니다.
