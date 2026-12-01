import React, { createContext, useCallback, useContext, useEffect, useId, useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { icons, isIconName, type IconRef } from './Icon';
import { Button } from './Button';
import { MOBILE_LAYOUT_QUERY } from '../utils/constants';

/* ───────── 틀 (AppShell) ───────── */

/** sidebar-first: 사이드바가 화면 왼쪽 위~아래, 헤더는 본문 위에만 (대시보드형 · 광고 인사이트) · header-first: 헤더가 화면 전체 폭, 사이드바는 그 아래 (문서형) */
export type AppShellLayout = 'sidebar-first' | 'header-first';

interface AppShellContextValue {
  layout: AppShellLayout;
  /** 사이드바가 있는지 — 헤더의 휴대폰 메뉴 버튼을 이것으로 정한다 */
  hasSidebar: boolean;
  /** 휴대폰 서랍이 열려 있는지 */
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** 사이드바 요소 id (메뉴 버튼의 aria-controls) */
  sidebarId: string;
}

const noop = () => {};
const AppShellContext = createContext<AppShellContextValue>({
  layout: 'sidebar-first',
  hasSidebar: false,
  drawerOpen: false,
  openDrawer: noop,
  closeDrawer: noop,
  sidebarId: '',
});

/** 앱 셸 상태 — 메뉴를 고른 뒤 휴대폰 서랍을 닫을 때 등에 쓴다 (AppShell 밖에서는 아무 일도 하지 않는다) */
export const useAppShell = (): AppShellContextValue => useContext(AppShellContext);

export interface AppShellProps {
  /** 배치 — sidebar-first(기본): 대시보드형 · header-first: 문서형 */
  layout?: AppShellLayout;
  /** 헤더 (AppHeader) */
  header?: React.ReactNode;
  /** 사이드바 (AppSidebar) — 휴대폰에서는 왼쪽에서 밀려 나오는 서랍이 된다 */
  sidebar?: React.ReactNode;
  /** 본문 오른쪽 열 ("이 페이지" 목차 등) — xl(1280px) 이하에서는 숨긴다 */
  aside?: React.ReactNode;
  /** 휴대폰 서랍 열림 상태를 밖에서 다룰 때 */
  drawerOpen?: boolean;
  /** 서랍 열림 상태가 바뀔 때 (메뉴 버튼·닫기·바탕·Esc) */
  onDrawerOpenChange?: (open: boolean) => void;
  /** 본문(main) 요소 id — "본문 바로가기" 링크 대상. 한 화면에 셸을 둘 이상 두면(예시 등) 빈 문자열로 끈다 */
  mainId?: string;
  className?: string;
  /** 본문 */
  children: React.ReactNode;
}

/**
 * 서비스 화면의 바깥 틀 — 헤더 · 사이드바 · 본문 · 오른쪽 열 자리를 잡고, 휴대폰 서랍(바탕 · Esc · 뒤 화면 스크롤 잠금 ·
 * 넓은 화면으로 바뀌면 닫기)을 맡는다. 헤더·사이드바 안에 무엇을 둘지는 쓰는 쪽이 정한다 (로그인·검색 등은 슬롯에)
 */
export const AppShell: React.FC<AppShellProps> = ({
  layout = 'sidebar-first',
  header,
  sidebar,
  aside,
  drawerOpen: drawerOpenProp,
  onDrawerOpenChange,
  mainId = 'main',
  className,
  children,
}) => {
  const [drawerOpenState, setDrawerOpenState] = useState(false);
  const drawerOpen = drawerOpenProp ?? drawerOpenState;
  const setDrawerOpen = useCallback(
    (open: boolean) => {
      if (drawerOpenProp === undefined) setDrawerOpenState(open);
      onDrawerOpenChange?.(open);
    },
    [drawerOpenProp, onDrawerOpenChange]
  );
  const sidebarId = useId();
  const hasSidebar = sidebar != null && sidebar !== false;

  // 서랍이 열려 있는 동안: Esc 로 닫기 · 뒤 화면 스크롤 잠금 · 넓은 화면으로 바뀌면 닫기
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    const mq = window.matchMedia(MOBILE_LAYOUT_QUERY);
    const onChange = () => !mq.matches && setDrawerOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [drawerOpen, setDrawerOpen]);

  const ctx = useMemo<AppShellContextValue>(
    () => ({
      layout,
      hasSidebar,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      sidebarId,
    }),
    [layout, hasSidebar, drawerOpen, setDrawerOpen, sidebarId]
  );

  // 본문 + 오른쪽 열 — 두 배치 모두 헤더 아래에 놓인다
  const content = (
    <div className="its-shell-content">
      <main className="its-shell-main" id={mainId || undefined}>
        {children}
      </main>
      {aside && <aside className="its-shell-aside">{aside}</aside>}
    </div>
  );

  return (
    <AppShellContext.Provider value={ctx}>
      <div
        className={`its-shell its-shell-${layout}${hasSidebar ? '' : ' no-sidebar'}${className ? ` ${className}` : ''}`}
      >
        {layout === 'header-first' && header}
        {hasSidebar && (
          <div className={`its-shell-scrim${drawerOpen ? ' on' : ''}`} aria-hidden="true" onClick={() => setDrawerOpen(false)} />
        )}
        {sidebar}
        {layout === 'sidebar-first' ? (
          <div className="its-shell-body">
            {header}
            {content}
          </div>
        ) : (
          content
        )}
      </div>
    </AppShellContext.Provider>
  );
};

