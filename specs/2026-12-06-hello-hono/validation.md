# 1단계 검증 — Hello Hono

## 완료 기준

이 브랜치를 머지하기 전에 아래 항목을 모두 만족해야 합니다.

기준 3~7은 Vitest 테스트로 자동 검증하며, `npm test`(기준 9) 한 번으로 모두 확인합니다. 기준 1은 타입 검사 명령으로, 기준 2와 8은 직접 실행해서 확인합니다.

### 1. TypeScript가 깔끔하게 컴파일됨

```
npm run typecheck
```

종료 코드 0으로 끝나야 하며, 에러나 경고가 없어야 합니다. 테스트 파일도 `src` 안에 있으므로 함께 검사됩니다.

### 2. 서버가 시작됨

```
npm run dev
```

에러 없이 시작되어야 합니다. 터미널에 서버가 요청을 기다리고 있다는 표시(포트 3000 또는 로그에 출력된 포트)가 보여야 합니다.

### 3. 라우트가 HTML 홈 페이지를 반환함

`GET /`의 HTTP 상태는 `200 OK`여야 합니다. 응답 본문은 HTML이어야 하며 다음을 포함해야 합니다.

- 텍스트 `AgentClinic`을 담은 `<h1>` 요소
- 태그라인 `AgentClinic is open for business`

자동 검증: `src/app.test.ts`

### 4. Hono 버전이 고정됨

`package.json`에 `hono`가 `^`나 `~` 범위 접두사 없이 기재되어 있어야 합니다.

자동 검증: `src/config.test.ts`

### 5. 엄격한 TypeScript가 켜져 있음

`tsconfig.json`에 `"strict": true`가 있어야 합니다.

자동 검증: `src/config.test.ts`

### 6. 페이지가 메인 레이아웃 안에서 렌더링됨

기준 3의 응답 본문에 다음이 있어야 합니다.

- 맨 앞의 `<!DOCTYPE html>`
- `<header>`, `<main>`, `<footer>` 요소 (`<h1>`과 태그라인은 `<main>` 안에 있음)
- `<head>` 안의 `<link rel="stylesheet" href="/public/styles.css">`

자동 검증: `src/app.test.ts` (응답 전체), `src/components/Layout.test.tsx` (레이아웃 컴포넌트 단위)

### 7. 스타일시트가 서빙됨

`GET /public/styles.css`의 HTTP 상태는 `200 OK`, `Content-Type`은 `text/css`여야 합니다.

자동 검증: `src/app.test.ts`

### 8. 브라우저에서 스타일이 적용됨

브라우저로 `http://localhost:3000`을 열었을 때 스타일시트가 적용되어 있어야 합니다. 헤더와 푸터가 본문과 구분되어 보여야 하고, 푸터는 화면 아래쪽에 붙어 있어야 합니다.

### 9. 자동화 테스트가 통과함

```
npm test
```

종료 코드 0으로 끝나야 하며, 모든 테스트가 통과해야 합니다.

## 필수 아님

- CI 파이프라인이 필요 없음
- 색상, 간격 같은 디자인 세부는 검토하지 않음. 브라우저 확인은 기준 8의 스타일 적용 여부로 충분
