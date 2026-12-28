# 오늘 올릴 정보형 쇼츠가 필요한 1인 크리에이터

## 첫 방문

[홈](https://ai-arena-genrank.vercel.app/)에서 설정 없이 샘플 재생과 MP4 저장 → [추천](live/discover.jpg)에서 기본값으로 한 편 생성 또는 [기획서](https://ai-arena-genrank.vercel.app/questions/board-games-families-kids-ko)에서 다섯 편 선택 → [편집](live/editor.jpg) → [생성](live/progress.jpg) → [게시 제목·캡션과 MP4](live/complete.jpg)를 ZIP으로 받는다. [showcase](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L90) · [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121). [검사](../release-check.cjs)에서 ZIP 및 5편 기록을 확인했다.

## 다음 방문

[검사](../workspace-test.cjs)에서 제품 관심 등록 → 전자책 추천 저장 → 기본 설정 제작 → 재방문 시 미제작 우선·제작분 숨김 → [작업실](https://ai-arena-genrank.vercel.app/workspace) 저장·최근 기록 확인. [실제 5편 기록](live/workspace.jpg). 이전 회차 캐시를 테스트 응답에 대입해 결과 변경 표시를 확인했다. 실제 새 회차가 도착했다는 의미는 아니다. [390px 테스트](../viewport-test.cjs)는 채널 이름을 바꾸고 새로고침해 유지 여부를 확인한다. [order](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/workspace.js#L28) · [init](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/workspace.js#L66) · [persist](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/app.js#L180). 브라우저 저장소 삭제나 기기 변경 시 이전 기록을 자동 복원하지 않는다.