/* ───────── 헤더 (AppHeader) ───────── */

export interface AppHeaderProps {
  /** 로고 (AppBrand) — 문서형(header-first)에서 헤더 왼쪽에 둔다 */
  brand?: React.ReactNode;
  /** 화면 제목 — 대시보드형에서 지금 화면 이름 */
  title?: React.ReactNode;
  /** 제목 앞 흐린 글자 + / 구분 (예: 서비스 이름) */
  titlePrefix?: React.ReactNode;
  /** 메뉴 (HeaderNav) — 기본은 헤더 가운데 */
  nav?: React.ReactNode;
  /** false 면 메뉴를 가운데가 아니라 로고·제목 바로 옆에 둔다 */
  navCentered?: boolean;
  /** 오른쪽 끝 도구 (검색·테마·프로필 등) */
  actions?: React.ReactNode;
  className?: string;
}

/**
 * 앱 헤더 — 높이 --th(64px), 위에 붙어 따라오고 뒤가 살짝 비친다. 사이드바가 있으면 휴대폰에서 왼쪽에 메뉴 버튼이 생긴다.
 * 가운데 메뉴는 lg(1024px) 초과에서만 정가운데, 그보다 좁으면 로고 옆, 휴대폰에서는 숨긴다 (사이드바·서랍으로 옮긴다)
 */
export const AppHeader: React.FC<AppHeaderProps> = ({ brand, title, titlePrefix, nav, navCentered = true, actions, className }) => {
  const { hasSidebar, drawerOpen, openDrawer, sidebarId } = useAppShell();
  return (
    <header className={`its-app-header${className ? ` ${className}` : ''}`}>
      {hasSidebar && (
        <Button
          iconOnly
          icon={icons.menu}
          className="its-app-header-menu"
          aria-label="메뉴 열기"
          aria-expanded={drawerOpen}
          aria-controls={sidebarId}
          onClick={openDrawer}
        />
      )}
      {brand != null && <div className="its-app-header-brand">{brand}</div>}
      {title != null && (
        <h1 className="its-app-header-title">
          {titlePrefix != null && <span className="its-app-header-title-prefix">{titlePrefix}</span>}
          <span className="its-app-header-title-main">{title}</span>
        </h1>
      )}
      {nav != null && <div className={`its-app-header-nav${navCentered ? ' centered' : ''}`}>{nav}</div>}
      <span className="its-app-header-spacer" />
      {actions != null && <div className="its-app-header-actions">{actions}</div>}
    </header>
  );
};

/* ───────── 로고 (AppBrand) ───────── */

