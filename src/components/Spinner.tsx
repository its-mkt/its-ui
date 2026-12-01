import React from 'react';
import { cx } from '../utils/cx';

export interface SpinnerProps {
  /** 크기 — sm 0.875rem · md 1rem(기본) · lg 1.5rem */
  size?: 'sm' | 'md' | 'lg';
  /** 스크린 리더가 읽는 글자 (기본 "불러오는 중"). 버튼 안처럼 옆에 이미 글자가 있으면 null */
  label?: string | null;
  className?: string;
}

/** 돌아가는 고리 — 버튼 저장 중·작은 영역 불러오는 중. 화면 전체를 불러올 때는 Skeleton 을 쓴다 */
export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', label = '불러오는 중', className }) => (
  <span
    className={cx('its-spinner', size, className)}
    role={label ? 'status' : undefined}
    aria-hidden={label ? undefined : true}
  >
    {label && <span className="its-sr-only">{label}</span>}
  </span>
);
