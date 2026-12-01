import React from 'react';
import { icons } from './Icon';

export interface NoticeProps {
  /** ok: 성공(초록) · warn: 주의(주황) · error: 실패(빨강) · info: 알림(강조색) */
  tone: 'ok' | 'warn' | 'error' | 'info';
  /**
   * 스크린 리더 역할 — 기본은 ok·info 면 status(조용히 읽음), warn·error 면 alert(바로 읽음).
   * note: 늘 있는 설명 · none: 역할 없음 (처음부터 화면에 있는 안내를 소리 내 읽지 않게)
   */
  role?: 'alert' | 'status' | 'note' | 'none';
  className?: string;
  children: React.ReactNode;
}

/** 저장·연결 결과처럼 화면 안에 남겨 두는 안내 박스. 잠깐 띄우고 사라질 알림은 showToast */
export const Notice: React.FC<NoticeProps> = ({ tone, role, className, children }) => {
  const Icon = tone === 'ok' ? icons.success : tone === 'info' ? icons.info : icons.warning;
  const autoRole = tone === 'ok' || tone === 'info' ? 'status' : 'alert';
  const resolved = role ?? autoRole;
  return (
    <div className={`its-notice ${tone}${className ? ` ${className}` : ''}`} role={resolved === 'none' ? undefined : resolved}>
      <Icon size="1rem" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
};
