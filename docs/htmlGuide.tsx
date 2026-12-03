import React from 'react';
import { Card, ExtLink, Muted, Notice } from '../src';
import { CodeBlock, Demo } from './lib';

/** CDN 주소 — 운영 사이트는 버전을 고정한다 (1.n.n 정책상 minor 에 BREAKING 이 들어갈 수 있다) */
const CDN = 'https://cdn.jsdelivr.net/npm/@its-mkt/its-ui@1/dist/style.css';

const LINK = `
<!-- <head> 안에 한 줄 — 토큰·글꼴(Pretendard)·다크 모드가 같이 들어온다 -->
<link rel="stylesheet" href="${CDN}">

<!-- 운영 사이트는 버전을 고정한다 (1.n.n 정책상 minor 에 하위호환을 깨는 변경이 들어갈 수 있다) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@its-mkt/its-ui@1.2.0/dist/style.css">
`;

const THEME = `
<!-- 기본: OS 설정을 따른다. 직접 정하려면 <html> 에 -->
<html data-theme="dark">   <!-- 또는 "light" -->
`;

const TOKENS = `
/* 내 CSS 에서도 같은 색·크기를 쓴다 — 목록은 Design Tokens 페이지 */
.my-box {
  background: var(--its-card);
  color: var(--its-ink);
  border: 1px solid var(--its-line);
  font-size: var(--its-fs-sm);
}
.my-box a { color: var(--its-acctx); }
`;

const MODAL_JS = `
<button class="its-btn" id="open">창 열기</button>

<div class="its-modal-backdrop" id="dlg" hidden>
  <div class="its-card its-modal" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
    <button class="its-modal-close" aria-label="닫기" data-close>✕</button>
    <h2 class="its-modal-title" id="dlg-title">비밀번호 변경</h2>
    <input class="its-input" type="password" placeholder="새 비밀번호">
    <div style="margin-top:1rem"><button class="its-btn acc" data-close>변경</button></div>
  </div>
</div>

<script>
  const dlg = document.getElementById('dlg');
  const close = () => (dlg.hidden = true);
  document.getElementById('open').onclick = () => (dlg.hidden = false);
  dlg.addEventListener('click', (e) => (e.target === dlg || e.target.closest('[data-close]')) && close());
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
</script>
`;

const TABS_JS = `
<script>
  // 탭·구간 버튼 — 누른 버튼에 on 을 옮긴다 (보일 내용 바꾸기는 그 페이지에서)
  document.querySelectorAll('.its-tabs, .its-segmented').forEach((bar) =>
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || btn.disabled) return;
      bar.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('on', b === btn);
        b.setAttribute('aria-pressed', b === btn);
      });
    })
  );
</script>
`;

