# AI Arena · 20초 MP4 쇼츠 자동 제작

**[실제 생성 MP4 재생·저장](https://ai-arena-genrank.vercel.app/media/sample.mp4)　 [모바일 화면 시연 14초](https://ai-arena-genrank.vercel.app/media/walkthrough.mp4)　 [웹에서 영상 만들기](https://ai-arena-genrank.vercel.app/?page=make&slug=e-readers-overall-ko)**

[AI Arena 열기](https://ai-arena-genrank.vercel.app/) · [영상 소재 탐색](https://ai-arena-genrank.vercel.app/explore) · [전자책 영상 기획서](https://ai-arena-genrank.vercel.app/questions/e-readers-overall-ko?type=change)

오늘 올릴 정보형 쇼츠의 소재를 찾고, 내 채널에 맞춰 디자인한 뒤 편집기 없이 MP4로 저장하세요. AI Arena는 GenRank가 측정한 실제 AI 답변에서 소재를 자동으로 발굴합니다. 브라우저에서 자막, 순위 공개 애니메이션과 효과음을 합성합니다. 첫 화면에서 로그인이나 렌더링 대기 없이 완성본을 확인할 수 있습니다.

![PC 홈 화면과 실제 MP4 플레이어](docs/pc-home.jpg)

## 모바일 제작 흐름

| 샘플 재생 | 추천 소재 | 소재 검색 |
|---|---|---|
| ![홈](docs/mobile-home.jpg) | ![추천](docs/mobile-recommend.jpg) | ![검색](docs/mobile-explore.jpg) |

| 영상 기획서 | 미리보기 | 디자인 설정 | 생성 완료 |
|---|---|---|---|
| ![기획서](docs/mobile-detail.jpg) | ![프리뷰](docs/mobile-studio.jpg) | ![설정](docs/mobile-settings.jpg) | ![저장](docs/mobile-complete.jpg) |

[PC 추천](docs/pc-recommend.jpg) · [탐색](docs/pc-explore.jpg) · [기획서](docs/pc-detail.jpg) · [편집기](docs/pc-studio.jpg) · [생성 완료](docs/pc-complete.jpg)

공개 사이트에서 Chrome으로 캡처한 PC 1366×930과 모바일 크기 390×844 화면입니다. 모바일 시연은 이 화면들을 순서대로 편집한 무음 안내 영상입니다. 320px 너비도 별도로 검사했습니다. 실물 스마트폰의 코덱 호환성은 기기에 따라 달라집니다.

## 무엇을 해결하나요?

숏폼 제작자가 여러 AI에 같은 질문을 하고, 답변의 차이를 찾고, 결과를 자막과 효과음에 맞춰 편집하는 과정을 줄입니다. AI Arena는 의견이 갈리는 주제와 일치하는 주제를 먼저 보여 줍니다. 영상 제작 전에 원본 서비스별 순번과 자체 집계 근거를 확인할 수 있습니다.

## 심사 체험 순서

1. 홈에서 **이번 주 발견된 콘텐츠 → 순위 급변**을 선택합니다. 전자책 리더기의 이전·현재 자체 집계 결과를 비교해 보세요.
2. 또는 영상 소재 탐색에서 ‘음성’, ‘전자책’, ‘미스터리’를 검색합니다.
3. 영상 기획서에서 6개 서비스의 TOP 3와 종합 점수를 확인하고 **영상 만들기**를 누릅니다.
4. 1열 또는 2열, 공개 순서, 채널 이름과 아이콘, 색상을 정합니다. 미리보기에서 확인한 후 **영상 생성 → MP4 저장**을 누릅니다.

로그인이나 개인 API 키는 필요하지 않습니다. 내보내기는 H.264와 AAC WebCodecs 인코더가 지원되는 최신 PC Chrome 또는 Edge를 권장합니다. 모바일 화면에 대응하지만 모든 모바일 기기의 인코딩을 보장하지 않습니다.

## 데이터와 추천 근거

공모전 제출판은 한국 전국판 2026-12-27 기준 3개 분야 16개 질문을 담은 고정 표본입니다. ‘이번 주’는 화면에 표시한 데이터 회차를 뜻합니다. 현재 표본은 질문 점수가 모두 100점입니다. 전체는 제작 가능 여부와 가나다순, 분야 내에서는 점수순과 동점 가나다순을 사용합니다. 질문 점수는 실시간 검색량이 아닙니다.

- 서비스 6곳 모두 유효한 1·2·3순번과 서로 다른 대상 3개가 있어야 영상 후보가 됩니다. 순번은 GenRank의 구조화된 답변 데이터 기준입니다.
- **AI Arena 자체 집계**는 대상 ID를 기준으로 1위 3점, 2위 2점, 3위 1점을 합산합니다. 동점은 공동 순위로 표시하며 3위 동점이면 세 대상보다 많아질 수 있습니다. GenRank 공식 카테고리 순위와 구분합니다.
- 소재 적합도는 유형별 특징 85%, 분야 내부 질문 점수 백분위 5%, 데이터 완전성 5%, 비교 회차의 최신성 5%입니다. 영상 조회수나 AI 성능을 예측하지 않습니다.

| 유형 | 선정 방식 |
| --- | --- |
| AI 의견 충돌 | 1위 대상이 4종 이상인 질문에서 15개 AI 쌍의 상위 목록 중복도, 동일 대상의 순번 간격, 상위 순번별 유사도와 1위 다양성을 계산합니다. |
| 순위 급변 | 같은 질문·같은 서비스 구성의 이전 주와 비교해 자체 1위 및 TOP 3 변화, 상승·하락, 신규 등장과 AI별 1위 교체를 계산합니다. |
| AI 만장일치 | 6곳의 1위가 모두 같은 질문에서 TOP 3 중복, 순서 일치와 종합 점수 격차를 비교합니다. |
| 국가별 차이 | 목적과 조건을 검토한 한국·북미 질문 두 쌍만 비교합니다. 별칭을 보정한 뒤 1위, TOP 3, 순위 간격, 시장별 고유 대상을 비교합니다. |

각 유형은 최대 3개까지 표시합니다. 이전 주 비교 1건, 한국·북미 비교 2건을 확보했습니다. 북미판은 2026-12-01 측정이며 한국과 측정 시점 및 AI 구성이 다릅니다. 비교 근거는 상세 화면에서 볼 수 있고 영상에는 한국 단일 회차만 포함됩니다.

## 실제 사용한 GenRank API

[공식 API v2](https://www.genrank.com/data/api) 기본 주소는 https://www.genrank.com/api/v2 입니다. 아래 경로는 모두 GET 요청이며 인증 헤더는 로컬 수집 프로세스에서만 설정합니다.

| 실제 API 경로 | 수집 목적 | 사용자 화면과 처리 |
|---|---|---|
| `/runs?language=ko` | 완료된 한국 전국판 회차 확인 | 홈과 영상 기획서의 기준 회차, 중복 수집 방지 |
| `/categories/{key}/questions?limit=200&language=ko` | products, software, content의 첫 페이지에서 질문, 분류, rank.score 확인 | 영상 소재 탐색, 분야별 정렬, 소재 점수의 분야 내 상대값 |
| `/questions/results?slugs={쉼표로 연결한 slug}&language=ko` | 선별한 질문의 최신 AI 서비스별 대상 ID, 순번, 측정일 수집 | 6곳의 TOP 3 검증, 썸네일·영상 기획서·영상·의견 충돌과 만장일치 분석 |
| `/questions/{slug}/results?week={YYYY-MM-DD}&language=ko` | 로컬에 없는 직전 주 질문 결과 보충 | 자체 종합 순위 급변 근거 |
| `/questions/{slug}/results?language=en` | 사전에 매칭한 북미 질문 결과 수집 | 국가별 차이 카드와 기획서 비교 근거 |

[한국판 수집 코드](fetch.cjs) · [이전 회차 및 북미 수집](compare.cjs) · [추천식](discover.cjs) · [점수 합산](rank.js)

한국판 완료 회차가 같으면 목록과 답변을 다시 받지 않습니다. 새 회차에서는 기존 캐시를 이전 회차 자료로 보존합니다. 다건 응답은 질문 수만큼 한도에 반영되므로 남은 일·월 한도를 확인합니다. 수집 중 오류 또는 한도 초과 시 기존 공개판은 그대로 유지합니다. 429는 Retry-After 이후 수동 재실행합니다. 공개 앱에서는 정적 catalog.json만 읽습니다.

### 원문과 공유

- [제품 영상 소재](https://ai-arena-genrank.vercel.app/categories/products) · [제품 원문](https://www.genrank.com/ko-kr/c/products) · [전자책 질문 원문](https://www.genrank.com/ko-kr/q/e-readers-overall-ko)
- 브랜드 주소는 이름으로 추측하지 않습니다. 첫 제출 표본에 slug가 빠진 대상은 [공식 사이트에서 확인한 링크와 ID 매핑](brands.json)을 사용합니다. 개별 주소가 없는 대상은 질문 원문에서 확인할 수 있습니다. 이후 수집에서는 API의 대상 slug를 보존합니다. 원본 페이지는 회차가 갱신되면 제출판과 순위가 다를 수 있습니다.
- [사이트맵](https://ai-arena-genrank.vercel.app/sitemap.xml)에는 홈, 탐색, 카테고리 3개, 질문 16개가 포함됩니다. [정적 생성 코드](seo.cjs)가 해당 페이지별 HTML 본문과 제목, 설명, canonical, OG 이미지, 공유 메타데이터를 만듭니다. 기존 쿼리 주소도 브라우저에서 열립니다.

## 구조

    GenRank API v2 → 로컬 수집 및 검증 → 비공개 .cache
      → discover.cjs 추천 계산 → 검토한 snapshot.json
      → build.cjs 정적 빌드 → Vercel HTTPS
      → 브라우저 Canvas + Web Audio → WebCodecs → Mediabunny → MP4

공개 사이트는 서버 파일 쓰기, 외부 LLM, 실시간 GenRank 호출 없이 동작합니다. 사용자 설정은 localStorage에 보관하며 아이콘과 생성 영상은 서버로 전송하지 않습니다. app.js는 미리보기와 출력에 같은 프레임 함수를 사용합니다. 1080×1920, 30fps, 600프레임이며 순위별 한 답변씩 공개합니다.

## 로컬 실행

Node.js 24 이상과 npm을 사용하세요. Node.js 26 환경에서 검증했습니다.

~~~sh
npm ci
npm start
~~~

[로컬 서비스](http://127.0.0.1:4174/)에서 확인합니다. npm start는 snapshot.json을 빌드한 뒤 dist를 제공합니다. 로컬 수집분은 npm run snapshot으로 갱신합니다. 설치된 Chrome이 있는 환경에서 서버 실행 후 별도 터미널로 npm test를 실행하면 세 질문을 검색하고 MP4를 저장합니다. node discovery-test.cjs는 추천 상세와 역순 공개 설정을 검증합니다.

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

## 재현 테스트

서버를 켜고 TEST_URL 환경 변수에 끝이 /인 서비스 주소를 지정합니다. 로컬 기본 주소는 http://127.0.0.1:4174/ 입니다. node proof.cjs는 PC·모바일 크기 화면 캡처와 MP4 재생·저장을 확인합니다. node errors-test.cjs는 브라우저에서 오류 상황을 모의합니다. node seo-test.cjs는 공개 사이트맵의 HTML 및 OG 이미지를 확인합니다. node posters.cjs는 로컬 서버를 사용해 실제 영상 미리보기 프레임을 갱신합니다.
