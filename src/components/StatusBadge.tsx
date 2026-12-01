import React from 'react';
import { badgeSizeClass, type BadgeSize } from './badgeSize';

/**
 * 상태 단계 — ok: 정상(초록) · warn: 주의·확인 필요(주황) · error: 오류·실패(빨강) · neutral: 수동·대기 같은 중립(회색)
 * info 는 neutral 과 같다. chk · err(→ warn), man(→ neutral) 은 광고 인사이트에서 쓰던 이름으로 계속 받는다
 */
export type StatusLevel = 'ok' | 'warn' | 'error' | 'neutral' | 'info' | 'chk' | 'err' | 'man';

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** 상태 단계 (기본 ok) */
  level?: StatusLevel;
  /** 크기 — md(기본) 24px, sm 20px */
  size?: BadgeSize;
  /** 덧붙일 클래스 */
  className?: string;
  children: React.ReactNode;
}

/** 단계 → 클래스 (옛 이름을 새 이름으로 모은다) */
const LEVEL_CLASS: Record<StatusLevel, 'ok' | 'warn' | 'error' | 'neutral'> = {
  ok: 'ok',
  warn: 'warn',
  chk: 'warn',
  err: 'warn',
  error: 'error',
  neutral: 'neutral',
  info: 'neutral',
  man: 'neutral',
};

/**
 * 상태 뱃지 — 표 칸·목록 줄에서 처리 상태를 색과 글자로 보인다 (색만으로 뜻을 전하지 않게 글자를 꼭 넣는다).
 * ref 와 span 속성(tabIndex·aria-*·title 등)을 그대로 넘기므로 Radix asChild·툴팁 기준 요소로 쓸 수 있다
 */
export const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ level = 'ok', size, className = '', children, ...rest }, ref) => (
    <span {...rest} ref={ref} className={`its-status ${LEVEL_CLASS[level]} ${badgeSizeClass(size)} ${className}`.replace(/\s+/g, ' ').trim()}>
      {children}
    </span>
  )
);
StatusBadge.displayName = 'StatusBadge';
