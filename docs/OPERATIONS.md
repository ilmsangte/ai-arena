# AI Arena 기술 및 운영

## 데이터와 추천 근거

공모전 제출판은 한국 전국판 2026-12-27 기준 3개 분야 16개 질문을 담은 고정 표본입니다. ‘이번 주’는 화면에 표시한 데이터 회차를 뜻합니다. 현재 표본은 질문 점수가 모두 100점입니다. 전체는 제작 가능 여부와 가나다순, 분야 내에서는 점수순과 동점 가나다순을 사용합니다. 질문 점수는 실시간 검색량이 아닙니다.

- 서비스 6곳 모두 유효한 1·2·3순번과 서로 다른 대상 3개가 있어야 영상 후보가 됩니다. 순번은 GenRank의 구조화된 답변 데이터 기준입니다.
- **AI Arena 자체 집계**는 대상 ID를 기준으로 1위 3점, 2위 2점, 3위 1점을 합산합니다. 동점은 공동 순위로 표시하며 3위 동점이면 세 대상보다 많아질 수 있습니다. GenRank 공식 카테고리 순위와 구분합니다.
- 기존 4개 추천 탭의 소재 적합도는 유형별 특징 85%, 분야 내부 질문 점수 백분위 5%, 데이터 완전성 5%, 비교 회차의 최신성 5%입니다. 영상 조회수나 AI 성능을 예측하지 않습니다.

| 유형 | 선정 방식 |
| --- | --- |
| AI 의견 충돌 | 1위 대상이 4종 이상인 질문에서 15개 AI 쌍의 상위 목록 중복도, 동일 대상의 순번 간격, 상위 순번별 유사도와 1위 다양성을 계산합니다. |
| 순위 급변 | 같은 질문·같은 서비스 구성의 이전 주와 비교해 자체 1위 및 TOP 3 변화, 상승·하락, 신규 등장과 AI별 1위 교체를 계산합니다. |
| AI 만장일치 | 6곳의 1위가 모두 같은 질문에서 TOP 3 중복, 순서 일치와 종합 점수 격차를 비교합니다. |
| 국가별 차이 | 목적과 조건을 검토한 한국·북미 질문 두 쌍만 비교합니다. 별칭을 보정한 뒤 1위, TOP 3, 순위 간격, 시장별 고유 대상을 비교합니다. |

홈 탭별 최대 3개를 표시합니다. 역전은 득표 차와 점수 차, 숨은 추천은 2·3위 빈도, 소수 의견은 단독 추천 모델 비율로 정렬합니다. 이전 주 비교 1건, 한국·북미 비교 2건을 확보했습니다. 북미판은 2026-12-01 측정이며 한국과 측정 시점 및 AI 구성이 다릅니다. 랭킹 변화와 국가별 대결 영상에는 두 표본이 모두 포함됩니다.

## 구조

    GenRank API v2 → 로컬 수집 및 검증 → 비공개 .cache
      → discover.cjs 추천 계산 → 검토한 snapshot.json
      → build.cjs 정적 빌드 → Vercel HTTPS
      → 브라우저 Canvas + Web Audio → WebCodecs → Mediabunny → MP4

공개 사이트는 서버 파일 쓰기, 외부 LLM, 실시간 GenRank 호출 없이 동작합니다. 사용자 설정은 localStorage에 보관하며 아이콘과 생성 영상은 서버로 전송하지 않습니다. app.js는 미리보기와 출력에 같은 프레임 함수를 사용합니다. 기본 랭킹 대결은 1080×1920, 30fps, 600프레임이며 순위별 한 답변씩 공개합니다.

## 데이터 갱신 및 배포

일반 실행과 배포에는 환경 변수가 필요 없습니다. 별도 데이터 갱신 담당자만 서버 프로세스 환경 변수 GENRANK_API_KEY 또는 CLI 숨김 입력을 사용합니다. .env.example은 변수명 예시이며 자동으로 읽지 않습니다.

| 명령 | 동작 |
| --- | --- |
| npm run sync | 완료 회차 확인, 선별 질문 수집, 기존 회차 보존, 비교 및 추천 갱신 |
| npm run compare | 로컬 카탈로그를 기준으로 누락 비교 자료 수집. API 잔여량에 유의하세요. |
| npm run discover | 로컬 수집 캐시가 있을 때 외부 호출 없이 추천 재계산 |
| npm run snapshot | 검토한 로컬 캐시의 공개 허용 필드로 제출용 스냅샷 재생성 |
| npm run build | 제출용 스냅샷으로 dist 생성 |

배포 시 dist만 정적 호스팅합니다. Vercel 프로젝트 설정은 vercel.json에 있습니다. 데이터 변경 시 스냅샷 내용을 검토한 뒤 재빌드 및 재배포해야 합니다. 자동 예약 갱신은 사용하지 않습니다.

## 출처

