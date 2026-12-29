# AI Arena 검증 기록 · 8개 분야 24조건

[공개 페이지 검증 코드](evidence-test.cjs)와 [정적 문서 생성기](verification.cjs)를 함께 확인할 수 있다. 구현 줄 링크는 해당 기능을 검증한 6286bb7에 고정했다. 최신 문서와 검증 페이지 생성기는 현재 브랜치에서 읽는다. [대표 질문과 5편 비교](docs/VIDEO-RESULTS.md) · [API와 실행 방법](README.md) · [갱신 이력과 코드 지도](docs/OPERATIONS.md). 화면 캡처는 시각 자료이며 동작·HTTP 검사는 각 절의 테스트와 함께 확인한다.

## 1. 독창성

### 1. 제작 형식

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 전체 선택 후 한 번에 MP4 5편 생성. [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121) · [release-check.cjs](release-check.cjs) · ZIP에 5개 파일. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/select.jpg). 검증 범위 및 한계 · 다른 참가작 전수 비교 없음.

### 2. 사용자별 결과

[화면 열기](https://ai-arena-genrank.vercel.app/?page=custom) → 프리셋·BGM 선택과 [직접 입력 표](docs/custom-mobile-data.jpg)로 결과 변경. [choose](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/editor.js#L69) · [custom-test.cjs](custom-test.cjs) · 자체 제작 화면·설정 입력 확인. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/editor.jpg). 검증 범위 및 한계 · 자체 제작 자료는 미검증.

### 3. 공유할 발견

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 할리갈리 최다 득표와 1점 역전을 영상으로 비교. [analyze](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L42) · [release-check.cjs](release-check.cjs) · 역전 영상 1편. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/complete.jpg). 검증 범위 및 한계 · 공유 의향은 미측정.

## 2. 데이터의 새 쓰임

