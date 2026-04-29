# DX Monitoring Suite

Next.js + TypeScript + Styled-components + Recharts 기반의 DX Dashboard / Workplan 통합 프로젝트입니다.

## 렌더링 전략

- `/` 첫 화면만 SSR(서버 렌더링)
- `/login` 은 `next/dynamic(..., { ssr: false })` 기반 CSR 렌더링
- 로그인 이후 `/dashboard`, `/main`, `/task-main`, `/task`, `/task-detail`, `/dx-view` 는
  보호 레이아웃과 각 페이지를 모두 no-SSR 동적 로딩으로 감싸 CSR 렌더링
- 인증 리다이렉트는 `proxy.ts` 와 `/api/auth/session` 체크로 이중 처리
- 페이지 데이터는 각 `/api/*` 엔드포인트에서 가져오며, UI 자체는 브라우저에서 마운트됩니다.

## 기술 스택

- Next.js 16 App Router
- TypeScript
- Styled-components
- Recharts
- dnd-kit
- jose
- Zod

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

> 사내/개인 `.npmrc` 가 걸려 있으면 `npm install` 시 인증 오류가 날 수 있습니다. 그 경우 공개 npm registry 기준으로 설정을 정리한 뒤 설치하세요.

## 데모 계정

- 관리자: `dxadmin / Admin!123`
- 담당자: `eunha / Worker!123`

## 주요 경로

- `/` : 로그인 전 대시보드 랜딩(SSR)
- `/login` : 로그인 화면(CSR)
- `/dashboard` : 홈 대시보드(CSR)
- `/main` : 워크플랜 메인(CSR)
- `/task-main` : 내 업무(CSR)
- `/task` : 업무 그룹 관리(CSR)
- `/task-detail` : 부문별 모니터링(CSR)
- `/dx-view` : DX 실행 로그 조회(CSR)
- `/dx-view/users` : 사용자명 관리(CSR)
- `/dx-view/[taskId]` : 실행 로그 상세(CSR)

## 보안

- HttpOnly 세션 쿠키
- `proxy.ts` 보호 라우팅
- Rate limit 로그인 보호
- 보안 헤더/CSP
- Zod 입력 검증
- Same-origin 검사

## 비고

현재는 실제 DB/그룹웨어가 아닌 in-memory mock 데이터 기반입니다.
실서비스 연동 시 `src/lib/mock-db.ts` 를 저장소 레이어로 교체하면 됩니다.
