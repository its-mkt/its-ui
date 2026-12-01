# its-ui

아이티스 사내 React 컴포넌트 라이브러리. **아이티스 광고 인사이트**의 디자인 규칙(토큰·각진 모서리·조작부 크기)과 공용 컴포넌트를 다른 서비스에서도 쓰도록 묶었고, 광고 인사이트에 없던 범용 UI는 **Radix UI** 위에 같은 디자인을 입혀 더했다.

- 문서 사이트: https://its.itket.com/its-ui/ (its-mkt 계정 Pages 도메인) (로컬: `yarn dev` → http://localhost:5000)
- 패키지: https://github.com/users/its-mkt/packages/npm/package/its-ui (버전 목록·설치 명령)
- React 전용 (React 18 이상)

## 설치

**GitHub Packages**(its-mkt 계정)에 올린다 — npmjs.com 에는 올리지 않는다. 받을 때 GitHub 계정의 `read:packages` 토큰(classic)이 필요하다.

```ini
# 쓰는 프로젝트의 .npmrc (커밋해도 됨)
@its-mkt:registry=https://npm.pkg.github.com
# 내 PC 의 ~/.npmrc (토큰은 커밋하지 않는다)
//npm.pkg.github.com/:_authToken=ghp_내토큰
```

```bash
yarn add @its-mkt/its-ui --tilde   # 버전 범위를 ~ 로 (수정 버전만 자동)
yarn add react react-dom lucide-react   # 쓰는 프로젝트에 없으면
```

버전 범위는 `^` 대신 `~` 로 둔다 — 2.0.0 없이 1.n.n 으로만 올려서 minor 에 하위호환을 깨는 변경이 들어갈 수 있다. minor 는 CHANGELOG 의 BREAKING 을 보고 직접 올린다.

```tsx
// main.tsx
import '@its-mkt/its-ui/style.css';

// App.tsx
import { Button, Card, ToastHost, TipHost, showToast } from '@its-mkt/its-ui';

<Card name="demo" title="예시">
  <Button variant="primary" onClick={() => showToast('저장했습니다.')}>저장</Button>
</Card>
<ToastHost />  {/* 앱에 한 번 */}
<TipHost />    {/* data-tip 툴팁 자리, 앱에 한 번 */}
```

글꼴은 Pretendard 를 쓴다 (`index.html` 에 CDN 링크 — 문서 사이트 「시작하기」 참고).
SCSS 믹스인(반응형 기준 폭·터치 영역)은 `@use '@its-mkt/its-ui/scss/mixins';`.

## 들어 있는 것

묶음은 문서 사이트 사이드바와 같다. 출처: **광고 인사이트** = 원본에서 옮김 · **Radix** = Radix UI 기반 신규 · **신규** = 새로 만듦

| 묶음 | 컴포넌트 | 출처 |
|---|---|---|
| App Shell | AppShell · AppHeader · AppBrand · AppSidebar · NavSection · NavItem · HeaderNav · useAppShell | 신규 |
| Layout | Card | 광고 인사이트 |
| Layout | Accordion · Separator | Radix |
| Navigation | TabBar/TabButton · Pagination | 광고 인사이트 |
| Navigation | AnchorNav | 신규 |
| Buttons | Button · ButtonLink · ExtLink · MoreButton · ShowMoreButton | 광고 인사이트 |
| Buttons | CopyButton | 신규 |
| Forms | TextInput · Dropdown · SegmentedControl · MonthPicker · DatePicker | 광고 인사이트 |
| Forms | Field · Textarea · Checkbox · RadioGroup · Switch | Radix |
| Overlay | Modal · Tooltip · TipHost · ActionMenu | 광고 인사이트 |
| Overlay | ConfirmDialog · Popover | Radix |
| Data Display | StatusBadge · Chip · Avatar · Legend/LegendItem/CompareLegend · 표(Th · SortableTh · SortIcon · NumTd · TotalRow · EmptyRow) | 광고 인사이트 |
| Data Display | Delta | 신규 |
| Feedback | Notice · showToast/ToastHost · EmptyState · Skel 계열 | 광고 인사이트 |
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
