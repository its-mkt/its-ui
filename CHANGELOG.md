# Changelog

버전별 변경 기록. 형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/), 버전은 [SemVer](https://semver.org/lang/ko/) 형식이되 `1.n.n` 으로만 올린다 — 기능 추가·하위호환을 깨는 변경은 minor, 버그 수정은 patch.
문서 사이트 Changelog 페이지가 이 파일을 그대로 보여 준다 — 항목은 한 줄로 쓰고, 섹션은 `Added` · `Changed` · `Fixed` · `Removed` · `BREAKING` 만 쓴다.
하위호환을 깨는 변경은 `BREAKING` 에 마이그레이션 방법과 함께 적는다.

## 1.1.0 — 2026-12-01

### Added

- 설치 한 줄로 끝난다: 컴포넌트를 import 하면 스타일(`style.css`)과 Pretendard 글꼴이 같이 들어온다 — `import '@its-mkt/its-ui/style.css'` 와 `index.html` 글꼴 링크가 없어도 된다 (이미 써 둔 import 는 그대로 둬도 된다)

### Changed

- `lucide-react` 를 peerDependencies 에서 dependencies 로 — `yarn add @its-mkt/its-ui` 만으로 아이콘까지 설치된다

## 1.0.1 — 2026-12-01

### Changed

- 공개 npm(npmjs.com)에 올린다 — 토큰·`.npmrc` 없이 `yarn add @its-mkt/its-ui` 한 줄로 받는다 (1.0.0 은 GitHub Packages 에만 있다. 1.0.0 을 그쪽에서 받았다면 프로젝트 `.npmrc` 의 `@its-mkt:registry=…` 줄을 지우고 다시 설치한다)

## 1.0.0 — 2026-12-01

첫 버전. 광고 인사이트의 디자인 규칙·공용 컴포넌트를 옮기고, 없던 범용 UI 는 Radix UI 를 바탕으로 더했다. 아래 Changed·Removed 는 광고 인사이트 원본과 달라진 점이다.

### Added

- 아이콘: `Icon`(크기 xs·sm·md·lg 토큰 · 색은 글자색 · label 이 없으면 스크린 리더에서 숨김) · 뜻 이름 공용 세트 `icons`(close·add·delete·warning·error·external 등 56개 — 사내 프로젝트에서 쓰던 lucide 아이콘) · 토큰 `--its-icon-xs`~`--its-icon-lg` · 클래스 `.its-icon` `.its-icon-{size}`
- 아이콘을 이름 글자로 — `<Icon name="delete" />`, `Button` · `ActionMenu` · `NavItem` · `AppBrand` 의 `icon` 에 `"add"` 처럼 세트 이름을 바로 넣는다 (lucide 아이콘도 그대로 받음) · 타입 `IconRef`
- 디자인 토큰(라이트·다크), 전역 기본 스타일, 반응형 믹스인 (`@its-mkt/its-ui/scss/mixins`), 상수 `BREAKPOINTS` `PHONE_LANDSCAPE_HEIGHT` `MOBILE_LAYOUT_QUERY`
- 토큰: 색 `--its-acctx`(강조색 글자) `--its-on-acc`(강조 바탕 위 글자) `--its-okbg` `--its-okink` `--its-errbg` `--its-line3`(체크박스류 테두리, 대비 3:1) `--its-chart-1~8`, 글자 크기 `--its-fs-2xs` ~ `--its-fs-2xl`(본문 `--its-fs-sm` 0.875rem), 크기 `--its-th`(헤더 높이) `--its-side-w`(사이드바 폭)
- 겹침 순서 토큰 `--its-z-header`(20) `--its-z-raised`(30) `--its-z-drawer`(45) `--its-z-modal`(50) `--its-z-pop`(60) `--its-z-toast`(70) `--its-z-tip`(9000)
- 앱 셸: `AppShell`(대시보드형 sidebar-first · 문서형 header-first, 휴대폰 서랍) `AppHeader` `AppBrand` `AppSidebar` `NavSection` `NavItem` `HeaderNav` `useAppShell`, 이 페이지 목차 `AnchorNav`(제목을 읽어 만들거나 `items` 로 직접 주기, 지금 보는 구역 강조)
- 광고 인사이트 공용 컴포넌트: `Button`(`loading` 추가) `ButtonLink` `ExtLink` `Card` `Modal` `Notice` `Toast` `Tooltip` `TipHost` `EmptyState` `Skel*` `TextInput` `Dropdown` `SegmentedControl`(`iconOnly` 추가) `TabBar` `TabButton` `Pagination` `ActionMenu` `MoreButton` `ShowMoreButton` `MonthPicker` `DatePicker` `StatusBadge` `Chip` `Avatar` `Muted` `PendingTag` `Legend` `LegendItem` `CompareLegend` `Th` `SortableTh` `SortIcon` `NumTd` `TotalRow` `EmptyRow`
- Radix UI 기반 범용 컴포넌트: `Checkbox` `RadioGroup` `Switch` `Field` `Textarea` `Popover` `Accordion` `ConfirmDialog` `Progress` `Separator`
- 새로 만든 범용 컴포넌트: 글자 `Text` `Heading` `Code` `Kbd` `CopyButton`, `Delta`(▲▼ 증감) `Spinner`
- 훅·유틸: `useSort` `useDismiss` `fmt`, 날짜 도우미 `ym` `prevM` `nextM` `clampMonth` `addDays` `toDayKey` `fromDayKey` `dayLabel` `rangeLabel` `rangeDays` · 타입 `DayRange`
- 문서 사이트: Guide(시작하기·토큰·디자인 규칙·옛 클래스 대응표), 컴포넌트별 예시·Props, Changelog
- props 보강: `Button` `variant="danger"`, `Modal` `title`(제목 h2 + 창 이름 자동 연결), `ConfirmDialog` `onConfirm` 이 Promise 를 돌려주면 끝날 때까지 기다렸다 닫기, `EmptyState` `description` `action`, `Notice` `tone="error"`, `Dropdown` `placeholder`, `Switch` `description`, `RadioGroup` `name`, `Pagination` `hideOnSinglePage`, `Tooltip` `onlyWhenTruncated`, `showToast(message, tone, { duration })`(타입 `ToastOptions`), `LegendItem` `color` 에 색 값도 받기
- `Button` `ButtonLink` `TextInput` `Textarea` 가 ref 를 넘긴다 (포커스 옮기기 등), 모양이 있는 컴포넌트는 모두 `className` 을 받는다 (`Avatar` `SegmentedControl` `ActionMenu` `Pagination` `MoreButton` `ShowMoreButton` `MonthPicker` `DatePicker` `Skel*`)

### Changed

- 기본 버튼(`.its-btn`)에 `--its-line2` 테두리 — 카드·흰 바탕 위에서 글자만 떠 보이던 문제. 강조 버튼은 강조색 테두리, 마우스를 올리면 강조색 테두리. 테두리 없는 모양이 필요하면 쓰는 쪽에서 `border-color: transparent` 로 덮는다
- 사이드바 묶음 제목(`.its-nav-section-title`) 글자색을 `--its-sub`→`--its-ink` 로 — 항목보다 한 단계 진하게 해 묶음을 먼저 찾게 한다
- 컴포넌트 안 아이콘을 공용 세트 `icons` 로 가져온다 — 모양은 같음 (경고 삼각형은 `icons.warning`)
- `AppBrand` 워드마크와 버전(meta)을 한 묶음(`.its-app-brand-text`)으로 감싸고 심볼과의 간격을 1rem 으로 넓힘. 홈 링크는 `.its-app-brand-link`(워드마크)로 옮기고 누르는 영역은 심볼까지 덮음 — `.its-app-brand-home` 은 이제 링크가 아닌 묶음
- `AppSidebar` 스크롤바를 얇고 옅게 바꿈 — 마우스를 올리면 진해지고, 자리를 미리 잡아 내용이 밀리지 않음. 같은 모양을 쓰는 Sass mixin `thin-scrollbar` 추가
- 클래스는 모두 `its-` 접두사 + 줄임말 없는 이름 — `.btn`→`.its-btn` `.tt`→`.its-tooltip` `.dd`→`.its-dropdown` 등. 키프레임도 `its-`(`btn-spin`→`its-btn-spin`), `TipHost` 의 id 는 `its-tip`. 광고 인사이트처럼 옛 이름으로 덮어쓰던 CSS 는 문서 사이트 Design Rules 의 대응표대로 바꾼다 (DOM 구조·모양은 같음)
- CSS 변수는 모두 `--its-` 접두사 — `var(--acc)`→`var(--its-acc)` `--th`→`--its-th` 등. 옮겨 오는 쪽은 `var(--` 를 `var(--its-` 로 바꾼다
- 전역 태그 규칙(body·table·code·ul 등)을 `:where()` 로 감쌌다 — 쓰는 쪽 태그 규칙이 늘 이긴다
- 다크 `--its-acc` 를 `#4a74dc`→`#4169d4` 로 (강조 버튼 흰 글자 대비 4.35→5.0:1). 강조색 글자(선택된 탭·링크 등)는 `--its-acctx` 로 다크에서 6.4:1
- 체크박스·라디오·스위치 테두리를 `--its-line3` 으로 (1.5→3.3:1, 선택 전에도 모양이 보인다)
- Modal 겹침 순서 20→50, Popover·ActionMenu 40→60 — ConfirmDialog 안에서 연 Popover 가 창 뒤에 숨던 문제. 쓰는 쪽 헤더 z-index 가 50 이상이면 낮춘다
- Toast·Notice 성공 상태는 `--its-okbg`·`--its-okink` 를 쓴다 (값은 네이버 초록과 같음)
- `DatePicker` 는 원본의 ✕·[오늘] 버튼 대신 왼쪽 빠른 기간 목록 `presets`(기본 전체 기간·오늘·최근 7일·최근 30일, `DEFAULT_DATE_PRESETS`)에서 고르고 [적용] 으로 확정한다. 휴대폰 폭에서는 달력 위 칩 줄
- `Th`·`SortableTh` 머리글 설명은 광고 인사이트의 설명 사전을 자동으로 찾지 않고 `tip` prop 으로만 받는다
- 공용 툴팁(`Layout/Tooltip`)은 `TipHost` 로 이름을 바꾸고, 글자를 innerHTML 대신 textContent 로 넣는다
- `Dropdown` 의 덧붙은 클래스 `btn-dd-trigger` 는 없다 (`.its-dropdown-trigger` 를 쓴다)
- 스크린 리더 이름은 HTML 과 같은 `aria-label` · `aria-labelledby` 로 받는다 — `Dropdown` `ActionMenu` `RadioGroup` 의 `ariaLabel` · `labelledBy` 는 계속 받지만 쓰지 않을 이름(deprecated)
- 이름을 풀어 썼다 (옛 이름도 받음): `SegmentedControl` `mini` → `size="sm"`, `SkelBar` `w` `h` → `width` `height`, `EmptyState` `subMessage` → `description`
- 광고 인사이트 전용 값 이름을 일반 이름으로 (옛 이름도 받음): `StatusBadge` `level` 은 `ok` `warn` `error` `neutral` (`chk`·`err` → warn, `man`·`info` → neutral, `error` 는 새 빨간 단계), 클래스 `.its-status.chk`·`.man` → `.warn`·`.neutral`. `Chip` `tone` 은 `default` `accent` (`n`·`g`·`it` → default, `s` → accent, 이제 생략 가능), 클래스 `.its-chip.s` → `.accent`
- 광고 인사이트 전용 기본값을 뺐다: `EmptyState` 기본 문구 "취합된 데이터가 없습니다." → "데이터가 없습니다.", `ShowMoreButton` `noun` 기본 "카테고리" → 없음 (필요하면 `noun="카테고리"`)
- `ButtonLink` 는 다른 사이트 주소(http·https)일 때만 새 탭으로 연다 (원본은 늘 새 탭), `Card` `name` 은 없어도 된다
- 접근성: `SegmentedControl` 고른 버튼에 `aria-pressed`, 묶음에 `role="group"` · `Avatar` 에 이름(`aria-label`·`title`) · `Progress` 이름이 글자가 아닌 요소여도 막대에 이어진다

### Removed

- 광고 전용이라 넣지 않음: `AdApiSource`, `ChartTableToggle`·`CardChartTableTabs`, `SkeletonView`·`SkelKpi`, 표 펼침 줄(`TreeParentRow` 등)
- 서비스 전용 토큰은 넣지 않음 — 매체 색 `--c-*` 는 `--its-chart-1~8` 로 옮겼고, `--grp-*` `--col-*` `--c-g2` `--c-n2` `--star` `--hdr-btn` `--sh` 는 없다. 계속 쓰는 서비스는 자기 스타일에 별칭을 둔다 — `--c-g: var(--its-chart-1)` 처럼 g · n · m · ka · it · pink · etc · rest 순서로 1~8 (`--grp-*`·`--col-*` 등은 광고 인사이트 `_tokens.scss` 값을 그대로 옮겨 적는다)
