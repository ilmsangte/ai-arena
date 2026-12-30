## 영어판 위키피디아 조회수와 AI 추천

[공개 비교 편 MP4](https://ai-arena-genrank.vercel.app/media/proof/wiki.mp4) · [같은 질문의 두 편 선택](https://ai-arena-genrank.vercel.app/questions/film-hollywood-best-general-2?kind=wiki) · [GenRank 원문](https://www.genrank.com/ko-kr/q/film-hollywood-best-general-2) · [프레스티지 일별 원본](https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia.org/all-access/user/The_Prestige/daily/2026113000/2026122900)

한국어 GenRank 2026-12-27 회차의 반전 스릴러 추천 중 영어판의 같은 영화로 확인한 5편만 비교했다. 7일은 2026-12-23~29, 30일은 2026-11-30~12-29로 두 구간 모두 UTC이며 끝날을 포함한다.

|영화|7일 조회수|30일 조회수|AI 점수|
|---|---:|---:|---:|
|셔터 아일랜드|43,637|145,198|9|
|식스 센스|22,800|84,444|8|
|유주얼 서스펙트|19,334|71,041|6|
|나를 찾아줘|21,922|83,176|5|
|프레스티지|39,259|172,956|2|

프레스티지는 30일 1위, 7일 2위, AI 5위다. 두 기간은 겹치므로 전주 대비 변화로 해석하지 않는다. 문서 조회수는 같은 문서의 반복 조회를 포함할 수 있으며 순방문자, 검색량, 구매율, 선호도, 시장점유율을 측정하지 않는다. 언어판은 국가 필터가 아니다.

### 검증 및 선정

- 16개 질문에서 6개 주제, 26개 문서의 780일분을 검증했다. 클라우드 저장 서비스의 3개 후보는 두 기간 모두 AI와 순서가 같아 추천에서 제외했다. 스릴러, 개발 도구, 일정 관리, 온라인 교육, 추리 소설은 차이가 있었다.
- [문서 대응표](../wiki-map.json)는 작품 유형, 서비스와 기업 구분, 한국어 연결 문서와 설명을 검토해 정했다. 영어판 GET /w/api.php의 action=query, prop=pageprops|langlinks, redirects=1로 문서와 Wikidata ID를 확인한다. Cursor는 회사 문서의 섹션으로 연결돼 제외했고 DataCamp는 문서가 없어 제외했다. The Prestige (film)은 영화 본문 The Prestige로 확인한 후 본문만 집계했다. 다른 언어판, 리다이렉트, 동음이의 문서는 합산하지 않았다.
- [Wikimedia Analytics](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html)의 GET /api/rest_v1/metrics/pageviews/per-article/en.wikipedia.org/all-access/user/{article}/daily/{start}/{end}를 사용한다. [데이터 정책과 CC0 1.0](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/access-policy.html)은 조회 통계에 적용된다. 문서 본문과 영화 이미지는 영상에 사용하지 않았다.
- [계산 코드](../wiki.cjs)는 같은 후보에 대해 6개 AI의 3·2·1점 합계와 문서별 7일·30일 합계를 각각 내림차순으로 매긴다. 동점은 공동 순위다. 각 후보의 두 기간 중 더 큰 AI 대비 절대 순위 차를 취한다. 소재 점수는 (최대 차 × 0.65 + 평균 차 × 0.35) ÷ (후보 수 − 1) × 100을 반올림한다. 3개 이상 후보가 있고 차이가 있어야 추천한다. 점수는 소재 정렬용이다.
- [수집기](../wiki-fetch.cjs) 실행 명령은 node wiki-fetch.cjs 2026-12-29 이다. 키 없이 연락처가 포함된 User-Agent로 순차 요청한다. 문서별 로컬 캐시에서 30일을 검증한 뒤 [공개 스냅샷](../wiki-data.json)을 갱신한다. npm run build 후 재배포한다. 방문 중 API 호출이나 예약 수집은 없다. GenRank 회차와 종료일이 7일 넘게 벌어지면 비교 편을 숨긴다.

### 실제 제작 검증

Chrome에서 Ocean 프리셋, 빠른 속도로 랭킹 대결과 조회수 비교 편을 순차 제작했다. 5.09초 뒤 ZIP에 MP4 두 편과 개별 캡션, 목록, 출처가 생성됐다. [브라우저 검사](../wiki-browser.cjs)는 데스크톱 및 모바일 크기에서 선택, 편집, 저장을 점검한다. 390px 모바일 에뮬레이션에서 개발 도구 편도 별도로 저장했다. 실기기 결과는 포함하지 않는다.

[PC 홈](wiki-home.jpg) · [모바일 홈](wiki-mobile.jpg) · [일괄 제작 완료](wiki-result.jpg)
