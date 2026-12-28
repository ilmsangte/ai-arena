# 오류와 복구 11종

[공개 재현 화면](https://ai-arena-genrank.vercel.app/verification/errors). Chrome에서 공개 서비스 응답을 테스트 탭 안에서만 대체했다. 실제 공급사 장애가 아니다. 503과 네트워크 단절은 같은 안내를 사용한다. 마지막 두 행의 제목과 상태는 별도 요소다.

| 재현 조건 | 실제 표시 | 복구 및 관찰 | 컴포넌트·함수 | 테스트 시나리오 / 캡처 |
|---|---|---|---|---|
| 검색 일치 0건 | 검색 결과가 없습니다. 다른 키워드로 검색해 보세요. 전체 질문 보기 | 전체 질문 보기 | panel [draw](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L138) | [search](../errors-test.cjs) · [통과](state-search.jpg) |
| 제품 질문 제거 | 이 분야에는 수집된 질문이 없습니다. 전체 소재 보기 | 전체 소재 보기 | panel [draw](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L135) | [category](../errors-test.cjs) · [통과](state-category-empty.jpg) |
| 제품 ready 모두 false | 이 분야에는 제작 가능한 소재가 없습니다. 다른 분야 탐색 | 다른 분야 탐색 | panel [draw](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L138) | [empty](../errors-test.cjs) · [통과](state-error.jpg) |
| 2초 지연, 1.2초부터 안내 | 응답이 지연되고 있습니다. 잠시 기다려 주세요. | 응답 후 자동 해제 | busy [timer](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L246) | [slow](../errors-test.cjs) · [통과](state-slow.jpg) |
| 캐시 보유 후 연결 중단 | 네트워크 연결 또는 서버 응답 오류 · 갱신 실패 · 마지막 정상 측정일 2026-12-27 자료를 표시합니다. 연결을 확인한 후 다시 시도 | 연결 복구 후 다시 시도 | wrap alert [load](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L209) | [offline](../errors-test.cjs) · [통과](state-offline.jpg) |
| HTTP 429 최초 요청 | 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요. 정적 페이지의 자료가 표시됩니다. 다시 시도 | 정적 본문 유지 후 다시 시도 | alert wrap [load.catch](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L248) | [429](../errors-test.cjs) · [통과](state-429.jpg) |
| HTTP 503 캐시 보유 | 네트워크 연결 또는 서버 응답 오류 · 갱신 실패 · 마지막 정상 측정일 2026-12-27 자료를 표시합니다. 연결을 확인한 후 다시 시도 | 이전 자료 표시 후 다시 시도 | wrap alert [load](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L209) | [503](../errors-test.cjs) · [통과](state-503.jpg) |
| refreshError=error | GenRank API 요청 실패 · 갱신 실패 · 마지막 정상 측정일 2026-12-27 자료를 표시합니다. 다음 배포 후 다시 시도 | 다음 배포 후 다시 시도 | wrap alert [load](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/ui.js#L208) | [refresh](../errors-test.cjs) · [통과](state-error.jpg) |
| MP4 URL 생성 예외 | 생성 실패 · MP4 URL 오류 · PC Chrome 또는 Edge에서 다시 시도해 주세요. | 다시 시도, 완료 기록 제외 | #status [생성 catch](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/app.js#L264) | [render](../errors-test.cjs) · [통과](state-render.jpg) |
| 4편 중 2번째 URL 실패 | 일부 제작 실패 · 제작 실패 | 3편 완료, 실패한 영상만 재시도 | .pack [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121) | [failure](../batch-test.cjs) · [통과](batch-failure.jpg) |
| 실패분 재시도 후 별도 작업 취소 | 제작을 취소했습니다 · 제작 취소 | 재시도 4/4 완료, 취소 시 1편 보존·3편 취소 | .pack [run](https://github.com/ilmsangte/ai-arena/blob/6286bb716ad4ba539e4806780f06a760b4544fad/batch.js#L121) | [cancel](../batch-test.cjs) · [통과](batch-cancel.jpg) |

TEST_URL을 공개 주소로 설정한 뒤 node errors-test.cjs 및 node batch-test.cjs --failure 실행. 단일 실행 파일 내 시나리오를 캡처 ID로 식별한다. CAPTURE_STATES=1은 검증용 [렌더링 결과](states.json)를 갱신한다. 429는 원격 API 요청을 재전송하지 않고 공개 카탈로그를 다시 읽는다.
