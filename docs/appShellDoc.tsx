import React, { useState } from 'react';
import { BarChart3, Database, DollarSign, FileText, LayoutGrid } from 'lucide-react';
import { AppBrand, AppHeader, AppShell, AppSidebar, Avatar, Button, HeaderNav, NavItem, NavSection, Muted } from '../src';
import { Demo, PropsTable, Usage } from './lib';

/** 대시보드형 예시 — 광고 인사이트처럼 사이드바가 위~아래, 헤더는 본문 위 */
const DashboardSample: React.FC = () => {
  const [view, setView] = useState('overview');
  const items = [
    { id: 'overview', label: '종합 요약', icon: LayoutGrid },
    { id: 'ads', label: '매체 광고비', icon: DollarSign },
    { id: 'quotes', label: '견적 상세', icon: FileText },
  ];
  const title = items.find((i) => i.id === view)?.label ?? '설정';
  return (
    <div className="doc-shell-demo">
      <AppShell
        mainId=""
        header={
          <AppHeader
            titlePrefix="광고 대시보드"
            title={title}
            actions={
              <>
                <Button iconOnly icon="search" aria-label="검색" />
                <Avatar name="kwon" />
              </>
            }
          />
        }
        sidebar={
          <AppSidebar brand={<AppBrand size="sm" icon={BarChart3} name="ad-insight" />} footer={<span>마케팅팀 · v26.12.01</span>}>
            <NavSection title="대시보드">
              {items.map((it) => (
                <NavItem key={it.id} icon={it.icon} label={it.label} active={view === it.id} onClick={() => setView(it.id)} />
              ))}
            </NavSection>
            <NavSection title="설정 · 연동">
              <NavItem icon={Database} label="데이터 연결" active={view === 'data'} onClick={() => setView('data')} />
              <NavItem icon="users" label="계정 관리" count={3} active={view === 'members'} onClick={() => setView('members')} />
            </NavSection>
          </AppSidebar>
        }
      >
        <Muted as="p">“{title}” 화면 본문 자리입니다. 휴대폰 폭에서는 사이드바가 왼쪽 메뉴 버튼으로 여는 서랍이 됩니다.</Muted>
      </AppShell>
    </div>
  );
};

/** 문서형 예시 — 헤더가 전체 폭, 가운데 메뉴 */
const DocsSample: React.FC = () => {
  const [tab, setTab] = useState('guide');
  return (
    <div className="doc-shell-demo">
      <AppShell
        layout="header-first"
        mainId=""
        header={
          <AppHeader
            brand={<AppBrand icon={BarChart3} name="service" meta="v1.0.0" />}
            nav={
              <HeaderNav
                active={tab}
                items={[
                  { key: 'guide', label: 'Guide', onClick: (e) => (e.preventDefault(), setTab('guide')) },
                  { key: 'api', label: 'API', onClick: (e) => (e.preventDefault(), setTab('api')) },
                  { key: 'faq', label: 'FAQ', onClick: (e) => (e.preventDefault(), setTab('faq')) },
                ]}
              />
            }
          />
        }
      >
        <Muted as="p">사이드바 없이 헤더만 둔 문서형 배치입니다. 지금 보고 있는 이 문서 사이트도 같은 배치(사이드바 포함)로 만들어져 있습니다.</Muted>
      </AppShell>
    </div>
  );
};

