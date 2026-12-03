# its-ui - 아이티스 디자인 시스템

아이티스 사내 디자인 시스템이자 React 컴포넌트 라이브러리. **아이티스 광고 인사이트**의 디자인 규칙(토큰·각진 모서리·조작부 크기)과 공용 컴포넌트를 다른 서비스에서도 쓰도록 묶었고, 광고 인사이트에 없던 범용 UI는 **Radix UI** 위에 같은 디자인을 입혀 더했다.

- 문서 사이트: https://its.itket.com/its-ui/ (its-mkt 계정 Pages 도메인) (로컬: `yarn dev` → http://localhost:5000)
- 패키지: https://www.npmjs.com/package/@its-mkt/its-ui (공개 npm, 토큰 없이 설치)
- React 전용 (React 18 이상)
- 라이선스: **사내 전용** ([LICENSE](./LICENSE)). 설치 편의를 위해 공개 npm 에 있지만 아이티스 서비스에서만 쓴다

## 설치

공개 npm(npmjs.com)에 올린다. 설치는 한 줄이고, 토큰·`.npmrc`·style.css import·글꼴 링크가 필요 없다 (컴포넌트를 import 하면 스타일과 Pretendard 글꼴이 같이 들어오고, lucide-react 도 함께 설치된다).

```bash
yarn add @its-mkt/its-ui
```

```tsx
import { Button, Card, ToastHost, TipHost, showToast } from '@its-mkt/its-ui';

<Card name="demo" title="예시">
  <Button variant="primary" onClick={() => showToast('저장했습니다.')}>저장</Button>
</Card>
<ToastHost />  {/* 앱에 한 번 */}
<TipHost />    {/* data-tip 툴팁 자리, 앱에 한 번 */}
```

2.0.0 없이 1.n.n 으로만 올려서 minor 에 하위호환을 깨는 변경이 들어갈 수 있다. 올리기 전에 CHANGELOG 의 BREAKING 을 본다.
SCSS 믹스인(반응형 기준 폭·터치 영역)은 `@use '@its-mkt/its-ui/scss/mixins';`.

### HTML · JS 에서 쓰기 (React 없이)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@its-mkt/its-ui@1.2.0/dist/style.css">

<button class="its-btn acc">저장</button>
<span class="its-status ok">정상</span>
```

CDN CSS 한 줄 + 클래스로 모양만 있는 컴포넌트(버튼·카드·뱃지·표·입력칸 등)와 토큰을 쓴다. 동작(열고 닫기 등)은 페이지 JS 로 붙인다. 문서 사이트 「Getting Started」 참고.

| 환경 | 쓰는 방법 | 쓸 수 있는 것 |
|---|---|---|
| React 18 이상 (Vite·Next.js 등) | `yarn add @its-mkt/its-ui` | 모든 컴포넌트·훅·토큰 |
| HTML·JS (정적 페이지·jQuery·고도몰 스킨) | CDN CSS + 클래스 | 모양 컴포넌트·토큰 |

브라우저: Chrome 111 · Safari 16.4 · Firefox 121 이상 (`color-mix()`·`:has()` 사용).

## 들어 있는 것

묶음은 문서 사이트 사이드바와 같다. 출처: **광고 인사이트** = 원본에서 옮김 · **Radix** = Radix UI 기반 신규 · **신규** = 새로 만듦

| 묶음 | 컴포넌트 | 출처 |
|---|---|---|
| App Shell | AppShell · AppHeader · AppBrand · AppSidebar · NavSection · NavItem · HeaderNav · useAppShell | 신규 |
| Layout | Card | 광고 인사이트 |
| Layout | Accordion · Collapsible · Separator | Radix |
| Navigation | TabBar/TabButton · Pagination | 광고 인사이트 |
| Navigation | AnchorNav | 신규 |
| Navigation | Tabs | Radix |
| Buttons | Button · ButtonLink · ExtLink · MoreButton · ShowMoreButton | 광고 인사이트 |
| Buttons | CopyButton | 신규 |
| Buttons | Toggle | Radix |
| Forms | TextInput · Dropdown · SegmentedControl · MonthPicker · DatePicker · LoginForm/LoginError/LoginIcon · SaveBar | 광고 인사이트 |
| Forms | Field · Textarea · Checkbox · RadioGroup · Switch · Slider | Radix |
| Forms | FileDrop | pagefy |
| Forms | NumberInput | 신규 |
| Overlay | Modal · Tooltip · TipHost · ActionMenu · SearchDialog | 광고 인사이트 |
| Overlay | ConfirmDialog · Popover · Tip | Radix |
| Data Display | StatusBadge · Chip · Avatar · 표(Th · SortableTh · SortIcon · NumTd · TotalRow · EmptyRow · TableFootnote · GroupAccordionRow · GroupChildRow · IconLabel) | 광고 인사이트 |
| Data Display | Delta | 신규 |
| Charts | MultiChart · RowBarsChart · RankBars · BarSeriesChart · KpiCard/KpiSection · Legend/LegendItem/CompareLegend | 광고 인사이트 |
| Feedback | Notice · showToast/ToastHost · EmptyState · Skel 계열 · LiveStatus | 광고 인사이트 |
| Feedback | Progress | Radix |
| Feedback | Spinner | 신규 |
| Typography & Icons | Muted · PendingTag | 광고 인사이트 |
| Typography & Icons | Text · Heading · Code · Kbd · Icon/icons | 신규 |
| 훅·유틸 | useSort · useDismiss · fmt | 광고 인사이트 |
| 훅·유틸 | 날짜 도우미(ym · prevM · nextM · addDays · rangeLabel 등) | 광고 인사이트 + 신규 |

광고 데이터에 묶인 컴포넌트(KPI·인사이트·견적·카테고리 필터 등)는 넣지 않는다. 대시보드용 중 남은 것(KpiCard·PeriodNav 등)은 2단계에서 다룬다.

## 개발

```bash
yarn            # 의존성 설치
yarn dev        # 문서 사이트 http://localhost:5000
yarn typecheck  # 타입 검사
yarn build      # dist/ (index.js · style.css · types)
yarn build:docs # docs-dist/ (GitHub Pages)
```

규칙은 [CLAUDE.md](./CLAUDE.md), 버전별 변경은 [CHANGELOG.md](./CHANGELOG.md).
