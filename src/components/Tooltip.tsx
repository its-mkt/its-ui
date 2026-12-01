import React, { useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface TooltipProps {
  /** 띄울 글자 — 비면 툴팁 없이 children 만 그린다 */
  content?: string;
  /** true(기본): 글자가 잘려 … 로 보일 때만 띄운다 · false: 늘 띄운다 */
  onlyWhenTruncated?: boolean;
  /** 마우스를 올릴 요소 하나 */
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

/**
 * 요소 위에 뜨는 작은 글자 상자 — 기본은 말줄임(…)으로 잘린 글자의 전체를 보여 줄 때.
 * 표 머리글 설명이나 여러 요소에 한꺼번에 붙일 때는 data-tip + TipHost
 */
export const Tooltip: React.FC<TooltipProps> = ({ content, onlyWhenTruncated = true, children }) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const onEnter = useCallback((e: React.MouseEvent<HTMLElement>) => {
    children.props.onMouseEnter?.(e);
    const el = e.currentTarget;
    if (onlyWhenTruncated && el.scrollWidth <= el.clientWidth) return;
    const r = el.getBoundingClientRect();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPos({ x: r.left, y: r.top }), 200);
  }, [onlyWhenTruncated, children.props]);

  const onLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    children.props.onMouseLeave?.(e);
    clearTimeout(timer.current);
    setPos(null);
  }, [children.props]);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!content) return children;

  return (
    <>
      {React.cloneElement(children, { onMouseEnter: onEnter, onMouseLeave: onLeave })}
      {pos && createPortal(
        <div className="its-tooltip" style={{ left: pos.x, top: pos.y }}>
          {content}
        </div>,
        document.body
      )}
    </>
  );
};
