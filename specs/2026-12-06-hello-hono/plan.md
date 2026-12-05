# 1단계 계획 — Hello Hono

## 그룹 1 — 패키지 설정

1. `npm init -y`로 `package.json` 생성, `"type": "module"`, `"private": true` 설정
2. `npm install -E hono`로 `hono`를 정확한 버전으로 고정해 설치 (`^` 접두사 없음), `@hono/node-server`도 설치
3. 개발 의존성 설치: `tsx`, `typescript`, `@types/node`
4. `tsconfig.json` 생성
   - `"strict": true`
   - Node에 맞는 `target`/`module` (`ES2022` / `NodeNext`)
   - `"jsx": "react-jsx"`, `"jsxImportSource": "hono/jsx"`
   - `"include": ["src"]`

## 그룹 2 — 애플리케이션 진입점

5. `src/index.tsx` 생성 — 최소한의 Hono 앱
6. `"AgentClinic is open for business"`를 텍스트로 반환하는 단일 `GET /` 라우트 추가 (그룹 4에서 HTML로 교체)
7. `@hono/node-server`의 `serve()`로 앱을 포트 3000에 바인딩

## 그룹 3 — 개발 스크립트

8. `package.json` 스크립트에 `"dev": "tsx watch src/index.tsx"` 추가
9. `package.json` 스크립트에 `"typecheck": "tsc --noEmit"` 추가

## 그룹 4 — 홈 페이지

10. 홈 페이지용 Hono JSX 컴포넌트 생성 (`src/pages/Home.tsx`)
11. 페이지에 `<h1>AgentClinic</h1>`과 태그라인 "AgentClinic is open for business"를 렌더링
12. `GET /` 라우트가 일반 문자열 대신 `c.html(<Home />)`로 렌더링된 JSX를 반환하도록 수정

## 그룹 5 — 검증

`validation.md`의 완료 기준을 확인합니다.

13. `npm run typecheck` 실행 — 에러 없이 종료 코드 0이어야 함 (기준 1)
14. `npm run dev` 실행 후 `curl -i localhost:3000`으로 `200 OK`, `<h1>AgentClinic</h1>`, 태그라인이 담긴 HTML이 오는지 확인 (기준 2, 3)
15. `package.json`의 `hono` 버전에 `^`나 `~`가 없는지, `tsconfig.json`에 `"strict": true`가 있는지 확인 (기준 4, 5)