export interface AppBrandProps {
  /** 심볼 — 세트 이름 · Lucide 아이콘 또는 직접 만든 요소(svg 등) */
  icon?: IconRef | React.ReactNode;
  /** 워드마크 (서비스 이름) */
  name: React.ReactNode;
  /** 워드마크 오른쪽 작은 글자 (버전 등) — 링크를 넣어도 된다 */
  meta?: React.ReactNode;
  /** 심볼·워드마크를 누르면 갈 주소 (홈) */
  href?: string;
  /** 심볼·워드마크를 눌렀을 때 (화면 안 이동) */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /** 홈 링크(a)에 덧붙일 속성 — aria-disabled · title · aria-current 등 (href·onClick 을 줄 때만 그린다) */
  linkProps?: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick' | 'className' | 'children'>;
  /** 크기 — md(기본): 헤더 심볼 28px·워드마크 20px · sm: 사이드바 심볼 20px·워드마크 14px */
  size?: 'md' | 'sm';
  /** 덧붙일 클래스 */
  className?: string;
}

const isComponent = (v: unknown): v is LucideIcon =>
  typeof v === 'function' || (typeof v === 'object' && v !== null && '$$typeof' in v && 'render' in v);

/**
 * 로고 — 심볼 + [워드마크 · 버전 같은 작은 글자] 묶음.
 * 홈 링크는 워드마크에 걸고 영역을 심볼까지 넓힌다 (meta 에 링크를 넣어도 링크가 겹치지 않게).
 * ref 는 홈 링크(a)로 넘긴다 — Radix Tooltip 기준 요소·포커스 옮기기용 (링크가 없으면 null)
 */
export const AppBrand = React.forwardRef<HTMLAnchorElement, AppBrandProps>(
  ({ icon, name, meta, href, onClick, linkProps, size = 'md', className }, ref) => {
    const Icon = isIconName(icon) ? icons[icon] : isComponent(icon) ? icon : null;
    const nameEl = <b className="its-app-brand-name">{name}</b>;
    return (
      <div className={`its-app-brand${size === 'sm' ? ' sm' : ''}${className ? ` ${className}` : ''}`}>
        <span className="its-app-brand-home">
          {Icon ? <Icon className="its-app-brand-icon" aria-hidden="true" /> : icon != null && <span className="its-app-brand-icon">{icon as React.ReactNode}</span>}
          <span className="its-app-brand-text">
            {href != null || onClick ? (
              <a {...linkProps} ref={ref} className="its-app-brand-link" href={href ?? '#'} onClick={onClick}>
                {nameEl}
              </a>
            ) : (
              nameEl
            )}
            {meta != null && <span className="its-app-brand-meta">{meta}</span>}
          </span>
        </span>
      </div>
    );
  }
);
AppBrand.displayName = 'AppBrand';

/* ───────── 사이드바 (AppSidebar · NavSection · NavItem) ───────── */

export interface AppSidebarProps {
  /** 맨 위 로고 (AppBrand) — 대시보드형(sidebar-first)에서 */
  brand?: React.ReactNode;
  /** 맨 아래 (수집 상태·버전 등) */
  footer?: React.ReactNode;
  /** 스크린 리더 이름 */
  'aria-label'?: string;
  className?: string;
  /** 메뉴 묶음(NavSection)·사이트 선택 등 */
  children: React.ReactNode;
}

/** 사이드바 — 넓은 화면에서는 왼쪽에 고정, 휴대폰에서는 서랍(왼쪽에서 밀려 나옴 · 닫기 버튼). AppShell 의 sidebar 에 넣는다 */
export const AppSidebar: React.FC<AppSidebarProps> = ({ brand, footer, className, children, ...rest }) => {
  const { drawerOpen, closeDrawer, sidebarId } = useAppShell();
  return (
    <aside
      id={sidebarId || undefined}
      className={`its-app-sidebar${drawerOpen ? ' open' : ''}${className ? ` ${className}` : ''}`}
      aria-label={rest['aria-label'] ?? '메뉴'}
    >
      <Button iconOnly icon={icons.close} className="its-app-sidebar-close" aria-label="메뉴 닫기" onClick={closeDrawer} />
      {brand != null && <div className="its-app-sidebar-brand">{brand}</div>}
      <div className="its-app-sidebar-body">{children}</div>
      {footer != null && <div className="its-app-sidebar-footer">{footer}</div>}
    </aside>
  );
};

