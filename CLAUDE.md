# its-ui 프로젝트 규칙

its-ui - 아이티스 디자인 시스템. 사내 React 컴포넌트 라이브러리이며, 부를 때는 이 이름을 쓴다. 원본 디자인은 광고 인사이트(`C:\0.Project\ad-insight`, its-mkt/ad-insight).

## 구조

- `src/components/` 컴포넌트 (파일 하나에 관련 컴포넌트 묶음) · `src/hooks/` · `src/utils/`
- `src/styles/` — `_tokens`(색 변수) → `_base`(전역: body·표) → `_components`(광고 인사이트에서 가져온 규칙) → `_ui`(신규·흩어져 있던 규칙 모음) 순서, 진입 `index.scss`
- `src/index.ts` — 공개 API. 새 컴포넌트는 여기 내보내기에 꼭 추가한다
- `docs/` — 문서 사이트 (`components.tsx` 컴포넌트별 예시·props 표, `guide.tsx` 안내)
- `build/hoverMedia.ts` — `:hover` 를 마우스 기기 미디어 쿼리로 옮기는 postcss 플러그인 (라이브러리·문서 공통)
- `build/iconMap.mjs` — 아이콘 대응표 `docs/iconMap.ts` 를 만드는 스크립트 (`yarn icon-map`, 옆 폴더 ad-insight·analytics·pagefy 를 훑는다)

## 컴포넌트 규칙

1. **클래스는 모두 `its-` 접두사 + 줄임말 없는 컴포넌트 이름** (`.its-btn`, `.its-tooltip`, `.its-dropdown`, `.its-check` …, 사용자 지시 2026-12-01).
   부품은 하이픈으로 잇고(`.its-dropdown-menu`), 상태 수식 클래스(`.on` `.acc` `.ok` `.disabled` …)는 짧게 두되 늘 `its-` 클래스와 함께만 쓴다. 키프레임도 `its-` 로 시작한다
2. **광고 인사이트에서 가져온 컴포넌트는 DOM 구조·모양을 원본과 같게 둔다.** 클래스 이름만 다르고, 옛 이름↔새 이름은 `docs/classMap.ts` 대응표로 관리한다
   (광고 인사이트가 이 패키지로 옮겨 올 때 이 표대로 바꾼다). 원본을 고치면 이쪽도 맞추고, 클래스를 새로 만들거나 바꾸면 대응표도 고친다.
   아이콘도 같다: 컴포넌트 안 아이콘은 공용 세트 `icons`(`src/components/Icon.tsx`)에 있으면 `icons.*` 로 쓰고, 세트를 바꾸면 lucide↔`icons` 대응표 `docs/iconMap.ts` 도 `yarn icon-map` 으로 다시 만든다 (손으로 고치지 않음, 사용자 지시 2026-12-01)
3. **새로 만드는 컴포넌트**의 범용 UI 는 **Radix UI(`radix-ui` 패키지)** 를 바탕으로 만든다 (사용자 지시 2026-12-01).
   동작·접근성은 Radix 에 맡기고, 모양은 토큰으로 입힌다: 각진 모서리 · `--line`/`--line2` 테두리 · `--acc` 강조 · 조작부 높이 2rem
4. props 마다 한 줄 JSDoc(한국어). 문서 사이트(`docs/components.tsx`)에 예시·props 표·"이럴 때 씁니다"를 함께 추가한다.
   문서 항목의 `group` 은 `docs/App.tsx` 의 `GROUP_ORDER` 에 있는 분류 중 하나로 정하고, `README.md` 「들어 있는 것」 표의 같은 분류 줄에도 추가한다 (분류를 새로 만들거나 바꾸면 세 곳을 함께 고친다)
5. 공용 패키지에는 **표현만** 넣는다. 특정 서비스의 데이터·문구·API 에 묶인 것(광고 매체·견적·KPI 계산 등)은 넣지 않는다
6. 색·크기는 숫자 대신 토큰(`var(--its-…)`). CSS 변수도 모두 `--its-` 로 시작한다 (사용자 지시 2026-12-01). 전역 태그 규칙은 `:where()` 로 감싼다.
   미디어 쿼리는 `mixins.down/up/between/mobile`, 터치 버튼은 `mixins.touch-target`