### 4. 업무 결합

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 실제 응답으로 영상을 만들고 ZIP으로 게시 자료 저장. [render](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/app.js#L227) · [release-check.cjs](release-check.cjs) · 5편 결과·저장. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/progress.jpg). 검증 범위 및 한계 · 지원 인코더 필요.

### 5. 응답 근거

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 기획서에서 6개 모델의 TOP 3 총 18자리 대조. [sync](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/fetch.cjs#L5) · [release-check.cjs](release-check.cjs) · 18개 답변. [자료](docs/DATA-FINDINGS.md) · [화면](docs/live/select.jpg). 검증 범위 및 한계 · 선별 질문.

### 6. 새 사실

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 1위 1표인 스팟 잇!이 4곳에 등장한 근거 확인. [analyze](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L53) · [release-check.cjs](release-check.cjs) · 4/6 등장. [자료](docs/DATA-FINDINGS.md) · [화면](docs/live/complete.jpg). 검증 범위 및 한계 · 표본 1문항.

## 3. 사용자와 문제

### 7. 누가 언제

[화면 열기](https://ai-arena-genrank.vercel.app/) → 오늘 올릴 소재가 없는 1인 제작자가 추천 열기. [discovery](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L258) · [release-check.cjs](release-check.cjs) · 추천 카드 노출. [자료](docs/USER-WORKFLOW.md) · [화면](docs/live/discover.jpg). 검증 범위 및 한계 · 사용자 인터뷰 없음.

### 8. 첫 한 줄

[화면 열기](https://ai-arena-genrank.vercel.app/) → 질문은 하나, 쇼츠는 여러 편 문구와 샘플 확인. [showcase](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L90) · [release-check.cjs](release-check.cjs) · 샘플 재생. [자료](docs/USER-WORKFLOW.md) · [화면](docs/live/home.jpg). 검증 범위 및 한계 · 자동 재생은 기기 의존.

### 9. 재방문

[화면 열기](https://ai-arena-genrank.vercel.app/workspace) → 저장 후 제작 기록 5건과 미제작 필터 확인. [studio](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/workspace.js#L41) · [workspace-test.cjs](workspace-test.cjs) · 기록 5개. [자료](docs/USER-WORKFLOW.md) · [화면](docs/live/workspace.jpg). 검증 범위 및 한계 · 같은 브라우저.

## 4. 핵심 기능

### 10. 실제 결과

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 보드게임 질문에서 9점과 8점 합산 확인. [tally](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/rank.js#L1) · [release-check.cjs](release-check.cjs) · 스팟 잇! 1위. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/complete.jpg). 검증 범위 및 한계 · 자체 집계.

### 11. 선택 반영

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 역전·소수 의견 등 선택한 유형별 미리보기 전환. [activate](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L74) · [release-check.cjs](release-check.cjs) · 서로 다른 MP4 5개. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/batch.jpg). 검증 범위 및 한계 · 제작 조건별 차이.

### 12. 후속 행동

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 제목과 캡션 수정 후 완성본 ZIP 저장. [cards](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L92) · [release-check.cjs](release-check.cjs) · ZIP 다운로드. [자료](docs/VIDEO-RESULTS.md) · [화면](docs/live/complete.jpg). 검증 범위 및 한계 · SNS 게시는 수동.

## 5. 디자인과 만듦새

### 13. 서비스 고유 구성

[화면 열기](https://ai-arena-genrank.vercel.app/) → 세로 샘플 옆에서 제작 및 저장 선택. [body](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/style.css#L25) · [viewport-test.cjs](viewport-test.cjs) · 홈 CTA 클릭 가능. [자료](docs/MOBILE-VERIFICATION.md) · [화면](docs/live/home.jpg). 검증 범위 및 한계 · 독창성은 정성 판단.

### 14. 화면 문구

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 만들 영상 선택에서 완성본 ZIP 저장까지 확인. [choices](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L61) · [viewport-test.cjs](viewport-test.cjs) · 선택→생성 통과. [자료](docs/MOBILE-VERIFICATION.md) · [화면](docs/live/select.jpg). 검증 범위 및 한계 · 한국어 화면.

### 15. 반응형 위계

[화면 열기](https://ai-arena-genrank.vercel.app/) → 기본·세부 설정과 미리보기 5개 폭 검사. [@media](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/style.css#L3) · [viewport-test.cjs](viewport-test.cjs) · 15화면 점검. [자료](docs/MOBILE-VERIFICATION.md) · [화면](docs/live/studio390.jpg). 검증 범위 및 한계 · Chrome 에뮬레이션.

## 6. 검색 노출

### 16. 초기 HTML

[화면 열기](https://ai-arena-genrank.vercel.app/) → 소스에서 질문 16개와 추천 확인. [emit](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/seo.cjs#L24) · [seo-test.cjs](seo-test.cjs) · 초기 본문 존재. [자료](docs/SEO-VERIFICATION.md) · [화면](docs/live/home.jpg). 검증 범위 및 한계 · 편집은 JS 필요.

### 17. 고유 메타

[화면 열기](https://ai-arena-genrank.vercel.app/sitemap.xml) → 사이트맵 176개 제목·설명·이미지 대조. [og](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/seo.cjs#L4) · [seo-test.cjs](seo-test.cjs) · 각 176개 고유. [자료](docs/SEO-VERIFICATION.md) · [화면](docs/live/choices1440.jpg). 검증 범위 및 한계 · 색인 보장 없음.

### 18. 독립 주소

[화면 열기](https://ai-arena-genrank.vercel.app/categories/products) → 질문·브랜드·분야의 canonical 확인. [emit](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/seo.cjs#L24) · [seo-test.cjs](seo-test.cjs) · canonical 일치. [자료](docs/SEO-VERIFICATION.md) · [화면](docs/live/choices390.jpg). 검증 범위 및 한계 · 유형 옵션은 공유.

## 7. GenRank.com 연결

### 19. 원문 링크

[화면 열기](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko) → 질문 원문과 개별 브랜드 62개 연결 확인. [brand](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L6) · [release-check.cjs](release-check.cjs) · 62개 고유 브랜드 원문. [자료](docs/DATA-FINDINGS.md) · [화면](docs/live/sources.jpg). 검증 범위 및 한계 · 외부 자동 접근 403.

### 20. 측정 주

[화면 열기](https://ai-arena-genrank.vercel.app/questions/apps-organizing-personal-life-ko?kind=market) → 기획서와 완료 화면의 출처·날짜 대조. [credit](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L33) · [release-check.cjs](release-check.cjs) · 국가 비교 원문 2개. [자료](docs/DATA-FINDINGS.md) · [화면](docs/live/sources.jpg). 검증 범위 및 한계 · 국가별 날짜 차이.

### 21. 캐시와 갱신

[화면 열기](https://ai-arena-genrank.vercel.app/catalog.json) → 정적 카탈로그 로드와 동일 회차 반환 코드 대조. [sync](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/fetch.cjs#L17) · [release-check.cjs](release-check.cjs) · 오프라인 시 캐시 노출. [자료](docs/USER-WORKFLOW.md) · [화면](docs/live/home.jpg). 검증 범위 및 한계 · 수집·배포 수동.

## 8. 안정성

### 22. 키 분리

[화면 열기](https://ai-arena-genrank.vercel.app/catalog.json) → 수집기 인증 헤더와 공개 JSON 필드 검사. [api](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/fetch.cjs#L7) · [build.cjs](build.cjs) · 빌드 필드 제한 확인. [공개 필드](build.cjs) · [실행 방법](README.md). 검증 범위 및 한계 · 패턴 검사 한계.

### 23. 화면 복구

[화면 열기](https://ai-arena-genrank.vercel.app/verification/errors) → 빈 결과·지연·429 등 11개 상태 재현. [load](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L172) · [errors-test.cjs](errors-test.cjs) · 11종 안내·복구 확인. [자료](docs/ERROR-HANDLING.md) · [화면](docs/state-429.jpg). 검증 범위 및 한계 · 장애 주입 테스트.

### 24. 문서와 실행

[화면 열기](https://github.com/ilmsangte/ai-arena) → README 상단 GET 5종과 실행 명령 대조. [api](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/fetch.cjs#L7) · [build.cjs](build.cjs) · 빌드와 경로 대조. [공개 필드](build.cjs) · [실행 방법](README.md). 검증 범위 및 한계 · 수집 시에만 키 필요.

## 출처와 운영 확인

[한국 질문](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko) · [제품](https://www.genrank.com/ko-kr/c/products) · [브랜드](https://www.genrank.com/ko-kr/e/kindle-paperwhite-2) · [북미](https://www.genrank.com/en-us/q/apps-organizing-personal-life). 자동화 환경에서 이전에는 HTTP 403, 이번 링크 검사에서는 HTTP 429를 받았으므로 원문 열람 성공으로 집계하지 않았다. 152개 대상 중 원문이 확인된 주소 62개 외에는 해당 질문을 연결한다. [링크 검사](release-check.cjs).

한국판 완료 회차를 [로컬 수집](fetch.cjs)하고 이전 회차와 북미 응답을 [비교](compare.cjs)한다. [빌드](build.cjs)가 snapshot.json에서 공개 필드를 골라 catalog.json을 쓴다. [브라우저](ui.js)는 arena.catalog.v2로 마지막 정상 판을 유지한다. 실제 회차 변경을 강제로 발생시키지 않았다. 공개 키를 요구하지 않으며 저장소와 빌드의 비밀 문자열 검사는 모든 유출 가능성을 보증하지 않는다.
