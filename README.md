# admin Design System

어드민 디자인 시스템 — **디자인 토큰 + React 컴포넌트**. Storybook으로 바로 적용 가능.

## 구조
```
admin-design-system/
├── tokens/         디자인 토큰
│   ├── tokens.css    CSS 변수 (var(--fill-primary) …)
│   ├── tokens.ts     TS theme (tokens['fill-primary'])
│   └── tokens.json   원본 (Tokens Studio 호환)
├── components/     React 컴포넌트 + .stories
│   └── Button/
├── docs/           컴포넌트 스펙
└── README.md
```

## 사용

**1. 토큰 적용** — 앱 진입점에서 한 번 import:
```ts
import './tokens/tokens.css';
```

**2. 컴포넌트**:
```tsx
import { Button } from './components/Button/Button';

<Button variant="filled" color="primary" size="m">등록</Button>
```

## 토큰 규칙 (중요)
- **모든 색·간격·라운드·타이포는 토큰 변수만** 사용 — hex/px 하드코딩 금지
- 예) `background: var(--fill-primary);` `border-radius: var(--radius-8);` `font-size: var(--font-body3-size);`
- **타이포 위계**: 라벨·테이블 헤더 = `*-medium`(weight 500), 값 = regular(400), 강조 = SemiBold(600). (bold weight 폐기)
- 3계층: `primitives`(--color-blue-500 raw) → `semantic`(--fill-primary = var(--color-blue-500)) → 컴포넌트는 semantic만 참조

## 컴포넌트 구현 패턴
`Button/`을 레퍼런스로 **동일 패턴**을 따른다:
- `variant` / `color` / `size` / `state`를 props로
- `*.module.css`에서 **토큰 변수만** 매핑
- `*.stories.tsx`로 variant 조합 문서화

## Storybook
```bash
# 신규
npx storybook@latest init
# 실행
npm run storybook
```
각 컴포넌트 폴더의 `*.stories.tsx`가 자동 인식됩니다.
