import React from 'react';
import { Separator as SeparatorPrimitive } from 'radix-ui';

export interface SeparatorProps {
  /** horizontal: 가로줄(기본) · vertical: 도구 줄 안 세로 구분선 */
  orientation?: 'horizontal' | 'vertical';
  /** 의미 없는 장식이면 true (스크린 리더가 읽지 않는다, 기본 true) */
  decorative?: boolean;
  className?: string;
}

/** 구분선 (Radix Separator) — 가로는 묶음 사이, 세로는 카드 제목 줄 도구 사이 */
export const Separator: React.FC<SeparatorProps> = ({ orientation = 'horizontal', decorative = true, className }) => (
  <SeparatorPrimitive.Root
    orientation={orientation}
    decorative={decorative}
    className={`its-separator ${orientation}${className ? ` ${className}` : ''}`}
  />
);
