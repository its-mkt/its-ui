import React, { useEffect, useState } from 'react';
import { Card, ExtLink, Muted, Notice } from '../src';
import { CodeBlock, type DocEntry } from './lib';
import { Changelog } from './changelog';
import { HtmlGuide } from './htmlGuide';
import { CLASS_MAP } from './classMap';

const INSTALL = `
yarn add @its-mkt/its-ui
# npm 이면: npm install @its-mkt/its-ui
`;

const SETUP = `
// App.tsx — 토스트·표 머리글 설명 자리는 앱에 한 번만 둔다 (쓸 때만)
import { ToastHost, TipHost } from '@its-mkt/its-ui';

export function App() {
  return (
    <>
      {/* …화면… */}
      <ToastHost />
      <TipHost />
    </>
  );
}
`;

const USE = `
import { Button, Card, StatusBadge } from '@its-mkt/its-ui';

<Card name="sync" title="데이터 연결" subtitle="(어제 기준)">
  <StatusBadge level="ok">정상</StatusBadge>
  <Button icon="refresh" onClick={sync}>다시 받기</Button>
</Card>
`;

const SCSS = `
// 쓰는 프로젝트의 SCSS 에서 반응형 기준 폭·터치 영역 믹스인을 같이 쓴다
@use '@its-mkt/its-ui/scss/mixins';

.my-panel {
  padding: 2rem;
  @include mixins.down(md) { padding: 1rem; }   // 768px 이하
  @include mixins.mobile { padding: 0.75rem; }  // 휴대폰 배치
}
`;

const UPDATE = `
# 몇 버전 뒤처졌는지 보기
yarn outdated @its-mkt/its-ui

# 최신으로 올리기 — Changelog 의 BREAKING 을 확인한 뒤
yarn upgrade @its-mkt/its-ui --latest
`;

const GettingStarted: React.FC = () => (
  <>
    <p className="doc-lead">
      its-ui 는 <b>아이티스 디자인 시스템</b>입니다. <b>아이티스 광고 인사이트</b>의 디자인 규칙(색·글자·간격·각진 모서리)과 공용 컴포넌트를 다른 React 서비스에서도
      쓸 수 있게 묶은 라이브러리입니다. 광고 인사이트에 없던 범용 UI 는 <b>Radix UI</b> 의 동작(키보드 조작·접근성) 위에 같은 디자인을
      입혀 더했습니다.
    </p>
    <Card name="doc-step" title="사용할 수 있는 환경" tableWrap>
      <table>
        <thead>
          <tr>
            <th>환경</th>
            <th>쓰는 방법</th>
            <th>쓸 수 있는 것</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <b>React</b> 18 이상
              <br />
              <Muted small>Vite · Next.js 등 번들러</Muted>
            </td>
            <td>
              <code>yarn add @its-mkt/its-ui</code> (아래 1~2)
            </td>
            <td>모든 컴포넌트 · 훅 · 토큰</td>
          </tr>
          <tr>
            <td>
              <b>HTML · JS</b>
              <br />
              <Muted small>정적 페이지 · jQuery · 고도몰 스킨</Muted>
            </td>
            <td>
              CDN CSS 한 줄 + 클래스 (<a href="#/html">HTML &amp; JS</a>)
            </td>
            <td>모양만 있는 컴포넌트(버튼·카드·뱃지·표·입력칸 등) · 토큰. 동작은 페이지 JS 로</td>
          </tr>
        </tbody>
      </table>
      <Muted as="p">
        브라우저: 최근 2년 안의 Chrome · Edge · Safari · Firefox (CSS <code>color-mix()</code> · <code>:has()</code> 를 씁니다 — Chrome 111 ·
        Safari 16.4 · Firefox 121 이상). IE 는 지원하지 않습니다.
      </Muted>
    </Card>
    <Card name="doc-step" title="1. 설치 (React)">
      <CodeBlock code={INSTALL} />
      <Muted as="p">
        이 한 줄이면 끝입니다 — 토큰·.npmrc 설정, style.css import, 글꼴 링크가 모두 필요 없습니다. 컴포넌트를 import 하면 스타일과 글꼴
        (Pretendard)이 같이 들어오고, 아이콘(lucide-react)도 함께 설치됩니다. React 프로젝트(React 18 이상)면 됩니다. 버전 목록은{' '}
        <ExtLink href="https://www.npmjs.com/package/@its-mkt/its-ui">npm 패키지 페이지</ExtLink> 에서 봅니다.
      </Muted>
    </Card>
    <Card name="doc-step" title="2. 사용 (React)">
      <CodeBlock code={USE} />
      <Notice tone="warn">
        자동으로 들어오는 스타일에는 body 글꼴·표(table) 기본 모양 같은 전역 스타일도 들어 있습니다. 우선순위를 0(<code>:where()</code>)으로 두어 쓰는
        쪽 CSS 가 언제나 이기지만, 덮지 않은 부분은 바뀌므로 다른 디자인 시스템을 쓰는 화면과 한 페이지에서 섞지 마세요.
      </Notice>
    </Card>
    <Card name="doc-step" title="토스트·표 머리글 설명을 쓸 때">
      <CodeBlock code={SETUP} />
    </Card>
    <Card name="doc-step" title="SCSS 믹스인 (선택)">
      <CodeBlock code={SCSS} />
    </Card>
    <Card name="doc-step" title="버전 올리기">
      <CodeBlock code={UPDATE} />
      <Muted as="p">
        its-ui 는 2.0.0 없이 1.n.n 으로만 올리므로, 하위호환을 깨는 변경도 minor(1.1 → 1.2)에 들어갈 수 있습니다. 올리기 전에{' '}
        <a href="#/changelog">Changelog</a> 의 BREAKING 항목을 확인하세요. 수정 버전만 자동으로 받고 싶으면 package.json 의 범위를 <code>~1.1.0</code> 처럼 <code>~</code> 로 둡니다.
      </Muted>
    </Card>
    <Card name="doc-step" title="저장소">
      <Muted as="p">
        소스 코드·이슈는 <ExtLink href="https://github.com/its-mkt/its-ui">GitHub 저장소</ExtLink>, 올라간 버전 목록은{' '}
        <ExtLink href="https://www.npmjs.com/package/@its-mkt/its-ui">npm 패키지 페이지</ExtLink> 에서 봅니다.
      </Muted>
    </Card>
  </>
);

