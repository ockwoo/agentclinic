# 1단계 검증 — Hello Hono

## 완료 기준

이 브랜치를 머지하기 전에 아래 항목을 모두 만족해야 합니다.

기준 3~7과 10은 Vitest 테스트로 자동 검증하며, `npm test`(기준 9) 한 번으로 모두 확인합니다. 기준 1은 타입 검사 명령으로, 기준 2, 8, 11은 직접 실행해서 확인합니다.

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

### 10. 반응형 레이아웃의 기반이 갖춰짐

기술 스택의 "반응형 디자인" 규칙을 따라야 합니다.

- `<head>`에 `<meta name="viewport" content="width=device-width, initial-scale=1">`가 있고, `user-scalable=no`나 `maximum-scale`로 확대를 막지 않음
- 스타일시트는 모바일 우선: 넓은 화면용 규칙은 `@media (min-width: …)`로만 추가하며, `max-width` 미디어 쿼리가 없음
- 미디어 쿼리의 브레이크포인트는 `40rem`, `64rem`만 사용

자동 검증: `src/app.test.ts`, `src/components/Layout.test.tsx`

### 11. 여러 화면 폭에서 레이아웃이 유지됨

브라우저 개발자 도구의 반응형 모드로 `http://localhost:3000`을 폭 320px, 768px, 1280px에서 열었을 때 다음을 만족해야 합니다.

- 어느 폭에서도 페이지에 가로 스크롤이 생기지 않음
- 제목, 태그라인, 푸터 문구가 잘리거나 겹치지 않음
- 320px에서는 좌우 여백과 제목 글자가 작아지고, 1280px에서는 본문이 `64rem` 폭으로 가운데 정렬됨
- 모든 폭에서 푸터가 화면 아래쪽에 붙어 있음

## 필수 아님

- CI 파이프라인이 필요 없음
- 실제 휴대폰·태블릿 기기 확인은 필요 없음. 브라우저 개발자 도구의 반응형 모드로 충분
- 색상, 간격 같은 디자인 세부는 검토하지 않음. 브라우저 확인은 기준 8과 11로 충분