/** 모양만 있는 컴포넌트 — 같은 HTML 을 코드와 미리보기에 함께 쓴다 */
const EXAMPLES: { title: string; react: string; html: string }[] = [
  {
    title: '버튼',
    react: 'Button',
    html: `<button class="its-btn">취소</button>
<button class="its-btn acc">저장</button>
<button class="its-btn acc danger">삭제</button>
<button class="its-btn its-btn-sm">작게</button>
<button class="its-btn" disabled>누를 수 없음</button>
<a class="its-btn" href="https://its.itket.com/" target="_blank" rel="noopener">링크 버튼</a>`,
  },
  {
    title: '카드',
    react: 'Card',
    html: `<div class="its-card">
  <h3>데이터 연결 <span class="its-muted">(어제 기준)</span></h3>
  <p>카드 안 내용입니다.</p>
</div>`,
  },
  {
    title: '상태 뱃지',
    react: 'StatusBadge',
    html: `<span class="its-status ok">정상</span>
<span class="its-status warn">확인 필요</span>
<span class="its-status error">실패</span>
<span class="its-status neutral">수동</span>
<span class="its-status ok its-badge-sm">작게</span>`,
  },
  {
    title: '안내 박스',
    react: 'Notice',
    html: `<div class="its-notice ok" role="status"><span>연결했습니다.</span></div>
<div class="its-notice warn" role="alert"><span>Google Ads 연결이 끊겼습니다.</span></div>
<div class="its-notice error" role="alert"><span>저장하지 못했습니다.</span></div>`,
  },
  {
    title: '입력칸',
    react: 'TextInput · Textarea',
    html: `<input class="its-input" placeholder="검색어">
<textarea class="its-input its-textarea" rows="3" placeholder="메모"></textarea>`,
  },
  {
    title: '탭 · 구간 버튼',
    react: 'TabBar · SegmentedControl',
    html: `<div class="its-tabs">
  <button class="on" aria-pressed="true"><span>전체</span><span class="its-tab-count">24</span></button>
  <button aria-pressed="false"><span>진행 중</span><span class="its-tab-count">3</span></button>
</div>
<span class="its-segmented" role="group" aria-label="기간">
  <button class="its-segmented-btn on" aria-pressed="true">월</button>
  <button class="its-segmented-btn" aria-pressed="false">주</button>
  <button class="its-segmented-btn" aria-pressed="false">일</button>
</span>`,
  },
  {
    title: '표',
    react: 'Th · NumTd · TotalRow',
    html: `<div class="its-card its-table-wrap">
  <table>
    <thead><tr><th>매체</th><th class="its-num">광고비</th></tr></thead>
    <tbody>
      <tr><td>네이버</td><td class="its-num">1,240,000원</td></tr>
      <tr><td>구글</td><td class="its-num">860,000원</td></tr>
      <tr class="its-total-row"><td>합계</td><td class="its-num">2,100,000원</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    title: '빈 화면 · 불러오는 중',
    react: 'EmptyState · Spinner · SkelBar',
    html: `<div class="its-empty">데이터가 없습니다.<small class="its-muted">기간이나 필터를 바꿔 보세요.</small></div>
<span class="its-spinner md" role="status"><span class="its-sr-only">불러오는 중</span></span>
<span class="its-skeleton" style="width:12rem;height:1rem" aria-hidden="true"></span>`,
  },
  {
    title: '글자',
    react: 'Text · Heading · Code · Kbd · Muted',
    html: `<h2 class="its-heading lv-2">구역 제목</h2>
<p class="its-text fs-sm tone-sub">흐린 설명 글자</p>
<code class="its-code">yarn add</code> <kbd class="its-kbd">Esc</kbd> <span class="its-muted">보조 글자</span>`,
  },
];

/** Getting Started 안의 HTML · JS 단계 — React 단계(1. 설치 · 2. 사용) 뒤에 이어 붙인다 */
export const HtmlGuide: React.FC = () => (
  <>
    <Card name="doc-step" title="1. 불러오기 (HTML · JS)">
      <p>
        React 가 없는 페이지(정적 HTML, jQuery, 고도몰 스킨 등)에서는 <b>CSS 한 줄을 불러오고 HTML 에 its-ui 클래스를 붙여</b> 씁니다. 빌드·설치가
        필요 없고, React 컴포넌트와 모양이 같습니다.
      </p>
      <CodeBlock code={LINK} />
      <Muted as="p">
        npm 에 올린 파일을 <ExtLink href="https://www.jsdelivr.com/package/npm/@its-mkt/its-ui">jsDelivr</ExtLink> 가 그대로 내려 줍니다.
      </Muted>
      <Notice tone="warn">
        이 CSS 에는 body 글꼴·표·목록 같은 전역 기본 모양도 들어 있습니다. 우선순위를 0(<code>:where()</code>)으로 두어 페이지 CSS 가 언제나
        이기지만, 페이지가 꾸미지 않은 부분은 its-ui 모양이 됩니다. 이미 다른 디자인이 있는 사이트에 넣을 때는 화면 전체를 확인하세요.
      </Notice>
    </Card>

    <Card name="doc-step" title="2. 클래스 붙이기 (HTML · JS)">
      <p>
        React 의 <code>{'<Button variant="primary">'}</code> 가 HTML 에서는 <code>{'<button class="its-btn acc">'}</code> 가 되는 식입니다. 아래
        HTML 을 그대로 복사해 씁니다 (미리보기도 같은 HTML 로 그렸습니다).
      </p>
    </Card>

    {EXAMPLES.map((ex) => (
      <Demo key={ex.title} title={`${ex.title} — ${ex.react}`} code={ex.html} plain>
        <div className="doc-html-preview" dangerouslySetInnerHTML={{ __html: ex.html }} />
      </Demo>
    ))}

    <Card name="doc-step" title="3. 다크 모드 · 토큰 (HTML · JS)">
      <CodeBlock code={THEME} />
      <CodeBlock code={TOKENS} />
    </Card>

    <Card name="doc-step" title="4. 동작은 페이지 JS 로 (HTML · JS)">
      <p>
        its-ui CSS 는 모양만 줍니다. 열고 닫기·고르기 같은 동작은 페이지에서 JS 로 붙입니다 — 상태 클래스(<code>on</code>)나{' '}
        <code>hidden</code> 속성을 바꾸면 됩니다.
      </p>
      <CodeBlock code={MODAL_JS} />
      <CodeBlock code={TABS_JS} />
      <Notice tone="warn">
        드롭다운·날짜 선택·토스트·툴팁·아코디언·앱 셸 서랍처럼 키보드 조작·위치 계산이 복잡한 컴포넌트는 지금은 React 에서만 씁니다. HTML 에서도
        필요해지면 웹 컴포넌트(<code>{'<its-dropdown>'}</code> 같은 태그)로 내는 것을 검토합니다.
      </Notice>
    </Card>
  </>
);