type Token = [name: string, desc: string];
const TOKEN_GROUPS: { title: string; note?: string; tokens: Token[] }[] = [
  {
    title: '바탕·글자·선',
    tokens: [
      ['--its-bg', '화면 바탕'],
      ['--its-card', '카드·입력칸 바탕'],
      ['--its-side', '사이드바 (다크에서 카드보다 어둡게)'],
      ['--its-ink', '본문 글자'],
      ['--its-ink2', '보조 제목·표 머리글'],
      ['--its-sub', '흐린 설명 글자'],
      ['--its-line', '구분선·표 줄 (장식)'],
      ['--its-line2', '입력칸·드롭다운 테두리'],
      ['--its-line3', '체크박스·라디오·스위치 테두리 (대비 3:1)'],
    ],
  },
  {
    title: '강조',
    note: '바탕·테두리에는 --its-acc, 글자에는 --its-acctx 를 씁니다. 다크에서 --its-acc 를 글자로 쓰면 대비가 모자랍니다.',
    tokens: [
      ['--its-acc', '포인트 인디고 — 주요 버튼 바탕·선택 테두리·초점 링'],
      ['--its-acctx', '강조색 글자 — 선택된 탭·링크'],
      ['--its-on-acc', '강조 바탕 위 글자·아이콘'],
      ['--its-accbg', '강조 옅은 바탕 — 호버·합계 줄'],
      ['--its-accink', '강조 옅은 바탕 위 글자'],
    ],
  },
  {
    title: '상태',
    tokens: [
      ['--its-ok', '성공·정상'],
      ['--its-okbg', '성공 바탕'],
      ['--its-okink', '성공 바탕 위 글자'],
      ['--its-warn', '주의 글자'],
      ['--its-warnbg', '주의 바탕'],
      ['--its-err', '오류·삭제'],
      ['--its-errbg', '오류 바탕'],
      ['--its-up', '증가 ▲ (빨강)'],
      ['--its-down', '감소 ▼ (파랑)'],
    ],
  },
  {
    title: '차트 색',
    note: '차트·범례에서 계열을 나눌 때만 씁니다. 버튼·안내 색으로 쓰지 않습니다. 서비스마다 계열의 뜻(매체 등)은 쓰는 쪽에서 별칭으로 붙입니다.',
    tokens: [
      ['--its-chart-1', '1번 계열'],
      ['--its-chart-2', '2번 계열'],
      ['--its-chart-3', '3번 계열'],
      ['--its-chart-4', '4번 계열'],
      ['--its-chart-5', '5번 계열'],
      ['--its-chart-6', '6번 계열'],
      ['--its-chart-7', '7번 계열'],
      ['--its-chart-8', '나머지·기타'],
      ['--its-bar', '기간 비교 — 이번 기간'],
      ['--its-bar2', '기간 비교 — 비교 기간'],
    ],
  },
];

/** 지금 테마에서 계산된 변수 값 */
const useTokenValues = (names: string[], themeKey: string) => {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    setValues(Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim()])));
    // themeKey 가 바뀌면 다시 읽는다
  }, [themeKey]); // eslint-disable-line react-hooks/exhaustive-deps
  return values;
};