출처: [GenRank.com](https://www.genrank.com/) · [API 문서](https://www.genrank.com/data/api) · [데이터 이용 조건 제3조](https://www.genrank.com/terms#data-license)

AI Arena의 추천 이유와 합산 점수는 표본을 바탕으로 자체 산출했습니다. 특정 브랜드에 대한 GenRank의 보증을 의미하지 않습니다. 데이터 재사용 시 원 출처와 이용 조건을 확인하세요.

## 어떤 시점의 자료인가

[공개 스냅샷](../snapshot.json)의 week는 2026-12-27, fetched는 2026-12-26T17:50:19.823Z(한국 12월 27일 02:50:19)다. 개별 AI가 응답한 measured_at, 수집기 저장 시간, [저장소 반영 시각](https://github.com/ilmsangte/ai-arena/commit/da9dbb759de70a52f9225b4b7dcae4cdb8a214bc)(한국 14:21:20)은 서로 다르다. 정기 실행 워크플로는 없으며 이 커밋은 자동 갱신의 증거가 아니다.

운영자가 npm run sync를 실행하면 한국 완료 회차를 확인한다. 새 회차면 직전 캐시를 보존하고, 질문별로 모델 6곳과 각 1~3위의 순번·이름·중복을 검사한다. API 잔여량이 허용하는 범위에서 누락 비교 자료를 보충한다. 북미 자료는 [compare.cjs](../compare.cjs)의 월 판정이 같으면 재사용할 수 있다. 운영자가 수집 성공을 확인하고 npm run snapshot을 실행한 뒤 공개 파일과 정적 빌드를 배포해야 화면이 바뀐다. 방문이나 새로고침은 이 절차를 실행하지 않는다.

## 응답에서 MP4까지

| 파일과 진입점 | 입력에서 출력까지 |
|---|---|
| [fetch.cjs](../fetch.cjs) sync, api | runs와 분야별 질문을 확인하고 responses의 entities를 모델별 TOP 3로 정리한다. |
| [compare.cjs](../compare.cjs) sync, api | 같은 질문의 이전 주와 사전에 선정한 북미판을 캐싱한다. |
| [discover.cjs](../discover.cjs) | 저장한 응답에서 추천 유형별 점수와 설명을 계산한다. |
| [rank.js](../rank.js) tally | 대상 ID별 점수 합계와 공동 순위를 계산한다. |
| [stories.cjs](../stories.cjs) analyze | 데이터 조건을 충족하는 영상의 사실·근거와 장면 카드를 만든다. |
| [ui.js](../ui.js) choices, script, load | 선택 카드와 기획서에 근거를 표시하고 카탈로그 오류 시 이전 자료를 안내한다. |
| [editor.js](../editor.js) plan, frames | 속도와 인트로·아웃트로에 맞춰 프레임과 장면 시작점을 정한다. |
| [app.js](../app.js) frame, render, persist | 캔버스 화면을 인코딩하고 채널·디자인 설정을 저장한다. |
| [bgm.js](../bgm.js) 및 [app.js](../app.js) effects | 선택한 배경음악과 순위 효과음을 같은 재생 시간에 맞춘다. |
| [batch.js](../batch.js) run | 선택 순서대로 생성하고 실패한 작업과 완료 결과를 분리한다. |
| [pack.js](../pack.js) | 성공한 영상과 게시 문구, 목록, 출처를 ZIP으로 묶는다. |
| [custom.js](../custom.js) 및 [input-data.js](../input-data.js) | 직접 입력한 순위 자료를 편집용 데이터로 변환한다. |
| [workspace.js](../workspace.js) signature, done, order | 저장된 제작 기록과 현재 자료를 비교하고 미제작 소재를 우선한다. |
| [style.css](../style.css) | 720px 이하에서 세로 편집과 하단 탐색으로 전환한다. |
| [seo.cjs](../seo.cjs) emit, og | 검색용 페이지와 페이지별 공유 그림을 정적 생성한다. |
| [verification.cjs](../verification.cjs) article, emit | 저장소 문서와 오류 캡처를 두 검증 주소의 초기 HTML로 만든다. |

## 도구와 리소스

OpenAI Codex를 구현·테스트·문서 작성 보조에 사용했다. GenRank의 AI별 응답과 자체 계산값, 사용자가 입력한 자료는 서로 구분한다. [버전과 라이선스 기록](../package-lock.json) 기준으로 MP4 패키징은 Mediabunny(MPL-2.0, [배포 고지](https://ai-arena-genrank.vercel.app/mediabunny-license.txt)), 정적 문서는 marked(MIT)와 linkedom(ISC), 이미지 생성은 @napi-rs/canvas(MIT)와 Pretendard(OFL-1.1), 브라우저 검사는 playwright-core(Apache-2.0)를 사용한다. 라이선스 이름은 각 패키지에 해당한다.

[50초 시연](https://ai-arena-genrank.vercel.app/media/promo-v2.mp4)은 AI Arena 화면 녹화와 기존 자체 제작곡 Arena, 직접 합성한 효과음을 편집한 파일이다. [음원 제작 및 이용 범위](../MUSIC.md)를 참고한다. GenRank 자료 재사용과 사용자의 외부 이미지·데이터 권리는 별도다.
