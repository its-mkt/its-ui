import React, { useEffect, useRef, useState } from 'react';

export interface AnchorNavItem {
  /** 이동할 요소의 id */
  id: string;
  label: React.ReactNode;
  /** 1 = 기본, 2 = 한 단계 들여 씀 */
  level?: 1 | 2;
}

export interface AnchorNavProps {
  /** 목록을 직접 줄 때. 없으면 root 안의 제목(headingSelector)을 읽어 만든다 */
  items?: AnchorNavItem[];
  /** 제목을 찾을 영역 — CSS 선택자 또는 요소 */
  root?: string | HTMLElement | null;
  /** 목차에 넣을 제목 */
  headingSelector?: string;
  /** 이 값이 바뀌면 제목을 다시 읽는다 (페이지 이동 등) */
  refreshKey?: React.Key;
  /** 맨 위 제목 */
  title?: React.ReactNode;
  'aria-label'?: string;
  /** 위에서 이만큼(px) 내려온 선을 지난 제목을 "지금 보는 곳"으로 친다. 기본: 앱 헤더 높이 + 16 */
  offset?: number;
  /** 항목이 이보다 적으면 그리지 않는다 */
  minItems?: number;
  className?: string;
}

const HEADING_RANK: Record<string, number> = { H1: 1, H2: 2, H3: 3, H4: 4, H5: 5, H6: 6 };

/** 기본 기준선 — 고정 헤더(.its-app-header)가 있으면 그 높이만큼 아래 */
const defaultOffset = () => (document.querySelector<HTMLElement>('.its-app-header')?.offsetHeight ?? 0) + 16;

const resolveRoot = (root: AnchorNavProps['root']): Element | null =>
  typeof root === 'string' ? document.querySelector(root) : root ?? document.body;

/**
 * 본문 오른쪽의 "이 페이지" 목차.
 * 제목을 읽어 만들고, 스크롤 위치에 맞는 항목을 강조한다.
 * 누르면 주소(#)를 바꾸지 않고 스크롤만 한다 — 해시 라우팅(#/page)과 부딪히지 않게.
 * 스크롤 기준은 창(window)이다.
 */
export const AnchorNav: React.FC<AnchorNavProps> = ({
  items: given,
  root,
  headingSelector = 'h2, h3',
  refreshKey,
  title = 'On this page',
  'aria-label': ariaLabel = '이 페이지 목차',
  offset,
  minItems = 2,
  className,
}) => {
  const [found, setFound] = useState<AnchorNavItem[]>([]);
  const [active, setActive] = useState('');
  /** 목차를 눌러 이동하는 동안엔 스크롤 계산으로 강조를 바꾸지 않는다 (페이지 끝 근처 제목은 맨 위까지 못 올라가므로) */
  const lockUntil = useRef(0);
  const items = given ?? found;

  // 제목 모으기 — 본문이 늦게 바뀌어도(접힘 펼침 등) 다시 읽는다
  useEffect(() => {
    if (given) return;
    const el = resolveRoot(root);
    if (!el) return;
    let raf = 0;
    const collect = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const hs = [...el.querySelectorAll<HTMLElement>(headingSelector)];
        // 앞에 더 큰 제목이 나온 뒤의 작은 제목만 들여 쓴다
        let top = Infinity;
        const next = hs.map((h, i) => {
          if (!h.id) h.id = `its-anchor-${i}`;
          const rank = HEADING_RANK[h.tagName] ?? 6;
          const level: 1 | 2 = rank > top ? 2 : 1;
          top = Math.min(top, rank);
          return { id: h.id, label: h.textContent?.trim() ?? '', level };
        });
        setFound((prev) =>
          prev.length === next.length && prev.every((p, i) => p.id === next[i].id && p.label === next[i].label && p.level === next[i].level)
            ? prev
            : next,
        );
      });
    };
    collect();
    const mo = new MutationObserver(collect);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [given, root, headingSelector, refreshKey]);

  // 지금 보고 있는 구역 — 기준선을 지난 마지막 제목
  useEffect(() => {
    if (items.length === 0) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (Date.now() < lockUntil.current) return;
        const line = (offset ?? defaultOffset()) + 1;
        let cur = items[0].id;
        for (const it of items) {
          const el = document.getElementById(it.id);
          if (el && el.getBoundingClientRect().top <= line) cur = it.id;
        }
        // 맨 아래까지 내리면 마지막 항목
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = items[items.length - 1].id;
        setActive(cur);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(raf);
    };
  }, [items, offset]);

  if (items.length < minItems) return null;

  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActive(id);
    lockUntil.current = Date.now() + 1000;
    const top = el.getBoundingClientRect().top + window.scrollY - (offset ?? defaultOffset());
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <nav className={`its-anchor-nav${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
      {title && <div className="its-anchor-nav-title">{title}</div>}
      {items.map((it) => {
        const on = it.id === active;
        return (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={`its-anchor-nav-link${it.level === 2 ? ' sub' : ''}${on ? ' on' : ''}`}
            aria-current={on ? 'location' : undefined}
            onClick={(e) => go(e, it.id)}
          >
            {it.label}
          </a>
        );
      })}
    </nav>
  );
};