export interface NavSectionProps {
  /** 묶음 제목 (흐린 작은 글자) — 없으면 제목 없이 항목만 */
  title?: React.ReactNode;
  className?: string;
  /** 메뉴 항목 (NavItem) */
  children: React.ReactNode;
}

/** 사이드바 메뉴 묶음 — 제목 + 항목. 아이콘 없는 항목은 제목보다 들여 써 위계를 드러낸다 */
export const NavSection: React.FC<NavSectionProps> = ({ title, className, children }) => (
  <nav className={`its-nav-section${className ? ` ${className}` : ''}`} aria-label={typeof title === 'string' ? title : undefined}>
    {title != null && <div className="its-nav-section-title">{title}</div>}
    {children}
  </nav>
);

export type NavItemProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  /** 이름 앞 아이콘 — 세트 이름('users') · Lucide 아이콘 또는 요소 */
  icon?: IconRef | React.ReactNode;
  /** 메뉴 이름 */
  label: React.ReactNode;
  /** 지금 화면 (강조 + aria-current) */
  active?: boolean;
  /** 이름 오른쪽 끝 건수 (승인 대기 등) — 0 이면 그리지 않는다 */
  count?: number;
  /** 주소 — 있으면 a 태그 */
  href?: string;
  /** 라우터 링크처럼 다른 요소로 그릴 때 (예: as={Link} to="/ads") — 나머지 속성은 그대로 넘긴다 */
  as?: React.ElementType;
  /** 누르면 휴대폰 서랍을 닫을지 (기본 true) */
  closeOnSelect?: boolean;
  [prop: string]: unknown;
};

/** 사이드바 메뉴 한 줄 — 기본은 버튼, href 가 있으면 링크, as 로 라우터 링크 */
export const NavItem: React.FC<NavItemProps> = ({ icon, label, active, count, href, as, closeOnSelect = true, className, onClick, ...rest }) => {
  const { closeDrawer } = useAppShell();
  const Comp: React.ElementType = as ?? (href != null ? 'a' : 'button');
  const Icon = isIconName(icon) ? icons[icon] : isComponent(icon) ? icon : null;
  return (
    <Comp
      {...rest}
      {...(Comp === 'button' ? { type: 'button' } : {})}
      href={href}
      className={`its-nav-item${active ? ' on' : ''}${icon == null ? ' no-icon' : ''}${className ? ` ${className}` : ''}`}
      aria-current={active ? 'page' : undefined}
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        (onClick as React.MouseEventHandler<HTMLElement> | undefined)?.(e);
        if (closeOnSelect && !e.defaultPrevented) closeDrawer();
      }}
    >
      {Icon ? <Icon className="its-nav-item-icon" aria-hidden="true" /> : icon != null && <span className="its-nav-item-icon">{icon as React.ReactNode}</span>}
      <span className="its-nav-item-label">{label}</span>
      {count != null && count > 0 && (
        <span className="its-nav-item-count" aria-label={`${count}건`}>
          {count}
        </span>
      )}
    </Comp>
  );
};

/* ───────── 헤더 메뉴 (HeaderNav) ───────── */

export interface HeaderNavItem {
  /** 구분 키 */
  key: string;
  /** 메뉴 이름 */
  label: React.ReactNode;
  /** 주소 */
  href?: string;
  /** 눌렀을 때 (화면 안 이동) */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export interface HeaderNavProps {
  items: HeaderNavItem[];
  /** 지금 화면의 key (밑줄 강조 + aria-current) */
  active?: string;
  /** 스크린 리더 이름 */
  'aria-label'?: string;
  className?: string;
}

/** 헤더 가운데 메뉴(GNB) — 지금 화면은 강조색 글자 + 아래 선. AppHeader 의 nav 에 넣는다 */
export const HeaderNav: React.FC<HeaderNavProps> = ({ items, active, 'aria-label': ariaLabel = '주 메뉴', className }) => (
  <nav className={`its-header-nav${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
    {items.map((it) => (
      <a
        key={it.key}
        href={it.href ?? '#'}
        onClick={it.onClick}
        className={`its-header-nav-item${it.key === active ? ' on' : ''}`}
        aria-current={it.key === active ? 'page' : undefined}
      >
        {it.label}
      </a>
    ))}
  </nav>
);
