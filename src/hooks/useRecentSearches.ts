import { useCallback, useState } from 'react';

/** 대소문자만 다르면 같은 검색어로 본다 */
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

const read = (key: string): string[] => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((q): q is string => typeof q === 'string') : [];
  } catch {
    return [];
  }
};

const write = (key: string, list: string[]) => {
  try {
    if (list.length) localStorage.setItem(key, JSON.stringify(list));
    else localStorage.removeItem(key);
  } catch {
    /* 저장이 막힌 환경에서는 화면에서만 바뀐다 */
  }
};

export interface RecentSearches {
  /** 최근 검색어 — 최근 것이 앞 */
  items: string[];
  /** 맨 앞에 넣는다 (대소문자만 다른 같은 검색어는 하나로) */
  add: (query: string) => void;
  /** 하나 지운다 */
  remove: (query: string) => void;
  /** 모두 지운다 */
  clear: () => void;
}

/**
 * 최근 검색어 — 이 브라우저(localStorage)에만 남는다. key 는 화면·사이트마다 다르게 준다.
 * 같은 key 로 즐겨찾기 목록도 만들 수 있다 (add/remove 로 켜고 끄기)
 */
export function useRecentSearches(key: string, max = 8): RecentSearches {
  const [items, setItems] = useState<string[]>(() => (typeof localStorage === 'undefined' ? [] : read(key).slice(0, max)));
  const update = useCallback(
    (fn: (list: string[]) => string[]) =>
      setItems((list) => {
        const next = fn(list).slice(0, max);
        write(key, next);
        return next;
      }),
    [key, max]
  );
  return {
    items,
    add: useCallback(
      (q: string) => {
        const t = q.trim();
        if (t) update((l) => [t, ...l.filter((x) => !same(x, t))]);
      },
      [update]
    ),
    remove: useCallback((q: string) => update((l) => l.filter((x) => !same(x, q))), [update]),
    clear: useCallback(() => update(() => []), [update]),
  };
}
