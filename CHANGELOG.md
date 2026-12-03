# Changelog

버전별 변경 기록. 형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/), 버전은 [SemVer](https://semver.org/lang/ko/) 형식이되 `1.n.n` 으로만 올린다. 기능 추가·하위호환을 깨는 변경은 minor, 버그 수정은 patch.
문서 사이트 Changelog 페이지가 이 파일을 그대로 보여 준다. 항목은 한 줄로 쓰고, 섹션은 `Added` · `Changed` · `Fixed` · `Removed` · `BREAKING` 만 쓴다.
하위호환을 깨는 변경은 `BREAKING` 에 마이그레이션 방법과 함께 적는다.

## 1.3.0 - 2026-12-03

### Added

- `LoginForm` · `LoginError` · `LoginIcon`. 광고 인사이트 접속 화면·관리자 로그인 창의 비밀번호 로그인 폼(옮기면서 인증 처리는 빼고 `onSubmit` 이 돌려준 오류를 칸 아래에 보임, `initialId` · `idType` · `onForgot` · `error` · `submitProps`/`forgotProps` 로 data-btn 등 전달, `onSubmit` 이 예외를 던지면 `failMessage` 를 보임). 클래스 `.its-login-*` (옛 `.gate-*` · `.btn-login`)
- 패키지에 `LICENSE`(사내 전용, 아이티스 밖에서 쓰거나 복제·배포 금지)를 넣음. `package.json` license 는 그대로 `UNLICENSED`
- `Tabs`. Radix Tabs 기반 탭 + 내용 패널(`items` · `value`/`defaultValue`/`onValueChange` · `aria-label` · `keepMounted`). 탭과 패널을 aria 로 잇고 ←→·Home·End 로 옮긴다. 탭 줄은 TabBar 와 같은 `.its-tabs`, 패널은 `.its-tabs-panel` · 타입 `TabsItem` (TabBar · TabButton 은 그대로)
- `Slider`. Radix Slider 기반 값 고르기 막대(손잡이 하나·범위 `number[]` · `label` · `showValue` · `format` · `thumbLabels`). 클래스 `.its-slider*`
- `Collapsible`. Radix Collapsible 기반 하나만 접고 펴기(`label` · `openLabel` · `trigger` 로 버튼 바꾸기 · `open`/`defaultOpen`). 클래스 `.its-collapsible*`
- `Toggle`. Radix Toggle 기반 켜고 끄는 버튼(`pressed`/`defaultPressed` · `size` · `icon` · `iconOnly`). 클래스 `.its-toggle`
- `BarSeriesChart`. 카드 안에 넣는 단일 계열 막대 차트(광고 인사이트 화면별 통계 일별·월별 차트에서 옮김). `values` 의 null 은 값 없는 기간, 평균 점선(`average` · `averageLabel`), 통계 줄(`stats` 합계·평균·최고·최저, `sumLabel`), `weekend`(축 글자 주말색·막대 옅게) · `partial`(진행 중 기간 빗금, 평균·최고·최저 제외) · `highlightMax`, 막대 누르기 `onSelect`(키보드 Enter·Space, 터치는 두 번째 탭), 툴팁은 TipHost 자리. 폭 520px 미만이면 높이 232px. 클래스 `.its-bar-series-chart*` · 타입 `BarSeriesStat`
- `Heading` 의 `accent`. 화면 머리말 모양(왼쪽 강조 막대 · 설명 본문 크기 · 아래 여백 1.5rem, 광고 인사이트 `.mod-h` 에서 옮김). 클래스 `.its-heading-row.accent`
- `SaveBar`. 표·목록을 고치는 동안 화면 아래에 붙는 저장 바(저장하지 않은 변경 n건 · 수정 취소 · 저장, `saving`). 카드 안에 두면 카드 끝까지 닿는다. 광고 인사이트 견적 관리자 표 저장 바(`.qr-savebar`)에서 옮김. 클래스 `.its-save-bar*`
- `LiveStatus`. 깜빡이는 점 + 글자로 진행 중 상태(동기화 중 · 자동 확인 중)를 알린다. `pill` 은 흐린 둥근 바탕. 광고 인사이트 `.gate-pending` · `.sync-pulse` 에서 옮김. 클래스 `.its-live-status*`, 키프레임 `its-live-pulse`
- `NumberInput`. 숫자 입력칸 + 줄이기·늘리기 버튼 + 단위(`unit`). 위아래 화살표로 `step` 만큼, 칸을 떠날 때 `min`·`max` 안으로 맞추고 소수는 `step` 자릿수로 반올림. 값은 `number | null`. 클래스 `.its-number-input*`
- `TextInput` 의 `icon`(앞 아이콘) · `onClear`(값이 있을 때 지우기 버튼, 누르면 입력칸으로 포커스) · `reveal`(`type="password"` 보기·숨기기 버튼) · `wrapClassName`. 셋 다 없으면 예전처럼 input 하나. 클래스 `.its-input-wrap` · `.its-input-icon` · `.its-input-button`
- `FileDrop`. 파일을 끌어 놓거나 눌러서(Enter·Space) 고르는 칸. `accept` 에 맞지 않는 파일은 빼서 `onReject` 로 알리고, `size="sm"` 한 줄 칸 · `busy`(처리 중 내용) · `multiple`. pagefy 업로드 칸(`.drop`)에서 옮김. 클래스 `.its-file-drop*`
- 아이콘 `icons.fileUpload` (lucide `FileUp`)
- `Notice` 의 `title`(굵은 제목 줄) · `action`(오른쪽 실행 버튼, 휴대폰 폭에서는 아래 줄) · `onDismiss`(닫기 버튼, `dismissLabel`). 셋 다 없으면 예전과 같은 DOM. 클래스 `.its-notice-body` · `-title` · `-text` · `-action` · `-close`
- `showToast` 의 `options.action`. 토스트 안 실행 버튼(`{ label, onClick }`, "되돌리기" · "다시 시도"). 누르면 실행하고 닫힌다. 실행 버튼이 있는 성공 토스트는 6초 동안 뜬다. 타입 `ToastAction`, 클래스 `.its-toast-action`
- `RankBars`. 순위형 가로 막대 목록(이름 · 막대 · 오른쪽 값 열, `compare` 면 기준·비교 두 막대와 증감). 광고 인사이트 유입 매체·카테고리 막대(`SourceBarChart` · `CategoryBarChart`)를 하나로 묶어 옮김. 클래스 `.its-rank-bars*` (옛 `.src-bar-*` · `.src-bars-wrap`)
- `GroupAccordionRow` · `GroupChildRow` · `AccordionChevron` · `IconLabel`. 표 안에서 눌러 하위 줄을 펼치는 묶음 줄(광고 인사이트에서 옮김). 첫 칸에 버튼을 둬 키보드(Tab → Enter·Space)로도 펼친다. 매체별 색은 `tone`(ok · warn · err)으로. 클래스 `.its-group-row*` · `.its-icon-label*` · `.its-accordion-chevron` (옛 `.grp-accordion` · `.grp-acc-*` · `.kw-cat-chev`)
- `TableFootnote`. 표·차트 아래 기준·출처·바로가기·단위 한 줄(`basis` · `sources` · `action` · `unit`, 광고 인사이트에서 옮김). 클래스 `.its-table-footnote*` (옛 `.tbl-src*`)
- 토큰 `--its-weekend`(차트 주말 날짜 글자, 라이트 #d92d3a · 다크 #ff6369)
- `niceMax(v, steps)` 단계 옵션과 `FINE_STEPS`(1·1.5·2·3·5·7.5·10). steps 를 주지 않으면 예전과 같다

### Changed

- 토스트(`showToast`)에 마우스를 올리거나 키보드 포커스가 들어오면 닫히는 시간이 멈추고, 떠나면 남은 시간만큼 이어 간다 (읽을 시간 조절, WCAG 2.2.1)
- `Pagination` 번호 칸 수를 늘 같게 맞춤 (첫·끝 번호 + 현재 양옆 `delta` 개 + 사이가 비면 …, 칸 수 2×`delta`+5). 페이지를 넘겨도 버튼 자리가 흔들리지 않는다 (MUI · Ant Design 과 같은 방식). `delta` 기본값을 2 에서 1 로 바꿈: `‹ 1 … 5 [6] 7 … 20 ›`. 예전처럼 양옆 2개씩 보이려면 `delta={2}`. 번호 버튼에 aria-label("6 페이지"), … 는 aria-hidden
- `.its-tabs` 탭 버튼이 `.on` 과 함께 `[data-state='active']`(Radix Tabs)도 선택 모양으로 그린다
- `AnchorNav` 항목 글자를 한 단계 줄임. 긴 제목도 덜 넘친다 (`--its-fs-sm` → `--its-fs-xs`, 줄 높이 1.5)

### BREAKING

- `Notice`(`.its-notice`) 바깥 여백을 아래(`margin-bottom: 1rem`)에서 위(`margin-top: 1rem`)로 옮김. 앞 내용(코드·문단) 바로 뒤에 붙는 안내가 띄워지고, 맨 위에 두면 위쪽이 1rem 벌어진다. 예전 간격이 필요한 자리는 `.its-notice { margin: 0 0 1rem; }`(또는 그 자리 클래스)로 되돌린다

## 1.2.0 - 2026-12-01

### Added

- `Modal` `description`(제목 아래 설명 · aria-describedby) · `size`(`md` 기본 · `lg` 34rem 왼쪽 정렬 · `full` 화면 가장자리 1.25rem 만 남김) · 타입 `ModalSize` · 클래스 `.its-modal-description` `.its-modal-lg` `.its-modal-full`
- `ActionMenu` 항목에 `description`(흐린 둘째 줄) · `href`(링크, 다른 사이트면 새 창) · `items`(한 단계 하위 메뉴), `label` 에 요소도 받기 · 구분선 `{ type: separator, key }` · 묶음 제목 `{ type: label, key, label }` · 트리거 바꾸기 `trigger` · 타입 `ActionMenuEntry` `ActionMenuLeafEntry` `ActionMenuSeparator` `ActionMenuLabel`
- `Dropdown` 옵션 묶음. `options` 에 `{ group, options }` 를 섞으면 고를 수 없는 묶음 제목 + 구분선을 그리고 키보드는 제목을 건너뛴다 · 타입 `DropdownGroup` `DropdownItem`
- `StatusBadge` `Chip` `Card` 가 ref 와 나머지 HTML 속성(tabIndex·aria-*·title 등)을 넘긴다. Radix `asChild`·툴팁 기준 요소로 쓸 수 있다. `Card` `as`(`div` · `section` · `article`)
- `AppBrand` 가 ref 를 홈 링크(a)로 넘기고 `linkProps`(aria-disabled·title 등)를 받는다
- `Notice` `role`(`alert` · `status` · `note` · `none`, 기본은 예전과 같음) · `tone="info"`(강조색 옅은 바탕)
- `Tip`. Radix Tooltip 기반 설명 툴팁(`content` ReactNode · `side` · `align` · `delay` · 키보드 포커스·Esc · 화면 가장자리 피하기). 말줄임 전용인 `Tooltip` 에 위치 계산·충돌 처리를 직접 넣는 대신 Radix 에 맡기려고 따로 뒀다 (`Tooltip` 의 기본 동작은 그대로)
- `Tooltip` `content` 에 요소도 받기 · `delay` · 키보드 포커스로도 뜨고 Esc 로 닫힘
- `Pagination` `aria-label` · `disabled`
- `SortableTh` 칸 안에 정렬 버튼(`.its-th-sort-btn`)을 둬 Tab → Enter·Space 로 정렬한다 (칸 어디를 눌러도 정렬되는 건 그대로)
- 차트(광고 인사이트에서 옮김): `MultiChart`(기간별 꺾은선·그룹형 막대·원형 전환, 계열 평균 점선, 기간 칸 툴팁) · `RowBarsChart`(줄마다 비중 share · 크기 compare) · `KpiCard` `KpiSection` `KpiSubValue` `KpiDetailItems` `KpiPlaceholder`(지표 카드, 증감 방향으로 물드는 바탕, `href` 링크 카드) · 도우미 `useElementWidth` `niceMax` `axisLabel` `measureSvgText`. 광고 데이터에 묶인 부분(화면 이동 ViewId·견적 문구)은 빼고 `href`·`tip` 으로 바꿈
- 검색 창(광고 인사이트에서 옮김): `SearchDialog`(Radix Dialog, 위쪽에 뜨는 카드 · 입력칸에서 ↓ ↑ 로 결과 줄 이동 · `scope` 단계 선택 줄 · `aside` 최근 검색어 칸 · `footer`) · `SearchHint` `SearchSummary` `SearchResults` `SearchGroup` `SearchGroupAction` `SearchItem` `SearchItemAction` `SearchMore` · 단축키 `useSearchHotkey`(Ctrl·⌘+K) · 최근 검색어 `useRecentSearches`(localStorage) · 클래스 `.its-search-dialog*`. 광고 데이터 검색·단계 목록은 빼고 결과는 children 으로 받음

### Changed

- `TipHost` 가 차트 기간 칸(`.its-chart-slice`) 위에서는 툴팁을 숨기지 않는다 (MultiChart 가 같은 자리를 직접 채운다)
- `Modal` 을 Radix Dialog 로 다시 만듦. 포털로 body 끝에 그리고, 포커스를 창 안에 가두고, 닫으면 연 버튼으로 포커스를 돌려준다. props·클래스(`.its-modal-backdrop` > `.its-card.its-modal`)·가운데 모양은 같다 (카드는 바탕 안에 그대로 둔다). 제목 h2 에 `.its-modal-title` 클래스
- `ActionMenu` 를 Radix DropdownMenu 로 다시 만듦. ↑↓·Home·End 이동, 화면 가장자리 피하기. 메뉴(`.its-action-menu-pop`)는 body 끝(포털)에 그리고 스크롤해도 버튼을 따라간다(예전엔 닫힘). props·클래스·confirmLabel 두 번 누르기는 같다. `item.onSelect` 는 링크·하위 메뉴 항목을 위해 생략할 수 있게 됨
- `Dropdown` 을 Modal·ConfirmDialog 같은 Radix 창 안에서 열고 Esc 를 누르면 목록만 닫힌다 (창은 열린 채)
- `Avatar` 사진을 불러오지 못하면 이니셜로 바꿔 그린다
- 카드 안 제목·문단 규칙(`.its-card h3` · `.its-card p`)과 창 안 `h2`·`p` 규칙을 `:where()` 로 감싸 우선순위를 태그 하나(0,0,1)로 낮춤. 카드·창 안에 넣은 쓰는 쪽 마크업의 클래스 규칙(`.foo__title { margin: 0 }`)이 이긴다. 광고 인사이트가 카드 안 중첩 h3·p 에 이 모양을 쓰므로 범위(모든 자손)는 그대로 두고 우선순위만 낮췄다. 쓰는 쪽에 `p { … }` 같은 태그 규칙이 its-ui 뒤에 있으면 이제 그쪽이 이긴다

## 1.1.0 - 2026-12-01

### Added

- 설치 한 줄로 끝난다: 컴포넌트를 import 하면 스타일(`style.css`)과 Pretendard 글꼴이 같이 들어온다. `import '@its-mkt/its-ui/style.css'` 와 `index.html` 글꼴 링크가 없어도 된다 (이미 써 둔 import 는 그대로 둬도 된다)

### Changed

- `lucide-react` 를 peerDependencies 에서 dependencies 로. `yarn add @its-mkt/its-ui` 만으로 아이콘까지 설치된다

## 1.0.1 - 2026-12-01

### Changed

- 공개 npm(npmjs.com)에 올린다. 토큰·`.npmrc` 없이 `yarn add @its-mkt/its-ui` 한 줄로 받는다 (1.0.0 은 GitHub Packages 에만 있다. 1.0.0 을 그쪽에서 받았다면 프로젝트 `.npmrc` 의 `@its-mkt:registry=…` 줄을 지우고 다시 설치한다)

## 1.0.0 - 2026-12-01

첫 버전. 광고 인사이트의 디자인 규칙·공용 컴포넌트를 옮기고, 없던 범용 UI 는 Radix UI 를 바탕으로 더했다. 아래 Changed·Removed 는 광고 인사이트 원본과 달라진 점이다.

### Added

- 아이콘: `Icon`(크기 xs·sm·md·lg 토큰 · 색은 글자색 · label 이 없으면 스크린 리더에서 숨김) · 뜻 이름 공용 세트 `icons`(close·add·delete·warning·error·external 등 56개. 사내 프로젝트에서 쓰던 lucide 아이콘) · 토큰 `--its-icon-xs`~`--its-icon-lg` · 클래스 `.its-icon` `.its-icon-{size}`
- 아이콘을 이름 글자로. `<Icon name="delete" />`, `Button` · `ActionMenu` · `NavItem` · `AppBrand` 의 `icon` 에 `"add"` 처럼 세트 이름을 바로 넣는다 (lucide 아이콘도 그대로 받음) · 타입 `IconRef`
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

- 기본 버튼(`.its-btn`)에 `--its-line2` 테두리. 카드·흰 바탕 위에서 글자만 떠 보이던 문제. 강조 버튼은 강조색 테두리, 마우스를 올리면 강조색 테두리. 테두리 없는 모양이 필요하면 쓰는 쪽에서 `border-color: transparent` 로 덮는다
- 사이드바 묶음 제목(`.its-nav-section-title`) 글자색을 `--its-sub`→`--its-ink` 로. 항목보다 한 단계 진하게 해 묶음을 먼저 찾게 한다
- 컴포넌트 안 아이콘을 공용 세트 `icons` 로 가져온다. 모양은 같음 (경고 삼각형은 `icons.warning`)
- `AppBrand` 워드마크와 버전(meta)을 한 묶음(`.its-app-brand-text`)으로 감싸고 심볼과의 간격을 1rem 으로 넓힘. 홈 링크는 `.its-app-brand-link`(워드마크)로 옮기고 누르는 영역은 심볼까지 덮음. `.its-app-brand-home` 은 이제 링크가 아닌 묶음
- `AppSidebar` 스크롤바를 얇고 옅게 바꿈. 마우스를 올리면 진해지고, 자리를 미리 잡아 내용이 밀리지 않음. 같은 모양을 쓰는 Sass mixin `thin-scrollbar` 추가
- 클래스는 모두 `its-` 접두사 + 줄임말 없는 이름. `.btn`→`.its-btn` `.tt`→`.its-tooltip` `.dd`→`.its-dropdown` 등. 키프레임도 `its-`(`btn-spin`→`its-btn-spin`), `TipHost` 의 id 는 `its-tip`. 광고 인사이트처럼 옛 이름으로 덮어쓰던 CSS 는 문서 사이트 Design Rules 의 대응표대로 바꾼다 (DOM 구조·모양은 같음)
- CSS 변수는 모두 `--its-` 접두사. `var(--acc)`→`var(--its-acc)` `--th`→`--its-th` 등. 옮겨 오는 쪽은 `var(--` 를 `var(--its-` 로 바꾼다
- 전역 태그 규칙(body·table·code·ul 등)을 `:where()` 로 감쌌다. 쓰는 쪽 태그 규칙이 늘 이긴다
- 다크 `--its-acc` 를 `#4a74dc`→`#4169d4` 로 (강조 버튼 흰 글자 대비 4.35→5.0:1). 강조색 글자(선택된 탭·링크 등)는 `--its-acctx` 로 다크에서 6.4:1
- 체크박스·라디오·스위치 테두리를 `--its-line3` 으로 (1.5→3.3:1, 선택 전에도 모양이 보인다)
- Modal 겹침 순서 20→50, Popover·ActionMenu 40→60. ConfirmDialog 안에서 연 Popover 가 창 뒤에 숨던 문제. 쓰는 쪽 헤더 z-index 가 50 이상이면 낮춘다
- Toast·Notice 성공 상태는 `--its-okbg`·`--its-okink` 를 쓴다 (값은 네이버 초록과 같음)
- `DatePicker` 는 원본의 ✕·[오늘] 버튼 대신 왼쪽 빠른 기간 목록 `presets`(기본 전체 기간·오늘·최근 7일·최근 30일, `DEFAULT_DATE_PRESETS`)에서 고르고 [적용] 으로 확정한다. 휴대폰 폭에서는 달력 위 칩 줄
- `Th`·`SortableTh` 머리글 설명은 광고 인사이트의 설명 사전을 자동으로 찾지 않고 `tip` prop 으로만 받는다
- 공용 툴팁(`Layout/Tooltip`)은 `TipHost` 로 이름을 바꾸고, 글자를 innerHTML 대신 textContent 로 넣는다
- `Dropdown` 의 덧붙은 클래스 `btn-dd-trigger` 는 없다 (`.its-dropdown-trigger` 를 쓴다)
- 스크린 리더 이름은 HTML 과 같은 `aria-label` · `aria-labelledby` 로 받는다. `Dropdown` `ActionMenu` `RadioGroup` 의 `ariaLabel` · `labelledBy` 는 계속 받지만 쓰지 않을 이름(deprecated)
- 이름을 풀어 썼다 (옛 이름도 받음): `SegmentedControl` `mini` → `size="sm"`, `SkelBar` `w` `h` → `width` `height`, `EmptyState` `subMessage` → `description`
- 광고 인사이트 전용 값 이름을 일반 이름으로 (옛 이름도 받음): `StatusBadge` `level` 은 `ok` `warn` `error` `neutral` (`chk`·`err` → warn, `man`·`info` → neutral, `error` 는 새 빨간 단계), 클래스 `.its-status.chk`·`.man` → `.warn`·`.neutral`. `Chip` `tone` 은 `default` `accent` (`n`·`g`·`it` → default, `s` → accent, 이제 생략 가능), 클래스 `.its-chip.s` → `.accent`
- 광고 인사이트 전용 기본값을 뺐다: `EmptyState` 기본 문구 "취합된 데이터가 없습니다." → "데이터가 없습니다.", `ShowMoreButton` `noun` 기본 "카테고리" → 없음 (필요하면 `noun="카테고리"`)
- `ButtonLink` 는 다른 사이트 주소(http·https)일 때만 새 탭으로 연다 (원본은 늘 새 탭), `Card` `name` 은 없어도 된다
- 접근성: `SegmentedControl` 고른 버튼에 `aria-pressed`, 묶음에 `role="group"` · `Avatar` 에 이름(`aria-label`·`title`) · `Progress` 이름이 글자가 아닌 요소여도 막대에 이어진다

### Removed

- 광고 전용이라 넣지 않음: `AdApiSource`, `ChartTableToggle`·`CardChartTableTabs`, `SkeletonView`·`SkelKpi`, 표 펼침 줄(`TreeParentRow` 등)
- 서비스 전용 토큰은 넣지 않음. 매체 색 `--c-*` 는 `--its-chart-1~8` 로 옮겼고, `--grp-*` `--col-*` `--c-g2` `--c-n2` `--star` `--hdr-btn` `--sh` 는 없다. 계속 쓰는 서비스는 자기 스타일에 별칭을 둔다. `--c-g: var(--its-chart-1)` 처럼 g · n · m · ka · it · pink · etc · rest 순서로 1~8 (`--grp-*`·`--col-*` 등은 광고 인사이트 `_tokens.scss` 값을 그대로 옮겨 적는다)
