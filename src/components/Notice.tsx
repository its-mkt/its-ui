import React from 'react';
import { icons } from './Icon';

export interface NoticeProps {
  /** ok: 성공(초록) · warn: 주의(주황) · error: 실패(빨강) */
  tone: 'ok' | 'warn' | 'error';
  className?: string;
  children: React.ReactNode;
}

/** 저장·연결 결과처럼 화면 안에 남겨 두는 안내 박스. 잠깐 띄우고 사라질 알림은 showToast */
export const Notice: React.FC<NoticeProps> = ({ tone, className, children }) => {
  const Icon = tone === 'ok' ? icons.success : icons.warning;
  return (
    <div className={`its-notice ${tone}${className ? ` ${className}` : ''}`} role={tone === 'ok' ? 'status' : 'alert'}>
      <Icon size="1rem" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
};
