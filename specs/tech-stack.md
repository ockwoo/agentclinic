# 기술 스택

AgentClinic은 서버 사이드 TypeScript 애플리케이션입니다. 모든 렌더링은 서버에서 이루어지며, 브라우저는 잘 동작하고 보기에도 좋은 순수 HTML을 받습니다.

## 핵심

| 계층 | 선택 | 근거 |
|---|---|---|
| 언어 | TypeScript | 처음부터 끝까지 타입 안전성 확보, 메리(Mary)의 요구사항 충족 |
| 런타임 | Node.js | 안정적이고 지원이 잘 되며 생태계가 방대함 |
| 서버 프레임워크 | **Hono** | 가볍고 TypeScript 우선이며 빠르고 개발자 경험(DX)이 뛰어남. 라우트와 미들웨어가 자연스러움 |
| 템플릿 | Hono JSX (서버 사이드) | React 오버헤드 없는 JSX. 컴포넌트는 그냥 함수일 뿐임 |
| CSS | 순수 CSS + CSS 커스텀 속성 | 빌드 단계 불필요. 스티브(Steve)가 원하는 현대적이고 보기 좋은 결과물 제공 |

## 추천: Hono

Express/Fastify 대신 [Hono](https://hono.dev)를 선택한 이유:

- 별도 설정 없이 TypeScript를 일급으로 지원
- 서버 사이드 HTML을 위한 JSX 렌더러 내장
- 미들웨어 모델이 단순하고 조합하기 쉬움
- 코드 변경 없이 Node, Deno, Bun, 엣지 런타임에서 실행 가능

## 데이터

- **SQLite** (`better-sqlite3` 사용) — 로컬 개발과 초기 프로덕션용. 단순하고 임베디드 방식이며 별도 인프라가 필요 없음
- 마이그레이션은 순수 SQL 파일로 관리. 초기에는 ORM 없음

## 테스트

- **Vitest** — 빠르고, TypeScript를 네이티브로 지원하며, 나머지 스택과 호환됨
- 각 단계 `validation.md`의 완료 기준은 가능한 한 Vitest 테스트로 검증함. 브라우저 화면 확인처럼 자동화하기 어려운 기준만 수동 확인으로 남김
- 라우트 테스트는 서버를 띄우지 않고 Hono의 `app.request()`로 요청을 보내 응답을 검사함. 이를 위해 앱 정의(`src/app.tsx`)와 서버 시작(`src/index.tsx`)을 분리함
- 테스트 파일은 타입 검사 대상에 포함되도록 `src/` 안에 `*.test.ts`로 둠. JSX를 쓰는 테스트는 `*.test.tsx`로 둠. 대상이 `src/` 안의 파일이면 그 옆에 두고, `package.json`·`tsconfig.json` 같은 프로젝트 설정은 `src/config.test.ts`에서 검사함
- `npm test`(`vitest run`)는 한 번 실행하고 종료함. 머지 전에 `npm run typecheck`와 함께 통과해야 함

## 도구

- `tsx` — 개발용 (TypeScript를 바로 실행, 빌드 단계 불필요)
- `tsc` — 프로덕션 빌드용
- `prettier` — 코드 포맷팅용

## 사용하지 않는 것

- React, Vue, Svelte 사용 안 함 — 서버 사이드 렌더링으로 스택을 단순하게 유지
- ORM 사용 안 함 — 이 규모에서는 SQL로 충분함
- Docker 사용 안 함 — 아직은. 이후 단계에서 고려할 사항
