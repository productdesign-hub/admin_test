# 컴포넌트 스펙

모든 컴포넌트는 **디자인 토큰 변수(`var(--*)`)만** 사용한다. hex/px 하드코딩 금지.

## Button
- **props**: `variant`(filled·tint·outline) · `color`(primary·secondary·error) · `size`(s·m) · 표준 button 속성
- **size**: s = 32px / min-width 64 / padding 12, m = 40px / min-width 80 / padding 16
- **radius**: `--radius-8` / **weight**: medium(500)
- **색**: filled = `--fill-{color}` + `--text-inverse-primary` · tint = `--fill-{color}-weak` + `--text-accent-{color}` · outline = 보더 + accent

## Input
- **props**: `error` · `suffix`(원·세·건) · 표준 input 속성
- **높이 40px 고정** · border `--border-primary`(focus `--border-focused`, error `--fill-error`) · radius `--radius-10`
- placeholder `--text-quaternary` · 값 `--text-primary`

## Tag
- **props**: `color`(grey·blue·red·orange·green)
- 배경 `--fill-{color}-weak`(grey는 `--bg-tertiary`) + 텍스트 `--text-accent-{color}`(grey는 `--text-secondary`)
- radius `--radius-4` · 12px · medium

## Checkbox / Radio
- **props**: `checked` · `disabled` · `label`
- box/circle 20px · border `--border-strong` · checked = `--fill-primary`
- 라벨 14px `--text-primary`

## Switch
- **props**: `checked` · `disabled`
- track 44×24 · off `--fill-disabled` / on `--fill-primary` · thumb 20px

## Tab
- **props**: `items[]` · `value` · `onChange`
- active = `--text-primary` + 하단 라인 / default = `--text-quaternary` · medium

## Table
- `Table` / `TableHeaderCell`(align) / `TableCell`(type: default·link·number, align)
- **헤더 medium + `--bg-secondary`** / **값 regular** (위계 구분)
- 행 48px · 마지막 행 divider 제거 · No=center · link=accent · number=right
- 입력/칩/체크박스가 들어가는 셀은 **하이브리드**(Table Cell 톤 유지 + 컴포넌트 조립)

## Card
- 흰 배경 `--bg-primary` · border · radius `--radius-12` · padding 24

## StatusIcon
- **props**: `status`(success·error)
- 원형 20px · success = `--fill-primary` ✓ / error = `--fill-error` ✕

---

## 타이포 위계 규칙
- **라벨·테이블 헤더 = medium(500)** / **값·데이터 = regular(400)** / **강조 = SemiBold(600)**
- bold(700) weight는 폐기됨
- 자간 전역 -2%
