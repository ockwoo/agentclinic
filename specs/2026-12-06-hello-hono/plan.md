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

## 그룹 5 — 메인 레이아웃

13. `src/components/` 아래에 레이아웃 하위 컴포넌트 3개 생성
    - `Header.tsx` — `<header>` 안에 홈(`/`)으로 가는 사이트 이름 링크
    - `Main.tsx` — 페이지 본문(`children`)을 `<main>`으로 감쌈
    - `Footer.tsx` — `<footer>` 안에 저작권 문구
14. `src/components/Layout.tsx` 생성 — `<html>`/`<head>`/`<body>` 문서 골격을 만들고 `Header`, `Main`, `Footer`를 조합
    - `<head>`에 `<meta charset>`, `<meta name="viewport">`, `<title>` 포함
15. `src/index.tsx`에서 `hono/jsx-renderer`의 `jsxRenderer` 미들웨어로 `Layout`을 등록하고, `GET /`가 `c.render(<Home />)`를 반환하도록 수정 (12번의 `c.html()`을 대체, `<!DOCTYPE html>`은 `jsxRenderer`가 붙여 줌)

## 그룹 6 — 스타일시트

16. `public/styles.css` 생성 — CSS 커스텀 속성(색상·폰트·간격), 최소한의 리셋, 기본 타이포그래피, header/main/footer 레이아웃 스타일
17. `src/index.tsx`에서 `@hono/node-server/serve-static`의 `serveStatic`을 import해 `/public/*` 경로로 `public/` 폴더를 서빙
    - 빌드 단계가 없으므로 Node가 `.css`를 직접 import할 수 없음. CSS는 정적 파일로 제공
18. `Layout`의 `<head>`에 `<link rel="stylesheet" href="/public/styles.css">` 추가

## 그룹 7 — 검증

`validation.md`의 완료 기준을 확인합니다.

19. `npm run typecheck` 실행 — 에러 없이 종료 코드 0이어야 함 (기준 1)
20. `npm run dev` 실행 후 `curl -i localhost:3000`으로 `200 OK`, `<h1>AgentClinic</h1>`, 태그라인이 담긴 HTML이 오는지 확인 (기준 2, 3)
21. 같은 응답에 `<!DOCTYPE html>`, `<header>`, `<main>`, `<footer>`, 스타일시트 `<link>`가 있는지 확인 (기준 6)
22. `curl -i localhost:3000/public/styles.css`로 `200 OK`, `Content-Type: text/css`가 오는지 확인 (기준 7)
23. 브라우저로 `localhost:3000`을 열어 스타일이 적용되고 푸터가 화면 아래쪽에 붙는지 확인 (기준 8)
24. `package.json`의 `hono` 버전에 `^`나 `~`가 없는지, `tsconfig.json`에 `"strict": true`가 있는지 확인 (기준 4, 5)
