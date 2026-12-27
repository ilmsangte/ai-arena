# AI Arena · 질문은 하나, 쇼츠는 여러 편

AI Arena는 한 질문에 담긴 여러 AI의 추천에서 **서로 다른 이야기**를 찾고 각각을 20초 MP4로 만드는 크리에이터 도구입니다. [공모전 제출 설명](SUBMISSION.md) · [보드게임 질문으로 5편 만들기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=reverse) · [16문항 분석](https://ai-arena-genrank.vercel.app/?page=detail&slug=survey&kind=pairs)

## 1위 표가 가장 많은 할리갈리는 왜 2위일까?

| 가족 보드게임 | 1위 | 2위 | 3위 | TOP 3 포함 | AI Arena 합계 |
|---|---:|---:|---:|---:|---:|
| 할리갈리 | 2 | 1 | 0 | 3곳 | 8점 |
| 스팟 잇! | 1 | 3 | 0 | 4곳 | 9점 |

[GenRank 원문](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko)의 6개 모델 답변을 대상 ID로 묶었습니다. 1위 표에서 3점을 뒤진 스팟 잇!이 2위 표에서 4점을 더 얻었습니다. 이 질문에서는 다른 다섯 곳이 한 번도 추천하지 않은 단독 1위도 3개입니다. 역전, 숨은 공통 추천, 소수 의견, 충돌, 기본 대결을 서로 다른 영상으로 만듭니다.

| 제작 가능한 발견 | 한 질문의 여러 기획 | 직접 검산하는 근거 |
|---|---|---|
| ![추천](docs/new-feed.jpg) | ![유형](docs/new-options.jpg) | ![계산](docs/new-proof.jpg) |

## 11가지 영상과 50개 제작 선택지

한국판 16문항에서 47편, 여러 문항을 묶어 3편을 선정했습니다. 아래 링크는 내보낸 영상의 실제 프레임입니다. 숫자는 현재 표본 기준이며 새 회차에서 달라질 수 있습니다.

| 유형 | 편수 | 제작 조건과 전개 |
|---|---:|---|
| [AI 랭킹 대결](docs/result-battle.jpg) | 16 | AI 6곳의 TOP 3 완전성 검증 → 순번별 공개 → 자체 합산 |
| [종합 순위 역전](docs/result-reverse.jpg) | 2 | 단독 최다 1위 득표자와 단독 종합 선두가 다를 때 표 수 → 2·3위 → 점수 공개 |
| [숨은 공통 추천](docs/result-hidden.jpg) | 7 | 1위 1회 이하, TOP 3 4회 이상 중 2·3위 빈도가 가장 높은 대상의 추천 분포 공개 |
| [소수 의견](docs/result-solo.jpg) | 8 | 나머지 15개 추천에 없는 모델별 1위가 하나 이상일 때 교차 검증 후 단독 선택 공개 |
| [AI 의견 충돌](docs/result-conflict.jpg) | 9 | 서로 다른 1위 4개 이상 → 최소 중복 조합 → 15쌍 중복·순번·격차 분석 |
| [AI 만장일치](docs/result-unity.jpg) | 2 | 1위 ID가 6곳 모두 일치 → 순서 일치도 → 공통 추천 공개 |
| [랭킹 변화](docs/result-change.jpg) | 1 | 직전 주 동일 질문과 동일 모델에 변화가 있을 때 두 회차 TOP 3, 이동과 첫 선택 변경 공개 |
| [국가별 추천 대결](docs/result-market.jpg) | 2 | 사전 검토한 한국·북미판 각 TOP 3와 공통 대상·1위 비교. 날짜와 모델 차이 명시 |
| [분야별 합의와 다양성](docs/result-sectors.jpg) | 1 | 4문항 이상 분야의 문항별 고유 ID 수와 15쌍 평균 중복률 비교 |
| [AI 조합 유사도](docs/result-pairs.jpg) | 1 | 동일 문항의 TOP 3 교집합 크기를 16문항 합산, 공동 최다 조합 공개 |
| [독자 추천 빈도](docs/result-unique.jpg) | 1 | 다른 5곳의 TOP 3에 없는 1위를 제시한 문항 수를 모델별로 합산 |

종합 분석은 10문항 이상이며 동일한 6개 모델을 비교할 수 있을 때 계산합니다. 문항별 15쌍의 공통 ID 수 합을 45로 나눈 평균은 콘텐츠 5문항 26.7%, 제품 5문항 29.3%, 소프트웨어 6문항 53.0%입니다. Claude Haiku 5.5와 Gemini 3.5 Flash-Lite, Gemini 3.5 Flash-Lite와 Google AI Overviews 두 조합이 각각 23/48로 공동 최다였습니다. Naver AI Briefing의 단독 1위는 5/16입니다. 표본 내 기술 통계이며 시장 전체나 모델 품질을 뜻하지 않습니다.

[분석 조건과 장면 구성](stories.cjs) → [프레임·효과음 타이밍](story-frame.js) → [공통 캔버스 및 인코더](app.js). 분석 영상에서는 고정된 설명 순서와 레이아웃을 사용하고 채널·아이콘·색상은 유지합니다. 회차 갱신 시 비교 캐시 검토 후 재빌드·배포합니다. 현재 이전 회차 1문항과 북미 2문항으로 장기 안정성이나 분야별 국가 차이를 판단하지 않습니다. 동명·번역명이라도 ID가 다르면 별도로 집계합니다. 시장 간에는 검토한 VS Code와 구글 캘린더 별칭을 보정합니다.


**[실제 생성 MP4 재생·저장](https://ai-arena-genrank.vercel.app/media/sample.mp4)　 [이전 UI 모바일 시연 14초](https://ai-arena-genrank.vercel.app/media/walkthrough.mp4)　 [웹에서 영상 만들기](https://ai-arena-genrank.vercel.app/?page=make&slug=e-readers-overall-ko)**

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

공개 사이트에서 Chrome으로 캡처한 PC 1366×930과 모바일 크기 390×844 화면입니다. 기존 시연 파일은 그대로 유지했습니다. 320·360·430px 너비도 Chrome 모바일 에뮬레이션으로 검사했습니다. 실물 스마트폰의 코덱 호환성은 기기에 따라 달라집니다.

## [내 작업실](https://ai-arena-genrank.vercel.app/workspace)에서 이어 만들기

추천 카드와 기획서에서 소재를 저장하거나 제작 예정 목록에 담습니다. MP4 생성이 끝나면 예정 목록에서 빠지고 제작 기록에 남습니다. 다시 만들면 별도 기록이 생깁니다. 게시 여부는 직접 바꿀 수 있습니다. 최근 제작 탭은 서로 다른 최근 질문·유형·회차 조합 5개를 보여줍니다.

| 소재 저장 | 실제 프레임 진행률 | 제작 기록 |
|---|---|---|
| ![저장](docs/mobile-saved.jpg) | ![인코딩](docs/mobile-progress.jpg) | ![기록](docs/mobile-history.jpg) |

[PC 작업실](docs/pc-history.jpg) · [PC 제작 중](docs/pc-progress.jpg) · [작업실 코드](workspace.js)

- 추천식으로 선정한 유형별 최대 3개 안에서 미제작 소재, 관심 분야, 기존 추천 순으로 표시합니다. 제작한 소재는 숨길 수 있습니다.
- 모델별 TOP 3 대상과 순서를 이전 방문과 대조합니다. 저장·예정·제작 이력은 질문, 영상 유형, 회차를 구분합니다. 새 회차는 다시 제작할 수 있으며 신규·변경 표시는 답변 변화 기준입니다. 신규·변경 표시는 현재 탭 세션에 유지합니다.
- 설정과 작업 기록은 브라우저 로컬 저장소에 남습니다. 브라우저 데이터를 삭제하면 사라집니다. MP4 파일은 직접 저장하세요. 로그인과 기기 간 동기화는 제공하지 않습니다.
- `node workspace-test.cjs`로 우선 정렬과 저장·숨김을 검사합니다. 개발용 전자책 이전 회차 캐시가 있으면 결과 변경도 재현합니다.

## 디자인과 오류 대응

[웹 스타일](style.css)은 아이보리 #F6F3EB 위에 흰 패널을 두고 브랜드·제작 버튼에는 #6846B6, 보조 강조에는 #E7DDF7을 사용합니다. 미리보기와 버튼은 바깥 그림자, 입력창과 색상 선택은 안쪽 그림자로 구분합니다. 모바일에서는 하단 내비게이션, 두 줄 추천 탭, 세로형 편집기를 씁니다. 영상 색상은 편집기의 독립 설정을 따릅니다.

| 검색 결과 없음 | 지연 안내 | 요청 제한 및 재시도 | 마지막 정상 자료 |
|---|---|---|---|
| ![검색](docs/mobile-empty.jpg) | ![지연](docs/state-slow.jpg) | ![제한](docs/state-429.jpg) | ![서버 오류](docs/state-503.jpg) |

[추천 없음](docs/state-none.jpg) · [빈 기록](docs/state-history.jpg) · [자료 누락](docs/state-missing.jpg) · [연결 실패](docs/state-offline.jpg) · [수집 한도](docs/state-limit.jpg) · [수집 실패와 제작 불가 분야](docs/state-error.jpg) · [생성 실패](docs/state-render.jpg) · [인코더 미지원](docs/state-unsupported.jpg)

오류 화면은 [로컬 Chrome 모의 테스트](errors-test.cjs)에서 캡처했습니다. 자료 응답이 1.2초를 넘으면 지연을 안내하며 12초에 중단합니다. catalog.json 요청 실패 시 이전에 검증해 저장한 자료와 측정일을 표시합니다. 첫 방문 등 캐시가 없으면 재시도를 제공합니다. 페이지 전체 오프라인 사용은 지원하지 않습니다.

수집 명령이 실패하면 해당 작업의 .cache/*.status에 오류 종류만 남깁니다. 같은 환경에서 기존 snapshot.json으로 빌드하고 재배포하면 원본 갱신 실패가 표시됩니다. 수집이 성공하면 해당 표시를 지우며 배포본은 다음 배포 때 갱신됩니다.

## 무엇을 해결하나요?

숏폼 제작자가 여러 AI에 같은 질문을 하고, 답변의 차이를 찾고, 결과를 자막과 효과음에 맞춰 편집하는 과정을 줄입니다. AI Arena는 의견이 갈리는 주제와 일치하는 주제를 먼저 보여 줍니다. 영상 제작 전에 원본 서비스별 순번과 자체 집계 근거를 확인할 수 있습니다.

## 심사 체험 순서

1. 홈에서 **이번 주 발견된 콘텐츠 → 순위 급변**을 선택합니다. 전자책 리더기의 이전·현재 자체 집계 결과를 비교해 보세요.
2. 또는 영상 소재 탐색에서 ‘음성’, ‘전자책’, ‘미스터리’를 검색합니다.
3. 영상 기획서에서 6개 서비스의 TOP 3와 종합 점수를 확인하고 **영상 만들기**를 누릅니다.
4. 기본 대결에서는 배치와 공개 순서도 고를 수 있습니다. 모든 유형에서 채널 이름과 아이콘, 색상을 정합니다. 미리보기에서 확인한 후 **영상 생성 → MP4 저장**을 누릅니다.

로그인이나 개인 API 키는 필요하지 않습니다. 내보내기는 H.264와 AAC WebCodecs 인코더가 지원되는 최신 PC Chrome 또는 Edge를 권장합니다. 모바일 화면에 대응하지만 모든 모바일 기기의 인코딩을 보장하지 않습니다.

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

[전자책](https://ai-arena-genrank.vercel.app/questions/e-readers-overall-ko) · [AI 음성](https://ai-arena-genrank.vercel.app/questions/ai-voice-generation-tools-ko) · [미스터리](https://ai-arena-genrank.vercel.app/questions/mystery-novels-ever-written-ko) · [Kindle Paperwhite 소재](https://ai-arena-genrank.vercel.app/brands/8886ec21-c2c2-495c-b0bb-cb2b37e35640) · [브랜드 원문](https://www.genrank.com/ko-kr/e/kindle-paperwhite-2)

공개판 173개 URL에서 자바스크립트 실행 전 HTML, 개별 제목과 설명, canonical, OG 이미지 주소 및 JPEG 응답을 확인했습니다. 내 작업실은 개인용이라 색인에서 제외합니다. 모델별 카드와 자체 집계는 질문 원문을, 대상명은 관련 기획서 목록을 연결합니다. 대상 152개 중 62개는 브랜드 원문도 연결하고 나머지 90개는 개별 주소 미확인으로 질문 원문을 안내합니다. 외부 페이지 전체의 응답은 검증하지 못했습니다.


- [제품 영상 소재](https://ai-arena-genrank.vercel.app/categories/products) · [제품 원문](https://www.genrank.com/ko-kr/c/products) · [전자책 질문 원문](https://www.genrank.com/ko-kr/q/e-readers-overall-ko)
- 브랜드 주소는 이름으로 추측하지 않습니다. 첫 제출 표본에 slug가 빠진 대상은 [공식 사이트에서 확인한 링크와 ID 매핑](brands.json)을 사용합니다. 개별 주소가 없는 대상은 질문 원문에서 확인할 수 있습니다. 이후 수집에서는 API의 대상 slug를 보존합니다. 원본 페이지는 회차가 갱신되면 제출판과 순위가 다를 수 있습니다.
- [사이트맵](https://ai-arena-genrank.vercel.app/sitemap.xml)에는 홈, 탐색, 카테고리 3개, 질문 16개, 브랜드·추천 대상 152개가 포함됩니다. [정적 생성 코드](seo.cjs)가 해당 페이지별 HTML 본문과 제목, 설명, canonical, OG 이미지, 공유 메타데이터를 만듭니다. 기존 쿼리 주소도 브라우저에서 열립니다.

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

서버를 켜고 TEST_URL 환경 변수에 끝이 /인 서비스 주소를 지정합니다. 로컬 기본 주소는 http://127.0.0.1:4174/ 입니다. node catalog-test.cjs는 320px에서 전체 50개 제작 화면과 계산표 너비, 장면 전환과 일부 조건을 검사합니다. node stories-test.cjs는 11가지 유형별 MP4를 output 폴더에 저장하고 재생·해상도·길이 및 작업실 기록을 검증합니다. node proof.cjs는 PC·모바일 크기 화면 캡처와 MP4 재생·저장을 확인합니다. node errors-test.cjs는 브라우저에서 오류 상황을 모의합니다. node seo-test.cjs는 공개 사이트맵의 HTML 및 OG 이미지를 확인합니다. node posters.cjs는 로컬 서버를 사용해 실제 영상 미리보기 프레임을 갱신합니다.
