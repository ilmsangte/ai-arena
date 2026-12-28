# AI Arena

오늘 올릴 정보형 쇼츠가 필요한 1인 크리에이터가 GenRank 질문 하나에서 여러 소재를 찾고, 한 번의 설정으로 영상별 MP4와 게시 문구를 ZIP으로 받습니다.

[서비스](https://ai-arena-genrank.vercel.app/) · [실제 역전 MP4](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4) · [5편 비교](docs/VIDEO-RESULTS.md) · [공개 검증](https://ai-arena-genrank.vercel.app/verification) · [오류 11종](https://ai-arena-genrank.vercel.app/verification/errors) · [24조건 상세](EVALUATION.md)

## 실제 사용한 GenRank API

[공식 API v2](https://www.genrank.com/data/api) 기본 주소는 https://www.genrank.com/api/v2 입니다. 아래 경로는 모두 GET 요청이며 인증 헤더는 로컬 수집 프로세스에서만 설정합니다.

| 실제 API 경로 | 수집 목적 | 사용자 화면과 처리 |
|---|---|---|
| `GET /api/v2/runs?language=ko` | 완료된 한국 전국판 회차 확인 | 홈과 영상 기획서의 기준 회차, 중복 수집 방지 |
| `GET /api/v2/categories/{key}/questions?limit=200&language=ko` | products, software, content의 첫 페이지에서 질문, 분류, rank.score 확인 | 영상 소재 탐색, 분야별 정렬, 소재 점수의 분야 내 상대값 |
| `GET /api/v2/questions/results?slugs={쉼표로 연결한 slug}&language=ko` | 선별한 질문의 최신 AI 서비스별 대상 ID, 순번, 측정일 수집 | 6곳의 TOP 3 검증, 썸네일·영상 기획서·영상·의견 충돌과 만장일치 분석 |
| `GET /api/v2/questions/{slug}/results?week={YYYY-MM-DD}&language=ko` | 로컬에 없는 직전 주 질문 결과 보충 | 자체 종합 순위 급변 근거 |
| `GET /api/v2/questions/{slug}/results?language=en` | 사전에 매칭한 북미 질문 결과 수집 | 국가별 차이 카드와 기획서 비교 근거 |

[한국판 수집 코드](fetch.cjs) · [이전 회차 및 북미 수집](compare.cjs) · [추천식](discover.cjs) · [점수 합산](rank.js)

한국판 완료 회차가 같으면 목록과 답변을 다시 받지 않습니다. 새 회차에서는 기존 캐시를 이전 회차 자료로 보존합니다. 다건 응답은 질문 수만큼 한도에 반영되므로 남은 일·월 한도를 확인합니다. 수집 중 오류 또는 한도 초과 시 기존 공개판은 그대로 유지합니다. 429는 Retry-After 이후 수동 재실행합니다. 공개 앱에서는 정적 catalog.json만 읽습니다.


## 로컬 실행

Node.js 24 이상에서 npm ci → npm start → 로컬 주소 `http://127.0.0.1:4174/` 접속. npm run build는 dist를 생성합니다. 기본 실행은 키 없이 가능합니다. [환경 변수 예시](.env.example)는 자동 로드되지 않습니다. 로컬 수집기에만 GENRANK_API_KEY를 지정하고 npm run sync → npm run snapshot → npm run build 후 배포합니다.

## 24개 확인 항목

| 기준 | 확인할 동작과 근거 | 상세 |
|---|---|---|
| 1 독창성 · 제작 형식 | 전체 선택 후 한 번에 MP4 5편 생성 | [근거](docs/VIDEO-RESULTS.md) |
| 2 독창성 · 사용자별 결과 | 프리셋·BGM 선택과 직접 입력 표로 결과 변경 | [근거](docs/VIDEO-RESULTS.md) |
| 3 독창성 · 공유할 발견 | 할리갈리 최다 득표와 1점 역전을 영상으로 비교 | [근거](docs/VIDEO-RESULTS.md) |
| 4 데이터의 새 쓰임 · 업무 결합 | 실제 응답으로 영상을 만들고 ZIP으로 게시 자료 저장 | [근거](docs/VIDEO-RESULTS.md) |
| 5 데이터의 새 쓰임 · 응답 근거 | 기획서에서 6개 모델의 TOP 3 총 18자리 대조 | [근거](docs/DATA-FINDINGS.md) |
| 6 데이터의 새 쓰임 · 새 사실 | 1위 1표인 스팟 잇!이 4곳에 등장한 근거 확인 | [근거](docs/DATA-FINDINGS.md) |
| 7 사용자와 문제 · 누가 언제 | 오늘 올릴 소재가 없는 1인 제작자가 추천 열기 | [근거](docs/USER-WORKFLOW.md) |
| 8 사용자와 문제 · 첫 한 줄 | 질문은 하나, 쇼츠는 여러 편 문구와 샘플 확인 | [근거](docs/USER-WORKFLOW.md) |
| 9 사용자와 문제 · 재방문 | 저장 후 제작 기록 5건과 미제작 필터 확인 | [근거](docs/USER-WORKFLOW.md) |
| 10 핵심 기능 · 실제 결과 | 보드게임 질문에서 9점과 8점 합산 확인 | [근거](docs/VIDEO-RESULTS.md) |
| 11 핵심 기능 · 선택 반영 | 역전·소수 의견 등 선택한 유형별 미리보기 전환 | [근거](docs/VIDEO-RESULTS.md) |
| 12 핵심 기능 · 후속 행동 | 제목과 캡션 수정 후 완성본 ZIP 저장 | [근거](docs/VIDEO-RESULTS.md) |
| 13 디자인과 만듦새 · 서비스 고유 구성 | 세로 샘플 옆에서 제작 및 저장 선택 | [근거](docs/MOBILE-VERIFICATION.md) |
| 14 디자인과 만듦새 · 화면 문구 | 만들 영상 선택에서 완성본 ZIP 저장까지 확인 | [근거](docs/MOBILE-VERIFICATION.md) |
| 15 디자인과 만듦새 · 반응형 위계 | 기본·세부 설정과 미리보기 5개 폭 검사 | [근거](docs/MOBILE-VERIFICATION.md) |
| 16 검색 노출 · 초기 HTML | 소스에서 질문 16개와 추천 확인 | [근거](docs/SEO-VERIFICATION.md) |
| 17 검색 노출 · 고유 메타 | 사이트맵 176개 제목·설명·이미지 대조 | [근거](docs/SEO-VERIFICATION.md) |
| 18 검색 노출 · 독립 주소 | 질문·브랜드·분야의 canonical 확인 | [근거](docs/SEO-VERIFICATION.md) |
| 19 GenRank.com 연결 · 원문 링크 | 질문 원문과 개별 브랜드 62개 연결 확인 | [근거](docs/DATA-FINDINGS.md) |
| 20 GenRank.com 연결 · 측정 주 | 기획서와 완료 화면의 출처·날짜 대조 | [근거](docs/DATA-FINDINGS.md) |
| 21 GenRank.com 연결 · 캐시와 갱신 | 정적 카탈로그 로드와 동일 회차 반환 코드 대조 | [근거](docs/USER-WORKFLOW.md) |
| 22 안정성 · 키 분리 | 수집기 인증 헤더와 공개 JSON 필드 검사 | [근거](build.cjs) |
| 23 안정성 · 화면 복구 | 빈 결과·지연·429 등 11개 상태 재현 | [근거](docs/ERROR-HANDLING.md) |
| 24 안정성 · 문서와 실행 | README 상단 GET 5종과 실행 명령 대조 | [근거](fetch.cjs) |

## 실제 발견

[보드게임](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko)에서 할리갈리는 1위 2표와 2위 1표로 8점, 스팟 잇!은 1위 1표와 2위 3표로 9점입니다. 2026-12-27 주간 6개 모델의 응답에 3·2·1점을 적용한 자체 집계입니다. [전체 계산표](docs/DATA-FINDINGS.md)

## 영상 제작

추천 → 원하는 유형 선택 → 디자인 프리셋과 자체 BGM 10곡 중 선택 → 순차 제작 → 제목·캡션과 MP4 저장. [직접 입력](https://ai-arena-genrank.vercel.app/?page=custom)도 지원합니다. [다음 방문](docs/USER-WORKFLOW.md)에는 같은 브라우저의 설정과 제작 기록을 사용합니다.

## 검증

[오류 11종](docs/ERROR-HANDLING.md) · [Chrome 360~1440px](docs/MOBILE-VERIFICATION.md) · [초기 HTML 176개](docs/SEO-VERIFICATION.md). 실기기 시험과 외부 원문 전체 열람은 확인 범위 밖입니다.

<img src="docs/live/home.jpg" width="30%" alt="샘플"> <img src="docs/live/select.jpg" width="30%" alt="5편 선택"> <img src="docs/live/complete.jpg" width="30%" alt="결과">

## 기술 자료

[기술 및 운영](docs/OPERATIONS.md) · [상세 검증](EVALUATION.md) · [분석](stories.cjs) · [편집](editor.js) · [음원 및 이용 범위](MUSIC.md) · [렌더링](app.js) · [일괄 처리](batch.js) · [제작 기록](workspace.js) · [공개 검사](release-check.cjs) · [출처 GenRank.com](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko)
