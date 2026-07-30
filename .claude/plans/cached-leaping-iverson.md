# Next.js 웹 개발 스타터킷 구축 계획

## Context

빈 디렉토리(`D:\claude\claude-nextjs-starterkit-ai`)에서 새 프로젝트를 시작합니다. 목적은 매번 반복되는 초기 셋업(프레임워크 설치, 스타일링 도구 구성, UI 컴포넌트 라이브러리 연동, 다크모드, 코드 품질 도구)을 한 번에 끝내, 이후 실제 기능 개발에 바로 들어갈 수 있는 "빈 캔버스+기본 뼈대"를 만드는 것입니다.

사용자가 확정한 범위:

- 다크모드 지원 포함 (next-themes)
- ESLint + Prettier 등 코드 품질 도구 포함
- shadcn/ui 핵심 컴포넌트 세트 사전 설치
- 홈 화면에 셋업 검증용 데모 페이지 포함

## 기술 스택 & 버전 확인 사항

- Next.js v15 (App Router, TypeScript, `create-next-app` 최신 안정 버전 사용)
- TailwindCSS v4 — `tailwind.config.*` 파일 없이 CSS 안에서 `@import "tailwindcss"` + `@theme inline` 디렉티브로 구성 (v4는 `create-next-app`이 기본으로 세팅해줌)
- shadcn/ui — Tailwind v4 / React 19 호환 버전, CSS 변수는 `@layer base` 밖에 두고 OKLCH 색상 사용, `new-york` 스타일이 기본
- lucide-react — shadcn/ui가 기본 아이콘 세트로 사용하므로 자동 설치됨
- next-themes — 다크모드 토글용
- ESLint(Next.js 기본 flat config) + Prettier + `prettier-plugin-tailwindcss`(클래스명 자동 정렬)

## 실행 단계

### 1. Next.js 프로젝트 생성

```
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
```

- 현재 디렉토리(`.`)에 생성, TypeScript/Tailwind v4/ESLint/App Router/`src/` 구조 사용
- `--turbopack` 여부는 안정성을 위해 기본(webpack) 유지하되, 최신 CLI가 기본값으로 turbopack을 켤 수 있으므로 실행 시 옵션 확인

### 2. shadcn/ui 초기화

```
npx shadcn@latest init
```

- Tailwind v4 프로젝트를 자동 인식하여 `components.json`, `src/lib/utils.ts`, CSS 변수(`src/app/globals.css`)를 구성
- `new-york` 스타일, base color는 `neutral` 또는 `zinc` 선택 (사용자가 흔히 쓰는 무난한 기본값)

### 3. 핵심 shadcn/ui 컴포넌트 설치

```
npx shadcn@latest add button input card dialog dropdown-menu form label select sonner separator badge
```

- 데모 페이지와 향후 개발에 바로 쓸 수 있는 핵심 세트

### 4. 다크모드 구성 (next-themes)

- `npm install next-themes`
- `src/components/theme-provider.tsx` 생성 (NextThemesProvider 래핑 클라이언트 컴포넌트)
- `src/app/layout.tsx`에 `<html suppressHydrationWarning>` + `<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>` 적용
- `src/components/mode-toggle.tsx` 생성 (lucide-react `Sun`/`Moon` 아이콘 + shadcn DropdownMenu로 라이트/다크/시스템 전환)

### 5. 코드 품질 도구 설정

- Prettier 설치: `npm install -D prettier prettier-plugin-tailwindcss eslint-config-prettier`
- `.prettierrc` 작성 (tailwindcss 플러그인 등록, semi/singleQuote 등 팀 표준에 맞는 기본값)
- `.prettierignore` 작성 (`.next`, `node_modules` 등 제외)
- ESLint 설정에 `eslint-config-prettier` 추가하여 포매팅 규칙 충돌 제거
- `package.json`에 `"format"`, `"format:check"` 스크립트 추가

### 6. 데모 홈페이지 구성

- `src/app/page.tsx`를 교체하여 다음을 포함하는 간단한 랜딩/검증 페이지 작성:
  - 상단에 스타터킷 타이틀 + `ModeToggle` 버튼 배치
  - `Card` 컴포넌트로 기술 스택 요약 표시
  - `Button`, `Input`, `Badge` 등 핵심 컴포넌트 사용 예시
  - `Dialog` 또는 `Sonner`(toast) 트리거 버튼으로 인터랙션 동작 확인
- 이는 실제 서비스 코드가 아니라 "설정이 잘 됐는지 눈으로 확인"하는 용도이므로 과도한 스타일링 없이 최소한으로 구성

### 7. 검증

- `npm run dev` 실행 후 브라우저로 접속하여:
  - 페이지가 정상 렌더링되는지
  - 다크모드 토글이 클래스 기반으로 즉시 전환되는지 (`html` 태그의 `class="dark"` 여부)
  - shadcn 컴포넌트(Button, Card, Dialog/Toast)가 스타일과 함께 정상 동작하는지
- `npm run lint`, `npm run format:check`로 코드 품질 도구가 오류 없이 통과하는지 확인
- `npm run build`로 프로덕션 빌드가 깨지지 않는지 확인

## 주의사항

- 모든 코드 주석은 한국어로 작성 (사용자 전역 규칙)
- git 저장소가 아직 없으므로, 커밋은 사용자가 명시적으로 요청할 때만 진행 (전역 규칙: 브랜치명 `feature/기능명` 등, 커밋 메시지 한글, 작은 단위로 분리)
