# UI — 컴퓨터 부품 주문 (Frontend)

**Vite** + **React** + **바닐라 JavaScript** (`.jsx`, TypeScript 없음)

## 시작

```bash
cd ui
npm install
npm run dev
```

**접속 주소 (이 링크 하나만 사용):** http://localhost:5173

열리면 홈 화면에서 모든 페이지로 이동할 수 있습니다.

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 빌드 |
| `npm run preview` | 빌드 미리보기 |
| `npm run lint` | ESLint |

## 구조

```
ui/src/
  api/           API 클라이언트
  components/    레이아웃·공통 컴포넌트
  constants/     라우트 상수
  pages/         화면 페이지
  styles/        전역 CSS
```

## API

개발 시 `/api` 요청은 Vite proxy로 `http://localhost:3000`에 전달됩니다.

환경 변수: `.env.example` → `.env` 복사

## 문서

[../docs/PRD.md](../docs/PRD.md)
