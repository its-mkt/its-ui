import React from 'react';
import { AnchorNav, Muted } from '../src';
import { Demo, PropsTable, Usage } from './lib';

const SAMPLE = [
  { id: 'anchor-demo-summary', label: '요약' },
  { id: 'anchor-demo-media', label: '카테고리별 매출', level: 2 as const },
  { id: 'anchor-demo-trend', label: '월별 추이', level: 2 as const },
  { id: 'anchor-demo-note', label: '참고' },
];

export const AnchorNavDoc: React.FC = () => (
  <>
    <Usage
      when={['글이 긴 페이지(문서·보고서·설정)에서 구역 사이를 바로 오가게 할 때', '이 문서 사이트 오른쪽 "On this page" 가 이 컴포넌트입니다']}
      not={['화면 사이 이동 → AppSidebar · HeaderNav', '한 화면 안에서 내용을 바꿔 보여 줄 때 → TabBar · SegmentedControl']}
    />
    <Demo
      title="제목을 읽어 자동으로 만들기"
      plain
      code={`
<AppShell
  aside={<AnchorNav root="#article" headingSelector="h2, h3" refreshKey={pathname} />}
>
  <article id="article">…</article>
</AppShell>`}
    >
      <Muted as="p">
        root 안의 제목을 읽어 목록을 만들고, 앞에 더 큰 제목이 있는 작은 제목(h2 뒤의 h3)은 들여 씁니다. 본문이 바뀌면 다시 읽고, 페이지를
        옮길 때는 refreshKey 를 바꿉니다. 제목에 id 가 없으면 붙여 줍니다.
      </Muted>
    </Demo>
    <Demo
      title="목록을 직접 주기"
      plain
      code={`
<AnchorNav
  items={[
    { id: 'summary', label: '요약' },
    { id: 'media', label: '카테고리별 매출', level: 2 },
    { id: 'trend', label: '월별 추이', level: 2 },
    { id: 'note', label: '참고' },
  ]}
/>`}
    >
      <div className="doc-anchor-demo">
        <AnchorNav items={SAMPLE} title="이 보고서" minItems={1} />
        <div>
          {SAMPLE.map((s) => (
            <p key={s.id} id={s.id}>
              <b>{s.label}</b> — 누르면 이 줄이 헤더 바로 아래로 올라옵니다.
            </p>
          ))}
        </div>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['items', 'AnchorNavItem[]', '{ id, label, level?: 1 | 2 } — 주면 제목을 읽지 않는다'],
        ['root', 'string | HTMLElement', '제목을 찾을 영역 (선택자 또는 요소)', 'document.body'],
        ['headingSelector', 'string', '목차에 넣을 제목', "'h2, h3'"],
        ['refreshKey', 'Key', '바뀌면 제목을 다시 읽는다 (페이지 이동)'],
        ['title', 'ReactNode', '맨 위 제목 — 없애려면 null', "'On this page'"],
        ['offset', 'number', '기준선(px) — 이 선을 지난 제목이 "지금 보는 곳", 누르면 이만큼 띄워 멈춘다', '앱 헤더 높이 + 16'],
        ['minItems', 'number', '항목이 이보다 적으면 그리지 않는다', '2'],
        ['aria-label', 'string', '보조기기용 이름', "'이 페이지 목차'"],
      ]}
    />
    <Muted as="p">
      스크롤은 창(window) 기준입니다. 누르면 주소의 #을 바꾸지 않고 스크롤만 하므로 해시 라우팅(#/page)과 함께 써도 됩니다. 폭과 바깥 여백은 넣는
      쪽에서 className 으로 정합니다.
    </Muted>
  </>
);
