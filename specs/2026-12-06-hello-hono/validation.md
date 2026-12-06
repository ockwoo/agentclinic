# 1단계 검증 — Hello Hono

## 완료 기준

이 브랜치를 머지하기 전에 아래 항목을 모두 만족해야 합니다.

### 1. TypeScript가 깔끔하게 컴파일됨

```
npm run typecheck
```

종료 코드 0으로 끝나야 하며, 에러나 경고가 없어야 합니다.

### 2. 서버가 시작됨

```
npm run dev
```

에러 없이 시작되어야 합니다. 터미널에 서버가 요청을 기다리고 있다는 표시(포트 3000 또는 로그에 출력된 포트)가 보여야 합니다.

### 3. 라우트가 HTML 홈 페이지를 반환함

```
curl -i http://localhost:3000
```

HTTP 상태는 `200 OK`여야 합니다. 응답 본문은 HTML이어야 하며 다음을 포함해야 합니다.

- 텍스트 `AgentClinic`을 담은 `<h1>` 요소
- 태그라인 `AgentClinic is open for business`

### 4. Hono 버전이 고정됨

`package.json`에 `hono`가 `^`나 `~` 범위 접두사 없이 기재되어 있어야 합니다.

### 5. 엄격한 TypeScript가 켜져 있음

`tsconfig.json`에 `"strict": true`가 있어야 합니다.

### 6. 페이지가 메인 레이아웃 안에서 렌더링됨

기준 3의 `curl -i http://localhost:3000` 응답 본문에 다음이 있어야 합니다.

- 맨 앞의 `<!DOCTYPE html>`
- `<header>`, `<main>`, `<footer>` 요소 (`<h1>`과 태그라인은 `<main>` 안에 있음)
- `<head>` 안의 `<link rel="stylesheet" href="/public/styles.css">`

### 7. 스타일시트가 서빙됨

```
curl -i http://localhost:3000/public/styles.css
```

HTTP 상태는 `200 OK`, `Content-Type`은 `text/css`여야 합니다.

### 8. 브라우저에서 스타일이 적용됨

브라우저로 `http://localhost:3000`을 열었을 때 스타일시트가 적용되어 있어야 합니다. 헤더와 푸터가 본문과 구분되어 보여야 하고, 푸터는 화면 아래쪽에 붙어 있어야 합니다.

## 필수 아님

- 이 단계에서는 자동화 테스트가 필요 없음
- CI 파이프라인이 필요 없음
- 색상, 간격 같은 디자인 세부는 검토하지 않음. 브라우저 확인은 기준 8의 스타일 적용 여부로 충분
