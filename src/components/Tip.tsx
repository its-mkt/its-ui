import React from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';

export interface TipProps {
  /** 띄울 내용 (글자 또는 요소) — 비면 툴팁 없이 children 만 그린다 */
  content?: React.ReactNode;
  /** 기준 요소 하나 — ref 와 이벤트 props 를 받는 요소 (Button · StatusBadge · Chip 등) */
  children: React.ReactElement;
  /** 기준 요소의 어느 쪽에 띄울지 (자리가 모자라면 반대쪽) */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** 기준 요소의 어느 끝에 맞출지 */
  align?: 'start' | 'center' | 'end';
  /** 마우스를 올리고 뜨기까지 기다리는 시간(ms) */
  delay?: number;
  /** 열림 상태를 밖에서 다룰 때 */
  open?: boolean;
  /** 열림 상태가 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  /** 덧붙일 클래스 (말풍선) */
  className?: string;
}

/**
 * 버튼·아이콘·뱃지 설명 툴팁 (Radix Tooltip) — 마우스를 올리거나 키보드로 포커스하면 뜨고, Esc·포인터를 떼면 닫힌다.
 * 화면 가장자리에서는 반대쪽으로 펼치고, 기준 요소에 aria-describedby 로 잇는다. 잘린 글자 전체 보기는 Tooltip
 */
export const Tip: React.FC<TipProps> = ({ content, children, side = 'top', align = 'center', delay = 300, open, onOpenChange, className }) => {
  if (content == null || content === '' || content === false) return children;
  return (
    <TooltipPrimitive.Provider delayDuration={delay} skipDelayDuration={300}>
      <TooltipPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            align={align}
            sideOffset={6}
            collisionPadding={8}
            className={`its-tip-content${className ? ` ${className}` : ''}`}
          >
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
};
