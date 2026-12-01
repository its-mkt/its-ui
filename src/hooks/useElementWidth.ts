import { useEffect, useRef, useState } from 'react';

/**
 * 요소의 안쪽 폭(px)을 재고, 폭이 바뀌면 다시 잰다 — SVG 차트를 칸 폭에 맞춰 그릴 때 쓴다.
 * @param deps 바뀌면 다시 붙인다 (요소가 새로 그려질 때)
 * @param fallbackWidth 아직 재지 못했을 때 쓸 폭
 */
export function useElementWidth<T extends HTMLElement = HTMLDivElement>(
  deps: readonly unknown[] = [],
  fallbackWidth = 520
): { ref: React.RefObject<T | null>; width: number } {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setWidth(el.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { ref, width: width || fallbackWidth };
}
