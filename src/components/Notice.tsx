import React from 'react';
import { icons } from './Icon';
import { cx } from '../utils/cx';

export interface NoticeProps {
  /** ok: 성공(초록) · warn: 주의(주황) · error: 실패(빨강) · info: 알림(강조색) */
  tone: 'ok' | 'warn' | 'error' | 'info';
  /**
   * 스크린 리더 역할. 기본은 ok·info 면 status(조용히 읽음), warn·error 면 alert(바로 읽음).
   * note: 늘 있는 설명 · none: 역할 없음 (처음부터 화면에 있는 안내를 소리 내 읽지 않게)
   */
  role?: 'alert' | 'status' | 'note' | 'none';
  /** 굵은 제목 줄. 주면 본문은 보통 굵기로 아래 줄에 놓인다 */
  title?: React.ReactNode;
  /** 오른쪽 실행 버튼 자리 (Button size="sm" 등). "다시 로그인" 처럼 바로 이어 할 일 */
  action?: React.ReactNode;
  /** 주면 오른쪽에 닫기(×) 버튼이 생긴다. 숨기는 것은 쓰는 쪽 상태로 한다 */
  onDismiss?: () => void;
  /** 닫기 버튼 읽기 이름 */
  dismissLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/** 저장·연결 결과처럼 화면 안에 남겨 두는 안내 박스. 잠깐 띄우고 사라질 알림은 showToast */
export const Notice: React.FC<NoticeProps> = ({
  tone,
  role,
  title,
  action,
  onDismiss,
  dismissLabel = '안내 닫기',
  className,
  children,
}) => {
  const Icon = tone === 'ok' ? icons.success : tone === 'info' ? icons.info : icons.warning;
  const autoRole = tone === 'ok' || tone === 'info' ? 'status' : 'alert';
  const resolved = role ?? autoRole;
  return (
    <div className={cx('its-notice', tone, title != null && 'titled', className)} role={resolved === 'none' ? undefined : resolved}>
      <Icon size="1rem" aria-hidden="true" />
      {title != null ? (
        <span className="its-notice-body">
          <strong className="its-notice-title">{title}</strong>
          {children != null && <span className="its-notice-text">{children}</span>}
        </span>
      ) : (
        <span>{children}</span>
      )}
      {action != null && <span className="its-notice-action">{action}</span>}
      {onDismiss && (
        <button type="button" className="its-notice-close" aria-label={dismissLabel} onClick={onDismiss}>
          <icons.close size="0.875rem" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
