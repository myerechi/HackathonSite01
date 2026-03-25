## Plan: VibeCoder 품질 개선 48시간

실사용 품질을 빠르게 올리기 위해 데이터 무결성/치명 버그를 최우선으로 고치고, 이어서 접근성·가독성 개선을 적용한 뒤 중복 코드 정리를 수행한다. 모바일 반응형은 이번 라운드에서 제외하고 데스크톱 경험 완성도와 수동 검증 신뢰도를 높이는 방식으로 진행한다.

**Steps**
1. Phase 1 - 치명 데이터 흐름 안정화 (*blocks all later UX validation*)
2. [핵심 계약 정리] `getLeaderboards` 반환 타입을 단일 계약으로 통일하고, `updateLeaderboard` 입력 계약을 실제 제출 데이터 흐름과 일치시킨다. `SubmitSection`에서 전달하는 payload와 리더보드 entry 스키마를 맞춘다.
3. [제출 반영 정확도] 제출 시 rank/score/artifacts가 리더보드 렌더 요구사항과 맞게 저장되도록 규칙을 정의한다. 중복 팀 제출 처리 정책(덮어쓰기 또는 누적)을 명시하고 그 정책대로 저장 로직을 정리한다.
4. [초기 로드 실패 내구성] 초기 JSON 로드 실패 시 빈 화면 대신 사용자에게 복구 가능한 오류 상태를 노출하도록 로딩/에러 흐름을 정리한다.
5. [기본 데이터 방어] localStorage 읽기/파싱 실패에 대한 최소 방어 로직을 추가해, 손상 데이터가 있어도 페이지가 깨지지 않고 fallback 상태를 보여주게 한다.
6. Phase 2 - UX/접근성 빠른 개선 (*depends on Phase 1*, 일부는 *parallel with step 10*)
7. [키보드 사용성] 주요 인터랙션 요소(상단 네비, 상세 섹션 탭, 폼 버튼/입력)에 `focus-visible` 기준을 추가해 키보드 탐색 가능성을 보장한다.
8. [폼 피드백 명확화] 제출 폼의 오류/성공 상태를 시각적으로 구분하고, 제출 중 상태와 비활성 상태를 명확히 표현한다. 성공 피드백 노출 시간과 문구를 데모 기준으로 최적화한다.
9. [모션/가독성 안전장치] 자동 애니메이션에 `prefers-reduced-motion` 대응을 넣고, 보조 텍스트 대비를 조정해 정보 가독성을 높인다.
10. [ARIA/시맨틱 최소 세트] 로딩/네비/폼 영역의 기본 ARIA 속성과 라벨 연결을 정리해 스크린리더 기본 동작을 보장한다.
11. Phase 3 - 구조 정리 및 기술부채 축소 (*depends on Phase 1 stability; can run parallel with late Phase 2 polish*)
12. [중복 코드 제거] 실제 import 경로 기준으로 미사용 `src/features/*` 중복 폴더를 제거하고 유지 경로를 `src/app/features/*`로 단일화한다.
13. [데이터 접근 패턴 단순화] 페이지별 인위적 지연(`setTimeout`) 사용을 실제 필요 여부 기준으로 정리하고, 공통 로딩/에러 패턴으로 수렴할 준비를 한다.
14. [경로 안정성 개선] 깊은 상대경로 import를 우선순위 높은 영역부터 정리할 기준을 수립한다(이번 라운드는 핵심 파일 위주).
15. Phase 4 - 수동 검증 및 데모 시나리오 고정 (*depends on phases 1-3*)
16. [핵심 시나리오 점검] 메인 → 목록 → 상세 → 제출 → 리더보드 → 랭킹 흐름을 실제 데이터 반영 관점에서 수동 점검한다.
17. [오류 시나리오 점검] JSON 로드 실패, localStorage 손상, 빈 데이터 상태에서 각 페이지가 깨지지 않는지 확인한다.
18. [회귀 체크] 중복 제거/타입 정리 이후 상세 8개 섹션 렌더와 링크 이동, 정렬/필터 동작 회귀를 점검한다.

**Relevant files**
- `src/data/loaders/loadInitialData.ts` - `loadInitialData`, `getLeaderboards`, `updateLeaderboard` 계약 정리 및 저장 방어 로직
- `src/app/features/detail/sections/SubmitSection.tsx` - 제출 payload 구성, 제출 상태 UX, 오류/성공 메시지
- `src/app/features/detail/sections/LeaderboardSection.tsx` - 리더보드 조회/렌더 전제 조건 정렬
- `src/app/pages/HackathonDetailPage.tsx` - 상세 페이지 로딩/에러/섹션 네비 흐름
- `src/main.tsx` - 초기 데이터 로딩 실패 처리의 앱 진입점
- `src/app/layout/TopNav.tsx` - 네비 접근성 및 현재 상태 표현
- `src/app/layout/TopNav.module.css` - 포커스 상태/모션 정책 반영
- `src/app/pages/HomePage.tsx` - 인위적 로딩 지연 제거 후보 및 정보 계층 개선 포인트
- `src/app/pages/HackathonsPage.tsx` - 로딩 패턴 및 필터 상호작용 접근성 개선
- `src/app/pages/CampPage.tsx` - 폼 검증/성공 피드백 패턴 기준점
- `src/app/pages/RankingsPage.tsx` - 랭킹 렌더 경로 회귀 확인
- `src/shared/ui/LoadingState.tsx` - 로딩 상태의 접근성 속성 기준
- `src/shared/ui/ErrorState.tsx` - 초기 로드 실패 시 표시 정책 재사용
- `src/features/` - 미사용 중복 구현 제거 대상

**Verification**
1. 제출 기능 수동 점검: 상세 페이지 제출 후 리더보드에 즉시 반영되고 새로고침 후에도 유지되는지 확인
2. 타입/런타임 점검: 리더보드 조회 시 배열/객체 타입 충돌 없이 렌더되는지 확인
3. 초기 로드 실패 점검: JSON 요청 실패 상황에서 사용자에게 오류 상태가 노출되는지 확인
4. localStorage 손상 점검: 저장값을 의도적으로 손상시킨 뒤 앱이 크래시 없이 fallback UI를 표시하는지 확인
5. 접근성 점검(수동): 키보드 Tab 이동으로 상단 네비/섹션 버튼/폼 컨트롤의 focus-visible이 모두 보이는지 확인
6. 시각 품질 점검: 보조 텍스트 대비와 모션 축소 설정에서 UI 가독성이 개선됐는지 확인
7. 데모 시나리오 점검: 메인→목록→상세→제출→리더보드→랭킹 흐름을 연속 실행해 회귀 없는지 확인

**Decisions**
- 우선순위: 실사용 품질 향상
- 타임박스: 1-2일
- 모바일 반응형: 이번 라운드 제외 (데스크톱 완성도 집중)
- 검증 방식: 수동 테스트 체크리스트 중심
- 포함 범위: 데이터 무결성, 제출/리더보드 신뢰성, 접근성/가독성 퀵윈, 중복 코드 정리
- 제외 범위: 전면 디자인 리브랜딩, 대규모 상태관리 도입, 자동 테스트 본격 구축

**Further Considerations**
1. 중복 팀 제출 정책을 확정하면 구현/검증 속도가 빨라진다. 권장: 동일 팀 재제출 시 최신 제출로 갱신
2. 리더보드 score 산정 주체를 명확히 하면 데이터 스키마가 단순해진다. 권장: 현재는 임시 score 정책 고정 후 후속 서버 연동
3. 인위적 로딩 지연 제거 후 UX 체감이 너무 급하면 스켈레톤을 짧게 유지하는 절충안 검토