/** AppShell 페이지 — 배치와 서랍. 헤더·사이드바 안쪽은 각 페이지(AppHeader · AppSidebar)에서 */
export const AppShellDoc: React.FC = () => (
  <>
    <Usage
      when={[
        '서비스 화면의 바깥 틀(헤더 · 사이드바 · 본문)을 서비스마다 같은 모양으로 맞출 때',
        'sidebar-first: 메뉴가 많은 대시보드 (광고 인사이트) · header-first: 문서·안내 사이트 (이 문서 사이트)',
      ]}
      not={[
        '헤더·사이드바는 따로 만든 AppHeader · AppSidebar 를 header · sidebar 에 넣습니다 — 셸은 자리 배치와 휴대폰 서랍만 맡습니다',
        '로그인·검색·프로필 같은 기능은 셸에 없으니 AppHeader actions · AppSidebar footer 에 직접 넣습니다',
      ]}
    />
    <Demo
      title="대시보드형 (sidebar-first)"
      plain
      code={`
<AppShell
  header={<AppHeader titlePrefix="광고 대시보드" title="종합 요약" actions={<SearchButton />} />}
  sidebar={<AppSidebar brand={…} footer="마케팅팀 · v26.12.01">{/* NavSection · NavItem */}</AppSidebar>}
>
  {화면}
</AppShell>`}
    >
      <DashboardSample />
    </Demo>
    <Demo
      title="문서형 (header-first)"
      plain
      code={`
<AppShell
  layout="header-first"
  header={<AppHeader brand={…} nav={<HeaderNav … />} actions={<ThemeToggle />} />}
  sidebar={<AppSidebar>{/* NavSection · NavItem */}</AppSidebar>}
  aside={<PageToc />}
>
  {페이지}
</AppShell>`}
    >
      <DocsSample />
    </Demo>
    <Demo
      title="서랍을 밖에서 다루기"
      plain
      code={`
// 메뉴를 누르면 휴대폰 서랍은 자동으로 닫힌다 (NavItem closeOnSelect). 다른 곳에서 열고 닫을 때:
const { openDrawer, closeDrawer } = useAppShell();

// 열림 상태를 직접 가질 때
<AppShell drawerOpen={open} onDrawerOpenChange={setOpen} …>`}
    >
      <Muted>헤더의 메뉴 버튼과 사이드바 서랍은 셸이 이어 줍니다. 셸 안 어디서든 useAppShell 로 같은 상태를 씁니다.</Muted>
    </Demo>
    <PropsTable
      rows={[
        ['layout', "'sidebar-first' | 'header-first'", '대시보드형 · 문서형', "'sidebar-first'"],
        ['header', 'ReactNode', '헤더 (AppHeader)'],
        ['sidebar', 'ReactNode', '사이드바 (AppSidebar) — 휴대폰에서는 서랍'],
        ['aside', 'ReactNode', '본문 오른쪽 열 — xl 이하에서 숨김'],
        ['drawerOpen · onDrawerOpenChange', 'boolean · (open) => void', '서랍 열림 상태를 밖에서 다룰 때'],
        ['mainId', 'string', '본문 요소 id — 셸을 둘 이상 둘 때 빈 문자열', "'main'"],
        ['useAppShell()', '→ { layout, hasSidebar, drawerOpen, openDrawer, closeDrawer }', '서랍 상태 (셸 밖에서는 아무 일도 하지 않음)'],
      ]}
    />
  </>
);

/** AppHeader 페이지 — 헤더만 따로 */
export const AppHeaderDoc: React.FC = () => {
  const [tab, setTab] = useState('guide');
  return (
    <>
      <Usage
        when={['화면 맨 위 줄 — 로고·화면 제목·주 메뉴·오른쪽 도구(검색·테마·프로필)를 한 줄에 둘 때']}
        not={['셸 없이 헤더만 써도 됩니다. 사이드바가 없으면 휴대폰 메뉴 버튼은 생기지 않습니다']}
      />
      <Demo
        title="화면 제목형 (대시보드)"
        plain
        code={`
<AppHeader
  titlePrefix="광고 대시보드"
  title="종합 요약"
  actions={<><Button iconOnly icon="search" aria-label="검색" /><Avatar name="kwon" /></>}
/>`}
      >
        <div className="doc-shell-demo">
          <AppHeader
            titlePrefix="광고 대시보드"
            title="종합 요약"
            actions={
              <>
                <Button iconOnly icon="search" aria-label="검색" />
                <Avatar name="kwon" />
              </>
            }
          />
        </div>
      </Demo>
      <Demo
        title="로고 + 가운데 메뉴 (문서·안내)"
        plain
        code={`
<AppHeader
  brand={<AppBrand icon={BarChart3} name="service" meta="v1.0.0" href="/" />}
  nav={<HeaderNav active={tab} items={[{ key: 'guide', label: 'Guide', href: '#/guide' }, …]} />}
/>`}
      >
        <div className="doc-shell-demo">
          <AppHeader
            brand={<AppBrand icon={BarChart3} name="service" meta="v1.0.0" />}
            nav={
              <HeaderNav
                active={tab}
                items={[
                  { key: 'guide', label: 'Guide', onClick: (e) => (e.preventDefault(), setTab('guide')) },
                  { key: 'api', label: 'API', onClick: (e) => (e.preventDefault(), setTab('api')) },
                  { key: 'faq', label: 'FAQ', onClick: (e) => (e.preventDefault(), setTab('faq')) },
                ]}
              />
            }
          />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['brand', 'ReactNode', '로고 (AppBrand) — 문서형에서 왼쪽'],
          ['title · titlePrefix', 'ReactNode', '화면 제목 · 제목 앞 흐린 글자(서비스 이름 /)'],
          ['nav · navCentered', 'ReactNode · boolean', '메뉴 (HeaderNav) — lg 초과에서 정가운데, 휴대폰은 숨김', 'true'],
          ['actions', 'ReactNode', '오른쪽 끝 도구 (아이콘 버튼은 테두리 없이)'],
          ['AppBrand icon · name · meta · href · size', "IconName | LucideIcon | ReactNode · ReactNode · … · 'md' | 'sm'", '심볼 · 워드마크 · 버전 등 · 홈 주소 · 크기(헤더 md · 사이드바 sm)', "size 'md'"],
          ['AppBrand linkProps', 'AnchorHTMLAttributes', '홈 링크(a)에 덧붙일 속성 — aria-disabled · title · aria-current 등 (href·onClick 이 있을 때)'],
          ['AppBrand ref', 'Ref<HTMLAnchorElement>', '홈 링크로 넘긴다 — Tip 기준 요소·포커스 옮기기 (링크가 없으면 null)'],
          ['HeaderNav items · active', 'HeaderNavItem[] · string', '{ key, label, href?, onClick? } · 지금 화면 key'],
        ]}
      />
    </>
  );
};

