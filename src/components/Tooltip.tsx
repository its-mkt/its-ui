import React, { useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface TooltipProps {
  /** 띄울 내용 (글자 또는 요소) — 비면 툴팁 없이 children 만 그린다 */
  content?: React.ReactNode;
  /** true(기본): 글자가 잘려 … 로 보일 때만 띄운다 · false: 늘 띄운다 */
  onlyWhenTruncated?: boolean;
  /** 마우스를 올리고 뜨기까지 기다리는 시간(ms) — 키보드 포커스는 바로 띄운다 */
  delay?: number;
  /** 마우스를 올리거나 포커스할 요소 하나 */
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

/**
 * 요소 위에 뜨는 작은 글자 상자 — 기본은 말줄임(…)으로 잘린 글자의 전체를 보여 줄 때. 마우스를 올리거나 키보드로 포커스하면 뜬다.
 * 버튼·아이콘 설명처럼 위치(side)를 정하거나 화면 가장자리를 피해야 하면 Tip, 표 머리글 설명이나 여러 요소에 한꺼번에 붙일 때는 data-tip + TipHost
 */
export const Tooltip: React.FC<TooltipProps> = ({ content, onlyWhenTruncated = true, delay = 200, children }) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(
    (el: HTMLElement, wait: number) => {
      if (onlyWhenTruncated && el.scrollWidth <= el.clientWidth) return;
      const r = el.getBoundingClientRect();
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setPos({ x: r.left, y: r.top }), wait);
    },
    [onlyWhenTruncated]
  );

  const hide = useCallback(() => {
    clearTimeout(timer.current);
    setPos(null);
  }, []);

  const onEnter = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      children.props.onMouseEnter?.(e);
      show(e.currentTarget, delay);
    },
    [children.props, show, delay]
  );

  const onLeave = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      children.props.onMouseLeave?.(e);
      hide();
    },
    [children.props, hide]
  );

  const onFocus = useCallback(
    (e: React.FocusEvent<HTMLElement>) => {
      children.props.onFocus?.(e);
      show(e.currentTarget, 0);
    },
    [children.props, show]
  );

  const onBlur = useCallback(
    (e: React.FocusEvent<HTMLElement>) => {
      children.props.onBlur?.(e);
      hide();
    },
    [children.props, hide]
  );

  // 떠 있는 동안 Esc 로 닫는다 (키보드 사용자가 가린 내용을 보게)
  useEffect(() => {
    if (!pos) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [pos, hide]);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (content == null || content === '' || content === false) return children;

  return (
    <>
      {React.cloneElement(children, { onMouseEnter: onEnter, onMouseLeave: onLeave, onFocus, onBlur })}
      {pos &&
        createPortal(
          <div className="its-tooltip" role="tooltip" style={{ left: pos.x, top: pos.y }}>
            {content}
          </div>,
          document.body
        )}
    </>
  );
};
