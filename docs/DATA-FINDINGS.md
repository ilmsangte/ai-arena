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

## 한 표본에서 왜 다섯 편을 구분하는가

[랭킹 대결](https://ai-arena-genrank.vercel.app/media/proof/battle.mp4)은 “누가 이겼나”로 끝난다. [역전](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4)은 할리갈리가 앞서는 장면부터 보여 주고 두 게임의 2위 표 차이로 결말을 바꾼다. [숨은 추천](https://ai-arena-genrank.vercel.app/media/proof/hidden.mp4)은 스팟 잇!이 여섯 모델 중 몇 곳의 후보에 들었는지로 질문을 바꾼다. [소수 의견](https://ai-arena-genrank.vercel.app/media/proof/solo.mp4)은 남들이 아예 고르지 않은 세 게임의 이름이 주인공이다. [의견 충돌](https://ai-arena-genrank.vercel.app/media/proof/conflict.mp4)은 모델 쌍당 공통 후보가 평균 9÷15=0.6개라는 차이를 보여 준다. 모두 위 한 회차의 같은 질문에서 나온 관점이다. 점수 역전은 배점에 따른 결과이며 시점 간 순위 변화가 아니다.

[분야별 분석](https://ai-arena-genrank.vercel.app/reports/sectors)에서는 같은 방식으로 소프트웨어 6문항 53.0%, 제품 5문항 29.3%, 콘텐츠 5문항 26.7%의 평균 중복률을 얻었다. 2026-12-27 회차에서 문항당 15쌍 × 최대 3개를 기준으로 각각 143/270, 66/225, 60/225다. [직접 제작한 분야별 분석 영상](https://ai-arena-genrank.vercel.app/media/sectors.mp4)은 10초부터 이 세 비율을 보여 준다. 어느 분야에서 모델들이 더 자주 같은 후보를 고르는지가 관전 포인트다. 표본 수와 공통 ID 수의 계산은 [stories.cjs](../stories.cjs)에서 확인할 수 있다. 16개 질문 원문은 분석 화면에 연결했다. 이 비교는 다섯 편의 보드게임 영상과 별도이며 분야 전체의 특성으로 일반화할 수 없다.
