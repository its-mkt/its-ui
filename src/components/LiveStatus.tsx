import React from 'react';
import { cx } from '../utils/cx';

export interface LiveStatusProps {
  /** 지금 하고 있는 일 ("동기화 중…" · "승인 여부를 자동으로 확인하고 있습니다") */
  children: React.ReactNode;
  /** 흐린 둥근 바탕에 담는다 (화면 가운데 홀로 놓일 때) */
  pill?: boolean;
  /** 스크린 리더에 알릴지 (기본 status: 바뀌면 조용히 읽음) */
  role?: 'status' | 'none';
  className?: string;
}

/**
 * 깜빡이는 점 + 글자로 "지금 진행 중" 을 알리는 상태 줄 (동기화 중 · 자동 확인 중).
 * 끝이 정해진 작업은 Progress, 잠깐 기다림은 Spinner. 움직임 줄이기 설정이면 점이 멈춘다
 */
export const LiveStatus: React.FC<LiveStatusProps> = ({ children, pill, role = 'status', className }) => (
  <span className={cx('its-live-status', pill && 'pill', className)} role={role === 'none' ? undefined : role}>
    <i className="its-live-status-dot" aria-hidden="true" />
    {children}
  </span>
);
