# claude-nextjs-starters

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-New_York-000000?style=flat-square)

프로덕션 레디 Next.js 16 스타터킷입니다. App Router, Server Components, 다크 모드, 폼 검증, 다양한 예제 페이지를 포함하며, shadcn/ui 컴포넌트 23개와 실용적인 패턴으로 빠르게 프로젝트를 시작할 수 있도록 구성되어 있습니다.

## 주요 기능

- **App Router** — Next.js 16 App Router 기반 라우팅 및 레이아웃
- **Server Components** — 기본값으로 서버 컴포넌트, 필요한 경우만 클라이언트 컴포넌트 분리
- **다크 모드** — next-themes를 이용한 시스템/라이트/다크 테마 전환
- **UI 컴포넌트 23개** — shadcn/ui (New York 스타일) 기반 접근성 준수 컴포넌트
- **폼 검증** — react-hook-form + zod 스키마 검증 패턴
- **토스트 알림** — sonner 기반 알림 시스템
- **예제 페이지 6개** — 컴포넌트 쇼케이스, 폼, 레이아웃, 훅, 데이터 페칭, 최적화
- **Turbopack** — 빠른 개발 서버
- **TypeScript** — 전체 타입 안전성

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16.1.6 (App Router, Turbopack) |
| UI 라이브러리 | React 19 |
| 언어 | TypeScript 5 |
| 스타일링 | Tailwind CSS v4 |
| 컴포넌트 | shadcn/ui (New York), radix-ui |
| 테마 | next-themes |
| 폼 | react-hook-form, @hookform/resolvers |
| 검증 | zod |
| 알림 | sonner |
| 아이콘 | lucide-react |
| 커스텀 훅 | usehooks-ts |

## 프로젝트 구조

```
claude-nextjs-starters/
├── app/
│   ├── layout.tsx                      # 루트 레이아웃 (ThemeProvider, Header, Footer)
│   ├── page.tsx                        # 랜딩 페이지
│   └── examples/
│       ├── page.tsx                    # 컴포넌트 쇼케이스
│       ├── examples-content.tsx
│       ├── form/
│       │   ├── page.tsx                # 폼 검증 예제
│       │   └── form-example.tsx
│       ├── layout/
│       │   ├── page.tsx                # CSS Grid/Flexbox 레이아웃 예제
│       │   └── layout-example.tsx
│       ├── hooks/
│       │   ├── page.tsx                # usehooks-ts 훅 예제
│       │   └── hooks-example.tsx
│       ├── data-fetching/
│       │   ├── page.tsx                # 서버/클라이언트 데이터 페칭 예제
│       │   └── data-fetching-content.tsx
│       └── optimization/
│           ├── page.tsx                # next/image, Dynamic Import, Suspense 예제
│           ├── optimization-example.tsx
│           └── heavy-chart.tsx
├── components/
│   ├── ui/                             # shadcn/ui 컴포넌트 23개
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── mobile-nav.tsx
│   └── theme-toggle.tsx
└── lib/
    ├── utils.ts
    └── constants.ts
```

## 시작하기

### 설치

```bash
git clone https://github.com/your-username/claude-nextjs-starters.git
cd claude-nextjs-starters
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

### 빌드

```bash
npm run build
npm start
```

## 예제 페이지

| 경로 | 설명 |
|------|------|
| `/` | 랜딩 페이지 |
| `/examples` | shadcn/ui 컴포넌트 쇼케이스 |
| `/examples/form` | react-hook-form + zod 폼 검증 |
| `/examples/layout` | CSS Grid / Flexbox 레이아웃 패턴 |
| `/examples/hooks` | usehooks-ts 커스텀 훅 활용 |
| `/examples/data-fetching` | 서버/클라이언트 데이터 페칭 |
| `/examples/optimization` | next/image, Dynamic Import, Suspense |

## UI 컴포넌트

`components/ui/` 디렉토리에 아래 23개 컴포넌트가 포함되어 있습니다.

| 컴포넌트 | 설명 |
|----------|------|
| `button` | 버튼 (variant, size 지원) |
| `input` | 텍스트 입력 필드 |
| `textarea` | 멀티라인 텍스트 입력 |
| `label` | 폼 레이블 |
| `badge` | 뱃지 |
| `card` | 카드 컨테이너 |
| `separator` | 구분선 |
| `breadcrumb` | 브레드크럼 내비게이션 |
| `checkbox` | 체크박스 |
| `switch` | 토글 스위치 |
| `select` | 드롭다운 선택 |
| `dropdown-menu` | 드롭다운 메뉴 |
| `popover` | 팝오버 |
| `dialog` | 모달 다이얼로그 |
| `alert-dialog` | 확인 다이얼로그 |
| `sheet` | 슬라이드 패널 |
| `alert` | 알림 배너 |
| `tooltip` | 툴팁 |
| `skeleton` | 로딩 스켈레톤 |
| `form` | react-hook-form 래퍼 |
| `field` | 폼 필드 컨테이너 |
| `sonner` | 토스트 알림 |
| `tabs` | 탭 패널 |

## 핵심 패턴

### 테마 전환
`next-themes`의 `ThemeProvider`를 루트 레이아웃에서 전역 설정하고, `theme-toggle.tsx`에서 드롭다운 메뉴로 테마를 전환합니다. 아이콘 전환은 Tailwind `dark:` 클래스로 CSS에서 처리합니다.

### 폼 검증
`react-hook-form`과 `zod`를 조합하여 클라이언트 측 폼 검증을 구현합니다. `/examples/form`에서 패턴을 확인할 수 있습니다.

### 데이터 페칭
Server Components에서 `async/await`로 직접 데이터를 페칭하고, 클라이언트 컴포넌트에서는 `useEffect` 또는 `SWR`/`React Query` 패턴을 사용합니다.

### 이미지 최적화
`next/image`를 사용하여 자동 최적화, WebP 변환, Lazy Loading을 적용합니다.