7. 애니메이션은 `prefers-reduced-motion` 에서 끈다
8. React 는 peerDependencies, lucide-react·radix-ui 는 dependencies (설치 한 줄로 끝나게, 1.1.0~). 번들에는 넣지 않는다 (`vite.config.ts` external). dist/index.js 첫 줄이 `import './style.css'` 라 쓰는 쪽은 스타일을 따로 부르지 않는다 (글꼴 Pretendard 도 style.css 의 @import)

## 문구

- 사람이 읽는 글(문서 사이트 `docs/`·`CHANGELOG.md`·`README.md`·화면 문구)에는 긴 줄표 `—` 를 쓰지 않는다 (사용자 지시 2026-12-03).
  마침표로 문장을 나누거나, 이름 뒤 설명은 쌍점(`각진 모서리: …`), 덧붙임은 괄호(`줄 메뉴 (수정·삭제)`)로 쓴다. 꼭 이어야 하면 일반 하이픈 `-` 를 쓴다 (예: CHANGELOG 머리 줄 `## 1.2.0 - 2026-12-01`)

## 버전·배포

- 버전은 `package.json` version, `1.n.n` 으로만 관리한다 (사용자 지시 2026-12-01)
  - 첫 배포는 `1.0.0` (2026-12-01). 그 뒤로는 사용자가 요청하기 전에는 **2.0.0 으로 올리지 않는다**
  - 하위호환을 깨는 변경이나 기능 추가(`BREAKING` · `Added` · `Removed`)는 **minor** (1.0.0 → 1.1.0), 버그 수정·하위호환되는 수정(`Fixed` · `Changed`)만 있으면 **patch** (1.1.0 → 1.1.1)
  - 하위호환을 깨면 CHANGELOG `BREAKING` 에 **마이그레이션 방법**을 적는다 (major 를 안 올리므로 쓰는 쪽은 minor 를 올릴 때 BREAKING 을 확인해야 한다)
- 패키지(src/)를 바꿀 때마다 `CHANGELOG.md` 맨 위 `## Unreleased` 에 한 줄씩 적고, 릴리즈할 때 `## 1.1.0 - 날짜` 처럼 바꾸고 `package.json` version 도 맞춘다.
  문서 사이트 Changelog 페이지가 이 파일을 그대로 읽으므로 형식(`## 버전 - 날짜` · `### Added/Changed/Fixed/Removed/BREAKING` · `- 한 줄`)을 지킨다. 문서 사이트만 바꾼 건 적지 않는다
- 패키지 이름은 `@its-mkt/its-ui`, **공개 npm(npmjs.com)** 에 올린다 (사용자 결정 2026-12-01 — 다른 PC 에서 토큰 없이 설치만으로 쓰게. 1.0.0 은 GitHub Packages 에만 있고 1.0.1 부터 npm)
- 릴리즈 = CHANGELOG `## 버전 - 날짜` · package.json version 을 맞춰 main 에 반영 → `v{version}` 태그 push → `.github/workflows/publish.yml` 이 태그·version·CHANGELOG 를 확인하고 빌드해 npm 에 올린다 (Secret `NPM_TOKEN` 필요, provenance 표시) (한 번 올린 버전은 바꿀 수 없다 — 고치려면 다음 patch)
- 쓰는 쪽: `yarn add @its-mkt/its-ui` 한 줄 (토큰·.npmrc·style.css import·글꼴 링크 모두 없음, 사용자 결정 2026-12-01). 공개 npm 은 72시간이 지나면 올린 버전을 지울 수 없으니 비밀값이 섞이지 않게 확인하고 올린다. 1.n.n 정책상 minor 에 BREAKING 이 들어갈 수 있어 올리기 전에 CHANGELOG 확인을 안내한다
- 문서 사이트는 main 에 push 되면 GitHub Actions(`.github/workflows/docs.yml`)가 Pages 로 올린다
- 개발 서버 포트 5000 (사용자 지정 2026-12-01, 전역 포트 규칙 표)

## 확인

- `yarn typecheck` · `yarn build` · `yarn build:docs` 통과
- 문서 사이트에서 라이트·다크·휴대폰 폭(390px)으로 실제 화면 확인
