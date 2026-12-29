# 화면 크기별 검증

Windows Chrome, 높이 900px. 900px 미만은 터치 에뮬레이션이며 실기기 결과가 아니다. [viewport-test](../viewport-test.cjs)는 홈 → 전체 선택 → 편집을 열고 버튼 클릭 가능 여부, h1·주요 버튼·편집 요약의 수평 잘림, 캔버스 노출과 그리드를 검사한다.

| 폭 | 홈 제목 | 홈·선택·생성 버튼 높이 | 미리보기와 설정 | 화면 |
|---|---|---|---|---|
| 360 | 26px | 47/44/50px | 세로 1열 | [홈](live/start360.jpg) · [선택](live/choices360.jpg) · [편집](live/studio360.jpg) |
| 390 | 27.3px | 47/44/50px | 세로 1열 | [홈](live/start390.jpg) · [선택](live/choices390.jpg) · [편집](live/studio390.jpg) |
| 430 | 30.1px | 47/44/50px | 세로 1열 | [홈](live/start430.jpg) · [선택](live/choices430.jpg) · [편집](live/studio430.jpg) |
| 768 | 38px | 52/44/58~82px | 좌우 2열 | [홈](live/start768.jpg) · [선택](live/choices768.jpg) · [편집](live/studio768.jpg) |
| 1440 | 56px | 58/44/58px | 좌우 2열 | [홈](live/start1440.jpg) · [선택](live/choices1440.jpg) · [편집](live/studio1440.jpg) |

15개 화면에서 주요 텍스트 잘림은 관측되지 않았다. 최초 768px 홈에서 회전 장식 때문에 2px 넘침을 발견해 태블릿 장식 범위만 좁혔다. 재검사에서 15개 화면 모두 본문 너비가 뷰포트 안에 들어왔다. 모든 문자열이나 OS 글꼴 확대 조합을 검사한 것은 아니다.

[디자인 토큰](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/style.css#L25) · [720px 전환](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/style.css#L3) · [현재 CSS](../style.css). 브랜드 #6846b6, 라벤더 #e7ddf7, 배경 #f6f3eb, 카드 #fff, 본문 #24202e. system-ui → Malgun Gothic → sans-serif. 모바일 보조문 12px, 본문 예시 14px, 소제목 17px. 패널 여백 24px/모바일 19px. 경계 1px #e3ded6, 카드 18px·컨트롤 12px 곡률. 외부 그림자 0 6px 16px #39284e09 및 0 2px 3px #39284e06, 내부 inset 0 2px 4px #3024440c. 보라색 제작 버튼과 흰색 저장 버튼을 구분한다. 기본 편집은 펼치고 세부 설정은 접는다. 720px 이하에서 하단 탐색과 세로 편집으로 전환한다.

## 제작 중에 무엇을 먼저 보는가

[선택 카드](../ui.js)의 choices는 썸네일 옆에 유형·예상 시간, 제목, 실제 관찰값과 추천 이유를 놓는다. 출처 아래에 ‘기획서 · 근거’와 선택 체크박스가 따로 있어 내용을 확인하는 동작과 제작 목록에 넣는 동작을 구분한다. [390px](live/studio390.jpg)에서는 미리보기 다음에 설정이 이어지고 [1440px](live/studio1440.jpg)에서는 미리보기와 설정을 동시에 본다. [편집 양식](../template.html)은 프리셋·채널·레이아웃·속도·음악을 먼저 노출하고 개별 색상과 인트로·아웃트로 등은 세부 설정에 둔다. 표의 수치는 주요 행동 버튼을 측정한 값이며 모든 터치 요소의 최소 높이가 아니다.
