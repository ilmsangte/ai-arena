# 보드게임 질문 하나에서 나온 다섯 편

[기획서](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko)에서 전체 선택 → 편집 → 생성 → 완성본 ZIP 저장. 2026-12-27 회차를 사용한 실제 Production 일괄 제작 ZIP에서 추출한 독립 파일이다. 크기는 십진 MB다.

| 유형과 기획서 | 질문을 보는 관점 | 장면 진행 | 결과 |
|---|---|---|---|
| [AI 랭킹 대결](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=battle) | AI 6곳의 TOP 3와 종합 순위를 공개합니다. | 6곳의 1~3위 → 자체 합산 TOP 3 | [MP4](https://ai-arena-genrank.vercel.app/media/proof/battle.mp4) · 2.69 MB |
| [종합 순위 역전](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=reverse) | 할리갈리 2표, 스팟 잇! 1표. 합산하면 스팟 잇!의 1점 차 승리입니다. | 최다 득표 → 차선 표 → 배점 → 역전 | [MP4](https://ai-arena-genrank.vercel.app/media/proof/reverse.mp4) · 2.07 MB |
| [숨은 공통 추천](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=hidden) | 1위는 1표지만 6곳 중 4곳이 TOP 3에 포함했습니다. | 첫 선택 → 모델별 포함 여부 → 등장 빈도 | [MP4](https://ai-arena-genrank.vercel.app/media/proof/hidden.mp4) · 2.28 MB |
| [소수 의견](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=solo) | AI 3곳의 1위는 다른 모델의 TOP 3에 한 번도 없었습니다. | 첫 선택 → 다른 15자리 대조 → 단독 선택 | [MP4](https://ai-arena-genrank.vercel.app/media/proof/solo.mp4) · 3.01 MB |
| [AI 의견 충돌](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko?kind=conflict) | 추천 18자리에서 서로 다른 대상 13개가 나왔습니다. | 각 1위 → 중복 수 → 순서 일치 비교 | [MP4](https://ai-arena-genrank.vercel.app/media/proof/conflict.mp4) · 2.65 MB |

[선택](live/select.jpg) → [공통 편집](live/editor.jpg) → [진행](live/progress.jpg) → [완료](live/complete.jpg). 영상별 제목과 캡션은 수정·복사할 수 있고 ZIP에 텍스트로 저장된다. 제작 기록은 영상 원본을 보관하지 않는다.

[GenRank 원문](https://www.genrank.com/ko-kr/q/board-games-families-kids-ko) → [회차 선택](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/fetch.cjs#L17) → [analyze](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/stories.cjs#L26) → [choices](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L61) → [render](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/app.js#L227) → [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121) → [ZIP 코드](../pack.js). [실제 제작 검사](../release-check.cjs)에서 결과 영상과 원문 각 5개, 기록 5건 및 ZIP 다운로드를 확인했다.

## 제작 과정을 영상으로 따라가기

[50초 시연 영상](https://ai-arena-genrank.vercel.app/media/promo-v2.mp4)에서 4초에 추천 탐색, 12초에 다섯 유형 선택, 20초에 디자인과 음악 설정, 30초에 일괄 생성과 게시 자료 저장이 시작된다. 38초부터는 별도의 직접 입력 예시다. 2026-12-27 촬영본의 편집 구간은 같은 질문의 공개 편집 주소에서 따로 녹화했고 긴 렌더링은 압축했다. 위 다섯 파일은 광고용 편집본과 별도로 받은 실제 출력이다.
