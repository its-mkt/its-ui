import React, { useEffect, useMemo, useState } from 'react';
import { Blocks, Moon, Sun } from 'lucide-react';
import {
  AnchorNav,
  Card,
  AppBrand,
  AppHeader,
  AppShell,
  AppSidebar,
  HeaderNav,
  NavItem,
  NavSection,
  SegmentedControl,
  TipHost,
  ToastHost,
} from '../src';
import pkg from '../package.json';
import { componentEntries } from './components';
import { DocSearch } from './DocSearch';
import { guideEntries } from './guide';
import type { DocEntry } from './lib';

type Theme = 'light' | 'dark';
const THEME_KEY = 'its-ui-theme';

/** 저장한 값이 있으면 그것, 없으면(첫 방문) OS 설정을 따른다 */
const readTheme = (): Theme => {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch {
    /* 저장소를 못 읽으면 OS 설정으로 */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/** 헤더 GNB 에 두는 안내 문서 (Guide · Changelog 그룹) — 나머지(컴포넌트)는 사이드바에 두고, GNB 에는 'Components' 한 칸으로 묶는다 */
const isGnbEntry = (e: DocEntry) => e.group === 'Guide' || e.group === 'Changelog';

/** 사이드바 묶음 순서 — 앱 뼈대 → 화면 안 배치 → 이동 → 누르기 → 입력 → 겹쳐 뜨는 것 → 보여 주기 → 차트 → 알림 → 글자·아이콘. 여기 없는 묶음은 맨 뒤 */
const GROUP_ORDER = ['App Shell', 'Layout', 'Navigation', 'Buttons', 'Forms', 'Overlay', 'Data Display', 'Charts', 'Feedback', 'Typography & Icons'];
const groupRank = (g: string) => (GROUP_ORDER.indexOf(g) + 1 || GROUP_ORDER.length + 1);

/** 주소 #/버튼id → 항목 id */
const readHash = () => window.location.hash.replace(/^#\/?/, '') || 'start';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [id, setId] = useState(readHash);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  /** 직접 고른 경우에만 저장한다 (첫 방문은 저장하지 않아 OS 설정을 계속 따른다) */
  const pickTheme = (next: Theme) => {
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* 저장 못 해도 화면은 바뀐다 */
    }
  };

  useEffect(() => {
    const onHash = () => {
      setId(readHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const entries: DocEntry[] = useMemo(() => [...guideEntries(theme), ...componentEntries], [theme]);
  const gnbEntries = useMemo(() => entries.filter(isGnbEntry), [entries]);
  // 사이드바는 어느 페이지에서든 컴포넌트 메뉴 — 묶음 순서는 GROUP_ORDER, 묶음 안 항목은 알파벳 순
  const groups = useMemo(() => {
    const m = new Map<string, DocEntry[]>();
    entries.filter((e) => !isGnbEntry(e)).forEach((e) => m.set(e.group, [...(m.get(e.group) ?? []), e]));
    return [...m]
      .sort(([a], [b]) => groupRank(a) - groupRank(b))
      .map(([g, list]) => [g, [...list].sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))] as const);
  }, [entries]);

  // 컴포넌트 목록 페이지 — 사이드바와 같은 묶음·순서로 이름과 한 줄 설명을 모은다 (사이드바에는 넣지 않는다)
  const overview: DocEntry = useMemo(() => {
    const count = groups.reduce((n, [, list]) => n + list.length, 0);
    return {
      id: 'components',
      group: 'Overview',
      title: 'Components',
      summary: `컴포넌트 페이지 ${count}개를 묶음별로 모았습니다. 이름을 누르면 예시·props 로 갑니다.`,
      Body: () => (
        <>
          {groups.map(([g, list]) => (
            <Card key={g} name={`doc-components-${g.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} title={g}>
              <div className="doc-component-grid">
                {list.map((e) => (
                  <a key={e.id} className="doc-component-link" href={`#/${e.id}`}>
                    <strong>{e.title}</strong>
                    <span>{e.summary}</span>
                  </a>
                ))}
              </div>
            </Card>
          ))}
        </>
      ),
    };
  }, [groups]);
  const entry = id === overview.id ? overview : (entries.find((e) => e.id === id) ?? entries[0]);

  // GNB — 안내 문서 사이에 'Components' 를 끼운다 (Getting Started 다음). 누르면 목록 페이지로, 목록·컴포넌트 페이지에 있으면 켜진다
  const gnbItems = useMemo(() => {
    const items = gnbEntries.map((e) => ({ key: e.id, label: e.title, href: `#/${e.id}` }));
    items.splice(1, 0, { key: 'components', label: 'Components', href: '#/components' });
    return items;
  }, [gnbEntries]);
  const gnbActive = isGnbEntry(entry) ? entry.id : 'components';

  useEffect(() => {
    document.title = `${entry.title} · its-ui`;
  }, [entry]);

  // 문서 사이트도 패키지의 AppShell(문서형)로 그린다 — 헤더: 로고 · 안내 문서 GNB · 검색 · 테마 (GitHub 링크는 Getting Started 맨 아래 '저장소') / 사이드바: 컴포넌트 메뉴
  const header = (
    <AppHeader
      brand={
        <AppBrand
          icon={Blocks}
          name="its-ui"
          href="#/start"
          meta={
            <a href="#/changelog" title="Changelog 보기">
              v{pkg.version}
            </a>
          }
        />
      }
      nav={
        <HeaderNav
          aria-label="주 메뉴"
          active={gnbActive}
          items={gnbItems}
        />
      }
      actions={
        <>
          <DocSearch entries={entries} />
          <SegmentedControl<Theme>
            iconOnly
            options={[
              { value: 'light', label: <Sun size="0.875rem" aria-label="라이트" />, title: '라이트' },
              { value: 'dark', label: <Moon size="0.875rem" aria-label="다크" />, title: '다크' },
            ]}
            value={theme}
            onChange={pickTheme}
          />
        </>
      }
    />
  );

  const sidebar = (
    <AppSidebar aria-label="컴포넌트 목차">
      {/* 휴대폰에서는 헤더 GNB 가 숨으므로 안내 문서도 서랍에 둔다 */}
      <NavSection title="Guide" className="doc-drawer-only">
        {gnbItems.map((it) => (
          <NavItem key={it.key} href={it.href} label={it.label} active={it.key === entry.id} />
        ))}
      </NavSection>
      {groups.map(([g, list]) => (
        <NavSection key={g} title={g}>
          {list.map((e) => (
            <NavItem key={e.id} href={`#/${e.id}`} label={e.title} active={e.id === entry.id} />
          ))}
        </NavSection>
      ))}
    </AppSidebar>
  );

  return (
    <AppShell layout="header-first" header={header} sidebar={sidebar} aside={<AnchorNav className="doc-toc" root=".doc-main" headingSelector="h3:not(.doc-preview h3, .its-accordion-head), h4.doc-demo-title" refreshKey={entry.id} />}>
      <div className="doc-main">
        <div className="doc-head">
          <h1>{entry.title}</h1>
        </div>
        {/* 제목과 같은 이름 하나뿐이면 겹치므로 생략 */}
        {entry.api && !(entry.api.length === 1 && entry.api[0] === entry.title) && (
          <div className="doc-api" aria-label="컴포넌트">
            {entry.api.map((name) => (
              <code key={name}>{name}</code>
            ))}
          </div>
        )}
        <p className="doc-summary">{entry.summary}</p>
        <entry.Body />
      </div>

      <ToastHost />
      <TipHost />
    </AppShell>
  );
};
