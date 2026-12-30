# 오늘 올릴 정보형 쇼츠가 필요한 1인 크리에이터

## 첫 방문

[홈](https://ai-arena-genrank.vercel.app/)에서 설정 없이 샘플 재생과 MP4 저장 → [추천](live/discover.jpg)에서 기본값으로 한 편 생성 또는 [기획서](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko)에서 다섯 편 선택 → [편집](live/editor.jpg) → [생성](live/progress.jpg) → [게시 제목·캡션과 MP4](live/complete.jpg)를 ZIP으로 받는다. [showcase](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L90) · [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121). [검사](../release-check.cjs)에서 ZIP 및 5편 기록을 확인했다.

## 다음 방문

[검사](../workspace-test.cjs)에서 제품 관심 등록 → 전자책 추천 저장 → 기본 설정 제작 → 재방문 시 미제작 우선·제작분 숨김 → [작업실](https://ai-arena-genrank.vercel.app/workspace) 저장·최근 기록 확인. [실제 5편 기록](live/workspace.jpg). 이전 회차 캐시를 테스트 응답에 대입해 결과 변경 표시를 확인했다. 실제 새 회차가 도착했다는 의미는 아니다. [390px 테스트](../viewport-test.cjs)는 채널 이름을 바꾸고 새로고침해 유지 여부를 확인한다. [order](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/workspace.js#L28) · [init](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/workspace.js#L66) · [persist](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/app.js#L180). 브라우저 저장소 삭제나 기기 변경 시 이전 기록을 자동 복원하지 않는다.

## 다음 방문에 남는 것

[채널과 디자인](../app.js)은 편집기에서 재사용한다. [작업실](../workspace.js)의 저장 표시와 제작 기록은 별개다. 저장만 한 영상은 아직 만들지 않은 소재이며, 같은 질문에서 한 유형을 완성해도 다른 유형은 남는다. [홈](https://ai-arena-genrank.vercel.app/)의 제작한 소재 숨기기를 켜면 중복 작업을 줄일 수 있다. 운영자가 새 회차를 배포한 뒤에는 이전 기록과 비교해 변경된 소재를 확인할 수 있다. 생성 파일은 탭을 닫기 전에 [MP4 또는 ZIP](batch-results.jpg)으로 저장한다. 제작 기록은 게시 완료나 영상 백업을 의미하지 않는다.

## Signal Orange 홈

[첫 화면](live/start390.jpg)의 검색은 질문·분야·추천 대상 이름을 찾는다. 예를 들어 노스페이스를 입력하면 스포츠·아웃도어 질문이 남는다. 추천 탭에서는 기존 유형별 점수와 작업실 우선순위를 따라 질문과 유형이 겹치지 않는 후보를 최대 세 개 보여 준다. 검색 관심도나 조회수 순위가 아니다. 카드를 누르면 근거를 읽고, 바로 영상 만들기를 누르면 해당 영상 편집기로 이동한다. [소재 탐색](https://ai-arena-genrank.vercel.app/explore)에는 기존 분야 목록과 종합 분석을 유지했다. [폭별 검사](../signal-test.cjs)
