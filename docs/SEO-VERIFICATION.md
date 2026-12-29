# 공개 초기 HTML 검사

[검사](../seo-test.cjs)는 TEST_URL에 공개 주소를 지정해 node seo-test.cjs로 실행한다. [사이트맵](https://ai-arena-genrank.vercel.app/sitemap.xml)의 176개 문서에서 JS 없이 HTTP GET, 서로 다른 title 176개, description 176개, og:image 176개와 JPEG 응답, canonical 일치를 검사했다. [robots.txt](https://ai-arena-genrank.vercel.app/robots.txt)는 전체 접근을 허용한다. 개인 작업실과 검증 문서는 이 집계 밖이다. 검색 결과 등재 여부는 측정하지 않았다.

| URL = canonical | HTTP | title | description | og:image | 초기 본문 |
|---|---|---|---|---|---|
| https://ai-arena-genrank.vercel.app/ | 200 | 질문 하나로 여러 편의 쇼츠 만들기 &#124; AI Arena | GenRank 추천 데이터에서 종합 순위 역전과 숨은 공통 추천을 발견하세요. 한 번의 설정으로 여러 MP4와 제목·캡션을 제작해 ZIP으로 저장합니다. | https://ai-arena-genrank.vercel.app/og/home.jpg | 질문은 하나,쇼츠는 여러 편. · 추천과 질문 16개 |
| https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko | 200 | 아이와 가족이 함께 즐기기 좋은 보드게임은? 쇼츠 만들기 &#124; AI Arena | 아이와 가족이 함께 즐기기 좋은 보드게임은? AI 6곳의 추천과 자체 집계를 확인하고 20초 MP4를 만드세요. 스팟 잇! · 할리갈리 · 영리한 여우 | https://ai-arena-genrank.vercel.app/og/board-games-families-kids-ko.jpg | 아이와 가족이 함께 즐기기 좋은 보드게임은? · 모델 6곳 답변 18개 |
| https://ai-arena-genrank.vercel.app/categories/products | 200 | 제품 쇼츠 소재 &#124; AI Arena | 제품 분야의 GenRank 질문 5개에서 영상 주제를 찾고 20초 MP4를 제작하세요. | https://ai-arena-genrank.vercel.app/og/products.jpg | 제품 · 질문 5개 |
| https://ai-arena-genrank.vercel.app/brands/8886ec21-c2c2-495c-b0bb-cb2b37e35640 | 200 | Kindle Paperwhite 추천 영상 소재 &#124; AI Arena | Kindle Paperwhite 관련 질문과 모델별 추천 순위를 확인하세요. 가장 좋은 전자책 리더기는? | https://ai-arena-genrank.vercel.app/og/8886ec21-c2c2-495c-b0bb-cb2b37e35640.jpg | Kindle Paperwhite · 추천된 질문과 원문 |
| https://ai-arena-genrank.vercel.app/reports/sectors | 200 | 어느 분야에서 가장 덜 겹칠까? · 분야별 합의와 다양성 &#124; AI Arena | 콘텐츠의 모델 간 TOP 3 중복률은 26.7%로 표본 최저입니다. 문항별 15쌍의 교집합 합계 ÷ 45를 분야별 평균. 다양성은 문항별 고유 ID 수의 평균. 4문항 이상 분야만 비교. | https://ai-arena-genrank.vercel.app/og/report-sectors.jpg | 어느 분야에서 가장 덜 겹칠까? · 16문항 계산표 |
| https://ai-arena-genrank.vercel.app/verification | 200 | 쇼츠 제작 과정과 검증 자료 &#124; AI Arena | 가족 보드게임 질문으로 만든 쇼츠 5편과 계산 근거, 제작 화면, 오류 대응을 확인하세요. | https://ai-arena-genrank.vercel.app/og/verification.jpg | 5편 비교, API 경로, 계산표, 24개 조건 |
| https://ai-arena-genrank.vercel.app/verification/errors | 200 | 오류 안내와 복구 검증 &#124; AI Arena | 빈 결과부터 일괄 제작 실패까지 11개 상황의 실제 안내와 복구 방법을 확인하세요. | https://ai-arena-genrank.vercel.app/og/verification-errors.jpg | 재현한 안내 HTML과 복구 표 |

검증 주소 2개는 [verification.cjs의 emit](../verification.cjs)에서 별도로 생성한다. [evidence-test](../evidence-test.cjs)는 위 주소의 메타데이터와 공개 미디어를 대조한다. 이미지·스크립트 없이도 본문을 확인할 수 있다.

[emit 문서·메타 생성](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/seo.cjs#L24) · [og 이미지](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/seo.cjs#L4) · [공개 원본 검사](../release-check.cjs). 기획서의 kind 옵션은 질문 canonical을 공유한다.
