import React from 'react';

/**
 * default: 기본(흰 바탕) · accent: 강조(옅은 파란 바탕, 굵게).
 * n · g · it(→ default), s(→ accent) 는 광고 인사이트 매핑 흐름도에서 쓰던 이름으로 계속 받는다
 */
export type ChipTone = 'default' | 'accent' | 'n' | 'g' | 'it' | 's';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 색 (기본 default) */
  tone?: ChipTone;
  /** 흐린 글자 */
  muted?: boolean;
  /** 덧붙일 클래스 */
  className?: string;
  children: React.ReactNode;
}

const isAccent = (tone: ChipTone) => tone === 'accent' || tone === 's';

/**
 * 점 + 글자 이름표 한 칸 — 흐름도·연결 관계에서 "무엇 → 무엇" 을 보일 때.
 * ref 와 div 속성(tabIndex·aria-*·title 등)을 그대로 넘기므로 Radix asChild·툴팁 기준 요소로 쓸 수 있다
 */
export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(({ tone = 'default', muted, className, children, ...rest }, ref) => (
  <div {...rest} ref={ref} className={`its-chip${isAccent(tone) ? ' accent' : ''}${muted ? ' its-muted' : ''}${className ? ` ${className}` : ''}`}>
    {children}
  </div>
));
Chip.displayName = 'Chip';
