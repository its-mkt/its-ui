import React from 'react';

/**
 * default: 기본(흰 바탕) · accent: 강조(옅은 파란 바탕, 굵게).
 * n · g · it(→ default), s(→ accent) 는 광고 인사이트 매핑 흐름도에서 쓰던 이름으로 계속 받는다
 */
export type ChipTone = 'default' | 'accent' | 'n' | 'g' | 'it' | 's';

export interface ChipProps {
  /** 색 (기본 default) */
  tone?: ChipTone;
  /** 흐린 글자 */
  muted?: boolean;
  className?: string;
  children: React.ReactNode;
}

const isAccent = (tone: ChipTone) => tone === 'accent' || tone === 's';

/** 점 + 글자 이름표 한 칸 — 흐름도·연결 관계에서 "무엇 → 무엇" 을 보일 때 */
export const Chip: React.FC<ChipProps> = ({ tone = 'default', muted, className, children }) => (
  <div className={`its-chip${isAccent(tone) ? ' accent' : ''}${muted ? ' its-muted' : ''}${className ? ` ${className}` : ''}`}>{children}</div>
);
