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

## 그룹 7 — 반응형 레이아웃

기술 스택의 "반응형 디자인" 규칙을 공유 레이아웃과 스타일시트에 적용합니다.

19. `Layout`의 `<head>`에 있는 viewport 메타 태그(14번)가 `width=device-width, initial-scale=1`이고 확대를 막지 않는지 확인
20. `public/styles.css`를 모바일 우선으로 정리 — 기본 규칙은 320px 폭 기준
    - 화면 폭에 따라 바뀌는 값을 커스텀 속성으로 정의: 좌우 여백 `--gutter`(기본 `--space-2`), 본문 위아래 여백 `--main-padding-block`(기본 `--space-3`)
    - `@media (min-width: 40rem)`에서 두 값을 각각 `--space-3`, `--space-4`로 키움
21. `h1`과 태그라인 글자 크기를 `clamp()`로 바꿔 화면 폭에 따라 조정 (`h1`은 `1.75rem`~`2.5rem`)
22. 좁은 화면 대응 기본 규칙 추가
    - `body`에 `overflow-wrap: break-word` — 긴 단어가 가로 스크롤을 만들지 않게 함
    - `html`에 `text-size-adjust: 100%` — 모바일 브라우저가 가로 모드에서 글자를 임의로 키우지 않게 함
    - `img`, `svg`에 `height: auto` — `max-width: 100%`로 줄어들 때 비율 유지
23. 사이트 이름 링크(`.site-brand`)의 터치 영역을 최소 `2.75rem`(44px) 높이로 확보하고, 대신 헤더 위아래 여백을 `--space-1`로 줄임

## 그룹 8 — 자동화 테스트

24. `npm install -D vitest`로 Vitest 설치, `package.json` 스크립트에 `"test": "vitest run"` 추가
25. 앱 정의를 `src/app.tsx`로 분리해 `export const app`으로 내보내고, `src/index.tsx`는 `serve()`만 담당하도록 수정
    - 테스트가 서버를 띄우지 않고 `app.request()`로 요청을 보낼 수 있게 하기 위함
26. `src/app.test.ts` 작성 — 홈 페이지 HTML(기준 3), 레이아웃(기준 6), 스타일시트 서빙(기준 7), 반응형 기반(기준 10), 없는 정적 파일의 404
    - 반응형 기반: viewport 메타 태그, 미디어 쿼리가 `min-width`만 쓰는지, 브레이크포인트가 `40rem`·`64rem`뿐인지 검사함
27. `src/config.test.ts` 작성 — `hono` 버전 고정(기준 4), `"strict": true`(기준 5)
28. `src/components/Layout.test.tsx` 작성 — `Header`, `Main`, `Footer`, `Layout` 컴포넌트 단위 테스트(기준 6, 10)
    - 컴포넌트를 라우트 없이 직접 렌더링해 마크업을 검사함
    - `Footer`의 연도는 `vi.setSystemTime()`으로 시각을 고정해 검사함
    - viewport 메타 태그가 확대를 막지 않는지 검사함

## 그룹 9 — 검증

`validation.md`의 완료 기준을 확인합니다.

29. `npm run typecheck` 실행 — 에러 없이 종료 코드 0이어야 함 (기준 1)
30. `npm test` 실행 — 모든 테스트가 통과하고 종료 코드 0이어야 함 (기준 3~7, 9, 10)
31. `npm run dev` 실행 후 서버가 포트 3000에서 요청을 기다리는지 확인 (기준 2)
32. 브라우저로 `localhost:3000`을 열어 스타일이 적용되고 푸터가 화면 아래쪽에 붙는지 확인 (기준 8)
33. 브라우저 개발자 도구의 반응형 모드로 폭 320px, 768px, 1280px에서 `localhost:3000`을 확인 (기준 11)