/** AppSidebar 페이지 — 사이드바만 따로 */
export const AppSidebarDoc: React.FC = () => {
  const [view, setView] = useState('overview');
  return (
    <>
      <Usage
        when={['화면 왼쪽 메뉴 — 메뉴가 많아 묶음(NavSection)으로 나눠야 할 때']}
        not={['메뉴가 3~5개뿐이면 헤더 가운데 메뉴(HeaderNav)로 충분합니다', '휴대폰 서랍으로 열고 닫으려면 AppShell 의 sidebar 에 넣습니다']}
      />
      <Demo
        title="묶음 · 건수 · 아래 정보"
        plain
        code={`
<AppSidebar brand={<AppBrand size="sm" icon={BarChart3} name="ad-insight" />} footer="마케팅팀 · v26.12.01">
  <NavSection title="대시보드">
    <NavItem icon={LayoutGrid} label="종합 요약" active onClick={…} />
    <NavItem icon={DollarSign} label="매체 광고비" onClick={…} />
    <NavItem icon="file" label="견적 상세" onClick={…} />   {/* 세트에 있는 아이콘은 이름 글자로, 메뉴 아이콘은 lucide 에서 */}
  </NavSection>
  <NavSection title="설정 · 연동">
    <NavItem icon="users" label="계정 관리" count={3} onClick={…} />
    <NavItem label="권한" onClick={…} /> {/* 아이콘이 없으면 들여 쓴다 */}
  </NavSection>
</AppSidebar>`}
      >
        <div className="doc-shell-demo doc-sidebar-demo">
          <AppSidebar brand={<AppBrand size="sm" icon={BarChart3} name="ad-insight" />} footer={<span>마케팅팀 · v26.12.01</span>}>
            <NavSection title="대시보드">
              <NavItem icon={LayoutGrid} label="종합 요약" active={view === 'overview'} onClick={() => setView('overview')} />
              <NavItem icon={DollarSign} label="매체 광고비" active={view === 'ads'} onClick={() => setView('ads')} />
              <NavItem icon="file" label="견적 상세" active={view === 'quotes'} onClick={() => setView('quotes')} />
            </NavSection>
            <NavSection title="설정 · 연동">
              <NavItem icon={Database} label="데이터 연결" active={view === 'data'} onClick={() => setView('data')} />
              <NavItem icon="users" label="계정 관리" count={3} active={view === 'members'} onClick={() => setView('members')} />
              <NavItem label="권한" active={view === 'roles'} onClick={() => setView('roles')} />
            </NavSection>
          </AppSidebar>
        </div>
      </Demo>
      <Demo
        title="라우터 링크로 쓰기"
        plain
        code={`
import { Link } from 'react-router-dom';

<NavItem as={Link} to="/ads" icon={DollarSign} label="매체 광고비" active={pathname === '/ads'} />`}
      >
        <Muted>as 로 넘긴 요소에 나머지 속성(to 등)을 그대로 넘깁니다. 누르면 휴대폰 서랍이 자동으로 닫힙니다 (closeOnSelect).</Muted>
      </Demo>
      <PropsTable
        rows={[
          ['brand · footer', 'ReactNode', '맨 위 로고 · 맨 아래 (수집 상태·버전)'],
          ['children', 'ReactNode', '메뉴 묶음 (NavSection)'],
          ['NavSection title', 'ReactNode', '묶음 제목'],
          ['NavItem icon · label · active · count', 'IconName | LucideIcon | ReactNode · ReactNode · boolean · number', '아이콘(없으면 들여 씀) · 이름 · 지금 화면 · 건수 뱃지(0 이면 숨김)'],
          ['NavItem href · as · closeOnSelect', 'string · ElementType · boolean', '링크 · 라우터 링크 요소 · 누르면 서랍 닫기', 'closeOnSelect true'],
        ]}
      />
    </>
  );
};
