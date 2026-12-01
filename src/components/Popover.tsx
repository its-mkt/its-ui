import React from 'react';
import { Popover as PopoverPrimitive } from 'radix-ui';
import { icons } from './Icon';

export interface PopoverProps {
  /** 누르면 여닫는 요소 (버튼 하나) — Button 등을 그대로 넣는다 */
  trigger: React.ReactElement;
  /** 패널 안 내용 */
  children: React.ReactNode;
  /** 패널 제목 */
  title?: React.ReactNode;
  /** 열림 상태를 밖에서 다룰 때 */
  open?: boolean;
  /** 열림 상태가 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  /** 트리거 기준 펼치는 쪽 */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** 트리거 기준 맞출 끝 */
  align?: 'start' | 'center' | 'end';
  /** 오른쪽 위 닫기 버튼 */
  showClose?: boolean;
  /** 패널에 덧붙일 클래스 */
  className?: string;
}

/**
 * 버튼을 누르면 옆에 뜨는 작은 패널 (Radix Popover) — 필터·간단 설정처럼 화면을 떠나지 않고 고를 때.
 * 화면 가장자리에서는 자동으로 반대쪽으로 펼치고, 바깥 클릭·Esc 로 닫는다. 할 일 목록만 있으면 ActionMenu
 */
export const Popover: React.FC<PopoverProps> = ({
  trigger,
  children,
  title,
  open,
  onOpenChange,
  side = 'bottom',
  align = 'start',
  showClose,
  className,
}) => (
  <PopoverPrimitive.Root open={open} onOpenChange={onOpenChange}>
    <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        side={side}
        align={align}
        sideOffset={4}
        collisionPadding={8}
        className={`its-popover${showClose ? ' has-close' : ''}${className ? ` ${className}` : ''}`}
      >
        {title != null && <div className="its-popover-title">{title}</div>}
        {children}
        {showClose && (
          <PopoverPrimitive.Close className="its-popover-close" aria-label="닫기">
            <icons.close size="0.875rem" aria-hidden="true" />
          </PopoverPrimitive.Close>
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  </PopoverPrimitive.Root>
);