const Tokens: React.FC<{ themeKey: string }> = ({ themeKey }) => {
  const all = TOKEN_GROUPS.flatMap((g) => g.tokens.map(([n]) => n));
  const values = useTokenValues(all, themeKey);
  return (
    <>
      <p className="doc-lead">
        모든 색은 CSS 변수로 씁니다. 라이트·다크 값이 함께 정의돼 있어 <code>{'<html data-theme="dark">'}</code> 를 붙이거나 OS 설정을
        따르면 자동으로 바뀝니다. 오른쪽 위 테마 버튼으로 비교해 보세요.
      </p>
      {TOKEN_GROUPS.map((g) => (
        <Card key={g.title} name="doc-tokens" title={g.title}>
          {g.note && <Muted as="p">{g.note}</Muted>}
          <div className="doc-swatches">
            {g.tokens.map(([name, desc]) => (
              <div key={name} className="doc-swatch">
                <span className="doc-chip" style={{ background: `var(${name})` }} />
                <span>
                  <code>{name}</code>
                  <small className="its-muted">{desc}</small>
                  <small className="doc-val">{values[name]}</small>
                </span>
              </div>
            ))}
          </div>
        </Card>
      ))}
      <div className="grid">
        <Card name="doc-type" title="글자">
          <table>
            <tbody>
              <tr>
                <td style={{ fontSize: '1.25rem', fontWeight: 700 }}>창 제목 20px</td>
                <td className="its-num">1.25rem · 700</td>
              </tr>
              <tr>
                <td style={{ fontSize: '1rem', fontWeight: 600 }}>카드 제목 16px</td>
                <td className="its-num">1rem · 600</td>
              </tr>
              <tr>
                <td>본문·표 14px</td>
                <td className="its-num">0.875rem · 400</td>
              </tr>
              <tr>
                <td style={{ fontSize: '0.75rem' }}>보조·표 머리글·뱃지 12px</td>
                <td className="its-num">0.75rem</td>
              </tr>
            </tbody>
          </table>
          <Muted as="p">글꼴 Pretendard, 줄 간격 1.5, 숫자는 tabular-nums(자릿수 맞춤).</Muted>
        </Card>
        <Card name="doc-bp" title="겹침 순서 (z-index)">
          <table>
            <thead>
              <tr>
                <th>토큰</th>
                <th className="its-num">값</th>
                <th>쓰임</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['--its-z-raised', '30', '같은 화면 안에서 띄우는 것 (펼친 드롭다운 목록)'],
                ['--its-z-modal', '50', 'Modal · ConfirmDialog 바탕 (카드는 +1)'],
                ['--its-z-pop', '60', 'Popover · ActionMenu — 창 안에서 열어도 창 위에'],
                ['--its-z-toast', '70', 'Toast'],
                ['--its-z-tip', '9000', 'Tooltip · 머리글 설명'],
              ].map(([n, v, d]) => (
                <tr key={n}>
                  <td>
                    <code>{n}</code>
                  </td>
                  <td className="its-num">{v}</td>
                  <td>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Muted as="p">
            z-index 에 숫자를 직접 쓰지 않고 이 토큰을 씁니다. 쓰는 쪽 화면의 헤더·사이드바는 <code>--its-z-modal</code> 보다 낮게 둡니다.
          </Muted>
        </Card>
        <Card name="doc-bp" title="반응형 기준 폭">
          <table>
            <thead>
              <tr>
                <th>이름</th>
                <th className="its-num">폭</th>
                <th>쓰임</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['sm', '480px', '휴대폰'],
                ['md', '768px', '태블릿 세로 · 사이드바 → 서랍'],
                ['lg', '1024px', '태블릿 가로 · 작은 노트북'],
                ['xl', '1280px', '노트북'],
                ['xxl', '1440px', '큰 모니터'],
              ].map(([n, w, d]) => (
                <tr key={n}>
                  <td>
                    <code>{n}</code>
                  </td>
                  <td className="its-num">{w}</td>
                  <td>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Muted as="p">
            미디어 쿼리에 숫자를 직접 쓰지 않고 <code>mixins.down(md)</code> · <code>up</code> · <code>between</code> · <code>mobile</code>{' '}
            을 씁니다.
          </Muted>
        </Card>
      </div>
    </>
  );
};

const Rules: React.FC = () => (
  <>
    <Card name="doc-rules" title="모양 원칙">
      <ul className="doc-list">
        <li>
          <b>각진 모서리</b> — 카드·버튼·입력칸·뱃지 모두 <code>border-radius: 0</code>. 동그란 것은 아바타·라디오·스위치뿐입니다.
        </li>
        <li>
          <b>그림자 대신 면</b> — 카드는 그림자·테두리 없이 바탕색 차이로 나눕니다. 그림자는 화면 위에 뜨는 것(메뉴·팝오버·창·토스트)에만.
        </li>
        <li>
          <b>조작부 높이</b> — 버튼·드롭다운·입력칸 2rem(32px), 구간 선택 안 버튼 1.5rem. 터치 기기에서는 누르는 영역만 44px 로 넓힙니다.
        </li>
        <li>
          <b>호버는 마우스에서만</b> — 빌드할 때 <code>:hover</code> 규칙을 <code>(hover: hover) and (pointer: fine)</code> 안으로 옮깁니다.
        </li>
        <li>
          <b>움직임 줄이기</b> — 모든 애니메이션은 <code>prefers-reduced-motion</code> 이면 꺼집니다.
        </li>
      </ul>
    </Card>
    <Card name="doc-rules" title="클래스 이름">
      <ul className="doc-list">
        <li>
          모든 컴포넌트 클래스는 <b><code>its-</code> 접두사</b>로 시작하고, 줄임말 없이 컴포넌트 이름을 씁니다 (<code>.its-btn</code>, <code>.its-tooltip</code>, <code>.its-dropdown</code>,{' '}
          <code>.its-check</code> …). 쓰는 쪽 CSS 나 다른 라이브러리(<code>.btn</code>·<code>.card</code> 등)와 이름이 겹치지 않게 하기 위해서입니다.
        </li>
        <li>
          부품은 하이픈으로 잇습니다 (<code>.its-dropdown-menu</code>, <code>.its-accordion-trigger</code>). 상태·모양을 바꾸는 수식 클래스는 짧게
          그대로 둡니다 (<code>.on</code>, <code>.acc</code>, <code>.ok</code>, <code>.disabled</code> …) — 늘 <code>its-</code> 클래스와 함께만
          씁니다.
        </li>
        <li>컴포넌트 모양을 조금 바꿀 때는 className 을 덧붙여 쓰는 쪽 SCSS 에서 덮어씁니다. 패키지 안 스타일을 직접 고치지 않습니다.</li>
      </ul>
    </Card>
    <Card name="doc-class-map" title="옛 클래스 이름 대응표" subtitle="(광고 인사이트에서 옮겨 올 때)" tableWrap>
      <p>
        its-ui 의 클래스는 모두 its- 접두사를 붙여 광고 인사이트와 이름이 다릅니다. 광고 인사이트처럼 옛 이름으로 덮어쓰던 화면을 옮길 때는 왼쪽 이름을 오른쪽으로 바꿉니다. DOM 구조와 모양은
        같습니다.
      </p>
      <details className="doc-class-map">
        <summary>대응표 펼치기 ({CLASS_MAP.length}개)</summary>
        <table>
          <thead>
            <tr>
              <th>옛 이름</th>
              <th>새 이름</th>
            </tr>
          </thead>
          <tbody>
            {CLASS_MAP.map(([from, to]) => (
              <tr key={from}>
                <td>
                  <code>.{from}</code>
                </td>
                <td>{to.startsWith('(') ? to : <code>.{to}</code>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Card>
    <Card name="doc-rules" title="글 쓰기">
      <ul className="doc-list">
        <li>버튼 글자는 동사로 — "확인" 대신 "저장", "삭제", "승인".</li>
        <li>
          값이 없으면 <code>–</code> (NumTd 기본값). "0" 과 "없음" 을 구분합니다.
        </li>
        <li>
          불러오는 동안은 글자("불러오는 중…") 대신 <b>Skel</b> 자리표시를 둡니다.
        </li>
      </ul>
    </Card>
  </>
);

export const guideEntries = (themeKey: string): DocEntry[] => [
  { id: 'start', group: 'Guide', title: 'Getting Started', summary: '설치부터 첫 화면까지 안내합니다.', Body: GettingStarted },
  {
    id: 'tokens',
    group: 'Guide',
    title: 'Design Tokens',
    summary: '색·글자·반응형 기준 폭입니다.',
    Body: () => <Tokens themeKey={themeKey} />,
  },
  { id: 'rules', group: 'Guide', title: 'Design Rules', summary: '모양·클래스 이름·문구 원칙입니다.', Body: Rules },
  { id: 'html', group: 'Guide', title: 'HTML & JS', summary: 'React 없이 HTML·JS 페이지에서 쓰는 방법입니다.', Body: HtmlGuide },
  { id: 'changelog', group: 'Changelog', title: 'Changelog', summary: '버전별 변경 기록입니다. 버전을 올리기 전에 확인하세요.', Body: Changelog },
];
