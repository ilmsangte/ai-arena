# AI Arena

[실제 대표 영상](https://ai-arena-genrank.vercel.app/media/proof/wiki.mp4) · [바로 제작](https://ai-arena-genrank.vercel.app/?page=make&slug=film-hollywood-best-general-2&kind=wiki) · [GenRank 영화 원문](https://www.genrank.com/ko-kr/q/film-hollywood-best-general-2)

| Newspaper Scrapbook · PC | 모바일 |
|---|---|
| ![작업대](docs/cut-home1440.jpg) | ![세로 작업대](docs/cut-home390.jpg) |

신문에서 오린 기사처럼 영상 제목과 측정일, 출처를 함께 읽고 제작할 수 있도록 구성했습니다. [paper.cjs](paper.cjs)가 불규칙한 윤곽과 밝은 단면, 섬유를 SVG로 그립니다. [cut.css](cut.css)의 9분할 테두리는 배경에만 적용합니다. 아이보리 바탕에 얇은 신문지, 밝은 편집지, 크라프트 메모와 인화지를 구분했습니다. 테이프는 대표 필름과 추천 기사에만 두고 제목 위에 여백을 남겼습니다. 모바일에서는 영상 다음에 50px 제작 버튼을 놓습니다.

[이전 PC](docs/before-scrap1440.jpg) · [이전 모바일](docs/before-scrap390.jpg) · [추천 기사](docs/cut-home-clips390.jpg) · [선택](docs/cut-detail-clips390.jpg) · [편집](docs/cut-editor1440.jpg) · [자체 제작](docs/cut-custom390.jpg) · [작업실](docs/cut-workspace390.jpg) · [제작 진행](docs/cut-progress1366.jpg) · [완료와 다운로드](docs/cut-result1366.jpg) · [화면 검사](cut-test.cjs)

매일 정보형 쇼츠를 올리는 1인 크리에이터가 오늘 게시할 소재를 찾지 못했을 때, 실제 AI 답변에서 소재를 고르고 여러 편의 MP4와 게시 문구를 한 번에 만듭니다.

**영어판 위키피디아에서 30일간 가장 많이 읽힌 영화 문서가 AI 추천에서는 5위라면?** 비교한 스릴러 5편 중 프레스티지는 172,956회로 1위, AI 추천 2점으로 5위였습니다. 7일로 좁히면 셔터 아일랜드가 43,637회로 1위입니다. 같은 질문에서 기존 랭킹 편과 조회수 비교 편을 골라 한 번에 제작할 수 있습니다.

[위키 조회수 vs AI 영상](https://ai-arena-genrank.vercel.app/media/proof/wiki.mp4) · [분석과 계산표](https://ai-arena-genrank.vercel.app/questions/film-hollywood-best-general-2?kind=wiki#script) · [후보 검증·API·계산식](docs/WIKI.md) · [제작 화면](docs/wiki-home.jpg)

2026-12-29 UTC 종료 기준 영어판 문서 조회수(Wikimedia Analytics, CC0)와 한국어 GenRank 2026-12-27 회차를 비교합니다. 문서 조회수는 검색량이나 선호도를 나타내지 않습니다.

[GenRank 영화 질문 원문](https://www.genrank.com/ko-kr/q/film-hollywood-best-general-2) · [두 편 선택](https://ai-arena-genrank.vercel.app/questions/film-hollywood-best-general-2?kind=wiki#chooseVideos) → 랭킹 대결과 위키 비교 선택 → 기본값으로 미리보기 → 생성 → 개별 MP4 또는 제목·캡션 포함 ZIP 저장

**프레스티지 한 사례로 저장까지 확인하기** · [현재 화면 재현 코드](path-test.cjs) · [공개 MP4](https://ai-arena-genrank.vercel.app/media/proof/wiki.mp4)

| 실제 화면 | 이어서 할 일 | 구현 |
|---|---|---|
| [조회 1위·추천 5위와 제작 버튼](docs/path-story.jpg) | 한 편이면 [바로 영상 만들기](https://ai-arena-genrank.vercel.app/?page=make&slug=film-hollywood-best-general-2&kind=wiki)를 누릅니다. | [ui.js](ui.js) showcase, makeUrl |
| [두 편 선택](docs/path-selection.jpg) | [여러 편 선택](https://ai-arena-genrank.vercel.app/questions/film-hollywood-best-general-2?kind=wiki#chooseVideos)에서 AI 랭킹 대결과 위키 비교를 체크합니다. | [batch.js](batch.js) selection |
| [편집과 재생](docs/path-editor.jpg) | 기본값이나 저장한 설정으로 미리보고 영상 생성을 누릅니다. | [app.js](app.js) init, render |
| [완료와 MP4 저장](docs/path-save.jpg) · [게시 문구 저장](docs/path-text.jpg) | 단일 제작에서는 MP4와 제목·캡션 TXT를 각각 저장합니다. | [editor.js](editor.js) publish |
| [두 편 완료와 ZIP 저장](docs/path-zip.jpg) | 개별 MP4 또는 영상·캡션·목록·출처를 담은 완성본 ZIP을 받습니다. | [batch.js](batch.js) batch · [pack.js](pack.js) contentPack |

[초기 HTML 대조 코드](source-audit.cjs) · [영화 질문](https://ai-arena-genrank.vercel.app/questions/film-hollywood-best-general-2) → [GenRank 질문](https://www.genrank.com/ko-kr/q/film-hollywood-best-general-2) · [콘텐츠 분야](https://ai-arena-genrank.vercel.app/categories/content) → [GenRank 분야](https://www.genrank.com/ko-kr/c/content) · [Kindle Paperwhite](https://ai-arena-genrank.vercel.app/brands/8886ec21-c2c2-495c-b0bb-cb2b37e35640) → [GenRank 브랜드](https://www.genrank.com/ko-kr/e/kindle-paperwhite-2). 브랜드 주소를 확인하지 못한 경우 답변 옆의 질문 원문에서 확인할 수 있습니다.

**오류가 발생하면** [실제 화면과 복구 방법](docs/ERROR-HANDLING.md) · [테스트 상황별 재현 화면](https://ai-arena-genrank.vercel.app/verification/errors)

| 조건 | 화면 안내 및 다음 행동 | 코드와 캡처 |
|---|---|---|
| 검색 결과 없음 | 다른 키워드 입력 또는 전체 질문 보기 | ui.js draw · [화면](docs/state-search.jpg) |
| 지연·429·503·연결 실패 | 로딩 안내 후 한도 또는 연결 오류가 표시되면 다시 시도 | ui.js load · [화면](docs/state-503.jpg) |
| 위키 조회수 자료 누락 | GenRank 소재로 계속 제작하거나 다시 시도 | ui.js load · [화면](docs/state-wiki.jpg) · [검사](errors-test.cjs) |
| 렌더링 실패 | 다시 시도 또는 일괄 제작 중 실패한 편만 재제작 | app.js · batch.js batch · [화면](docs/state-render.jpg) |

Chrome 테스트에서 위키 누락 시 일반 추천 전환과 재시도, 개별 실패 후 3편 저장과 실패 편 재제작, 취소 후 1편 보존을 확인했습니다. [오류별 결과](docs/ERROR-HANDLING.md)

**오늘 올릴 쇼츠가 여러 편 필요한데, 찾은 소재는 질문 하나뿐이라면?** 가족 보드게임 질문 하나에서 서로 다른 이야기 5개를 찾아, 채널 디자인과 음악을 한 번 설정하고 MP4 5편과 게시용 제목·캡션을 ZIP으로 만들었습니다.

[바로 만들기](https://ai-arena-genrank.vercel.app/) · [50초 시연 영상](https://ai-arena-genrank.vercel.app/media/promo-v2.mp4) · [실제 역전 쇼츠 MP4](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4) · [5편 비교](docs/VIDEO-RESULTS.md) · [공개 검증](https://ai-arena-genrank.vercel.app/verification) · [출처: GenRank.com](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko)

| ① 만들 영상 선택 | ② 한 번만 설정 | ③ 일괄 제작 결과 |
|---|---|---|
| [![5개 소재](docs/live/select.jpg)](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) | [![모바일 편집](docs/live/editor.jpg)](docs/live/studio1440.jpg) | [![여러 완성본](docs/batch-mobile-results.jpg)](docs/batch-results.jpg) |

[개편 전 모바일](docs/signal/before390.jpg) · [모바일 홈](docs/live/start390.jpg) · [개별 영상과 제목](docs/live/complete.jpg) · [새 PC 홈](docs/live/start1440.jpg) · [PC 편집](docs/live/studio1440.jpg). 시연 영상은 [촬영 당시 버전](https://github.com/ilmsangte/ai-arena/commit/e3af88d7a82ff0a53d3a0a5ac0f3e08e196f06cd)이며 이후 첫 화면과 출처 안내가 개선됐습니다.

## 실제 사용하는 GenRank API

기본 주소는 `https://www.genrank.com`입니다. 아래 요청은 로컬 수집기에서 보냅니다. 공개 사이트는 [정적 카탈로그](https://ai-arena-genrank.vercel.app/catalog.json)를 읽으므로 방문자가 키를 입력할 필요가 없습니다.

| 실제 API 호출 경로 | 호출 파일 및 함수 | 사용하는 응답 데이터 | 실제 서비스에서 수행하는 일 |
|---|---|---|---|
| `GET /api/v2/runs?language=ko` | [fetch.cjs sync → api](https://github.com/ilmsangte/ai-arena/blob/2c307832cfd035de4de1ddb613cc9f05ef69d3a2/fetch.cjs#L17) | runs의 status, week_start | 완료된 한국 회차 확인. 캐시와 같으면 한국 질문 재수집 생략 |
| `GET /api/v2/categories/{key}/questions?limit=200&language=ko` | [fetch.cjs sync → api](https://github.com/ilmsangte/ai-arena/blob/2c307832cfd035de4de1ddb613cc9f05ef69d3a2/fetch.cjs#L23) | category.name_ko, questions의 slug, status, rank.score | 3개 분야 첫 페이지에서 선정 목록과 일치하는 활성 질문을 [소재 탐색](https://ai-arena-genrank.vercel.app/explore)에 표시 |
| `GET /api/v2/questions/results?slugs={쉼표로 연결한 slug}&language=ko` | [fetch.cjs sync → api](https://github.com/ilmsangte/ai-arena/blob/2c307832cfd035de4de1ddb613cc9f05ef69d3a2/fetch.cjs#L31) | results의 question, models, responses의 model_id, measured_at, entities | 6개 모델의 TOP 3 검증 → 자체 집계 → 기획서와 영상 장면 생성 |
| `GET /api/v2/questions/{slug}/results?week={YYYY-MM-DD}&language=ko` | [compare.cjs sync → api](https://github.com/ilmsangte/ai-arena/blob/2c307832cfd035de4de1ddb613cc9f05ef69d3a2/compare.cjs#L35) | week_start, responses의 모델별 대상 ID와 순번 | [전자책 단말기](https://ai-arena-genrank.vercel.app/questions/e-readers-overall-ko?kind=change)의 전주와 이번 주 1위 비교 |
| `GET /api/v2/questions/{slug}/results?language=en` | [compare.cjs sync → api](https://github.com/ilmsangte/ai-arena/blob/2c307832cfd035de4de1ddb613cc9f05ef69d3a2/compare.cjs#L35) | question.slug, week_start, 모델과 대상별 순번 | 사전 매칭한 [한국·북미 질문](https://ai-arena-genrank.vercel.app/questions/apps-organizing-personal-life-ko?kind=market)의 공통 추천과 차이 표시 |

## 로컬 실행

Node.js 24 이상이 필요합니다. 저장소 루트에서 실행하세요.

```sh
npm ci
npm start
```

브라우저에서 `http://127.0.0.1:4174/`를 엽니다. 기본 실행과 `npm run build`에는 키가 필요 없습니다. 데이터를 갱신할 때만 로컬 프로세스에 `GENRANK_API_KEY`를 설정합니다. [.env.example](.env.example)은 자동 로드되지 않습니다. [수집·배포 순서](docs/OPERATIONS.md)

## Signal Orange로 바뀐 제작 화면

여러 추천 중 제작할 소재를 발견하는 순간을 번트 오렌지(#C64B28)로 표시했습니다. 아이보리 바탕에 주제·추천 이름 검색, 영상 만들기와 자체 제작을 먼저 놓고, 카드에는 영상 프레임과 추천 이유를 담았습니다. [모바일 홈](docs/live/start390.jpg) · [PC 홈](docs/live/start1440.jpg) · [개편 전후와 대비](docs/MOBILE-VERIFICATION.md). 시연 영상은 이전 웹 디자인이며 저장된 영상 색상은 바뀌지 않습니다.

## 보드게임 1위 표를 가장 많이 받은 게임이 왜 2위일까?

2026-12-27 측정 주의 [질문 한 개](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko)에서 AI 6곳의 TOP 3를 비교했습니다. 할리갈리는 1위 두 번과 2위 한 번으로 8점, 스팟 잇!은 1위 한 번과 2위 세 번으로 9점입니다. 3·2·1점은 AI Arena 자체 배점입니다.

| 영상 첫 장면에서 던질 질문 | 실제 결과물 |
|---|---|
| AI 여섯 곳의 추천을 합치면 누가 이길까? | [랭킹 대결 · 스팟 잇! 9점](https://ai-arena-genrank.vercel.app/media/proof/battle.mp4) |
| 최다 1위 표를 받고도 졌다고? | [역전 · 차선 표가 만든 1점 차이](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4) |
| 첫 선택만 보면 놓치는 게임은? | [숨은 추천 · 스팟 잇!을 4곳이 추천](https://ai-arena-genrank.vercel.app/media/proof/hidden.mp4) |
| 다른 다섯 곳이 한 번도 고르지 않은 1위는? | [소수 의견 · 세 곳의 독자적 선택](https://ai-arena-genrank.vercel.app/media/proof/solo.mp4) |
| 같은 질문에 얼마나 다른 답이 나올까? | [의견 충돌 · 추천 18자리에서 13종 등장](https://ai-arena-genrank.vercel.app/media/proof/conflict.mp4) |

[18자리 원자료와 계산표](docs/DATA-FINDINGS.md) · [모델별 순위 합산](rank.js) · [영상 유형 선택 규칙](stories.cjs). 모든 질문에서 5편이 나오는 것은 아닙니다.

## 오늘 제작하고 다음 방문에 이어가기

1. [홈](https://ai-arena-genrank.vercel.app/)에서 샘플을 재생하거나 저장하고 추천 카드를 엽니다. [기획서](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=reverse)에서 계산 근거를 보고 필요한 영상만 체크하거나 전체 선택합니다.
2. [편집기](docs/live/editor.jpg)에서 채널·프리셋·속도·BGM을 한 번 정합니다. [진행 화면](docs/live/progress.jpg)에서 브라우저가 한 편씩 렌더링합니다. [완료 화면](docs/batch-results.jpg)에서는 제목과 캡션을 수정하고 MP4 또는 전체 ZIP을 저장합니다.
3. 다음 날 같은 브라우저에서 [내 작업실](https://ai-arena-genrank.vercel.app/workspace)을 열어 저장한 소재와 제작 기록을 확인합니다. 홈에서 제작한 소재를 숨기고 이전 설정으로 새 영상을 만듭니다. [첫 방문·재방문 검사](docs/USER-WORKFLOW.md)
4. 직접 준비한 순위나 투표 자료는 [자체 제작](https://ai-arena-genrank.vercel.app/?page=custom)에서 입력합니다. 사용자 자료에는 GenRank 출처를 자동으로 붙이지 않습니다.

## 데이터와 제작 환경의 한계

- [공개 표본](https://ai-arena-genrank.vercel.app/reports/sectors)은 한국 3개 분야 16문항입니다. [스냅샷 반영 기록](https://github.com/ilmsangte/ai-arena/commit/da9dbb759de70a52f9225b4b7dcae4cdb8a214bc)은 2026-12-27입니다. **수동 갱신**이며 화면의 ‘이번 주’는 표시된 측정 회차를 뜻합니다.
- 카탈로그 응답이 1.2초를 넘으면 안내하고 요청은 12초에 중단합니다. 캐시가 있으면 측정일과 이전 자료를 보여 줍니다. 일괄 제작은 한 편이 실패해도 계속되며 실패분만 재시도할 수 있습니다. [11개 상황과 복구](docs/ERROR-HANDLING.md) · [실제 안내 재현](https://ai-arena-genrank.vercel.app/verification/errors)
- 모바일은 미리보기 아래에 설정을 놓고 PC는 좌우에 놓습니다. [360~1440px Chrome 검사](docs/MOBILE-VERIFICATION.md)는 실기기 테스트가 아닙니다. 생성에는 호환되는 브라우저 인코더가 필요합니다.
- [질문](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko), [분야](https://ai-arena-genrank.vercel.app/categories/products), [브랜드](https://ai-arena-genrank.vercel.app/brands/8886ec21-c2c2-495c-b0bb-cb2b37e35640)는 JavaScript 없이도 본문과 원문 링크를 확인할 수 있습니다. [176개 URL과 대표 메타데이터](docs/SEO-VERIFICATION.md)

## 구현과 검증

[파일별 역할·운영](docs/OPERATIONS.md) · [24개 조건별 상세 근거](EVALUATION.md) · [공개 검사 코드](evidence-test.cjs) · [음원 제작 및 이용 범위](MUSIC.md)

OpenAI Codex를 코드 작성과 테스트, 문서 정리에 사용했습니다. 공개 서비스의 분석과 게시 문구는 로컬 계산과 템플릿으로 생성합니다. [사용 도구와 외부 리소스](docs/OPERATIONS.md)
