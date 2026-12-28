# 최다 1위 표와 종합 우승은 왜 달랐나

[GenRank 질문](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko) · [수집 데이터](../snapshot.json) · [AI Arena 분석](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=reverse). 2026-12-27 측정 주, 6개 모델 × 3자리. 동일 대상 ID를 합쳤다. 아래는 AI Arena 자체 집계이며 공식 질문 인기도 점수가 아니다.

| 모델 | 1위 | 2위 | 3위 |
|---|---|---|---|
| Claude Haiku 5.5 | 할리갈리 | 스팟 잇! | 젠가 |
| Gemini 3.5 Flash-Lite | 할리갈리 | 스팟 잇! | 스피디컵스 |
| GPT-6 Luna | 영리한 여우 | 스팟 잇! | 할리갈리 딜럭스 |
| Google AI Overviews | 스팟 잇! | 할리갈리 | 루미큐브 |
| Naver AI Tab | 루핑루이 | 우노 | 도블 포켓몬 |
| Naver AI Briefing | 꼬치의 달인 | 다빈치 코드 | 흔한남매 방탈출 |

| 대상 | 1위 표 | 2위 표 | 3위 표 | 등장 | 3·2·1점 합계 |
|---|---|---|---|---|---|
| 스팟 잇! | 1 | 3 | 0 | 4 | 9 |
| 할리갈리 | 2 | 1 | 0 | 3 | 8 |
| 영리한 여우 | 1 | 0 | 0 | 1 | 3 |
| 루핑루이 | 1 | 0 | 0 | 1 | 3 |
| 꼬치의 달인 | 1 | 0 | 0 | 1 | 3 |
| 우노 | 0 | 1 | 0 | 1 | 2 |
| 다빈치 코드 | 0 | 1 | 0 | 1 | 2 |
| 젠가 | 0 | 0 | 1 | 1 | 1 |
| 스피디컵스 | 0 | 0 | 1 | 1 | 1 |
| 할리갈리 딜럭스 | 0 | 0 | 1 | 1 | 1 |
| 루미큐브 | 0 | 0 | 1 | 1 | 1 |
| 도블 포켓몬 | 0 | 0 | 1 | 1 | 1 |
| 흔한남매 방탈출 | 0 | 0 | 1 | 1 | 1 |

- [종합 대결](https://ai-arena-genrank.vercel.app/media/proof/battle.mp4)은 1위×3 + 2위×2 + 3위×1로 계산한다. 같은 점수는 공동 순위다. [tally](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/rank.js#L1)
- [역전](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4)은 단독 최다 득표와 단독 합계 선두가 다를 때다. 할리갈리 2×3+2=8점, 스팟 잇! 3+3×2=9점. [선두 비교](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L42)
- [숨은 추천](https://ai-arena-genrank.vercel.app/media/proof/hidden.mp4)은 TOP 3에 4회 이상, 1위는 1회 이하인 대상 중 차선 등장 최다다. 스팟 잇!은 4/6과 1/6의 차이가 3표다. [빈도](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L53)
- [소수 의견](https://ai-arena-genrank.vercel.app/media/proof/solo.mp4)은 각 1위를 타 모델의 15자리와 비교한다. 영리한 여우, 루핑루이, 꼬치의 달인 총 3개가 중복 0회다. [단독 선택](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L60)
- [의견 충돌](https://ai-arena-genrank.vercel.app/media/proof/conflict.mp4)은 1위 종류가 4개 이상일 때다. 18자리의 고유 ID 13개, 1위 종류 5개. 모델 15쌍의 교집합은 입력 순서대로 2, 1, 2, 0, 0, 1, 2, 0, 0, 1, 0, 0, 0, 0, 0. 유형 강도는 50×(1위 종류/6)+50×(1−9/45) = 약 81.67점이다. [충돌](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L68)

이 사례는 1문항으로 한정한다. [전체 16문항의 분야별 비교와 각 원문](https://ai-arena-genrank.vercel.app/reports/sectors)은 제품 5, 소프트웨어 6, 콘텐츠 5문항에서 각 문항의 교집합 합계/45를 분야별 평균한다. [분야 계산](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L109) 노출이나 조회수를 예측하지 않는다.
