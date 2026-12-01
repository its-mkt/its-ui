import React, { useEffect, useId } from 'react';
import { icons } from './Icon';

export interface ModalProps {
  /** 열려 있는지 — false 면 아무것도 그리지 않는다 */
  open: boolean;
  /** 바탕·닫기 버튼·Esc 로 닫을 때 */
  onClose: () => void;
  /** 창 제목 — 주면 맨 위에 h2 로 그리고 창 이름(aria-labelledby)으로 잇는다 */
  title?: React.ReactNode;
  /** 제목을 직접 그릴 때 그 요소의 id (title 을 주면 필요 없다) */
  labelledBy?: string;
  /** 카드에 덧붙일 클래스 (기본 its-card its-modal 뒤에 붙는다) */
  className?: string;
  /** false 면 닫기 버튼·Esc·바탕 클릭으로 닫지 않는다 (권한 확인 중처럼 기다려야 하는 창) */
  dismissible?: boolean;
  /** 바탕에 덧붙일 클래스 (기본 its-modal-backdrop 뒤에 붙는다) */
  backdropClassName?: string;
  children: React.ReactNode;
}

/**
 * 화면 위에 띄우는 창 — 흐린 바탕 + 가운데 카드 + 오른쪽 위 닫기 버튼.
 * 바탕을 누르거나 Esc 를 누르면 닫힌다 (로그인 창·내 계정 설정). 실행 전 확인만 받으면 ConfirmDialog
 */
export const Modal: React.FC<ModalProps> = ({ open, onClose, title, labelledBy, className, dismissible = true, backdropClassName, children }) => {
  const autoId = useId();
  const titleId = title != null ? `${autoId}-title` : labelledBy;

  useEffect(() => {
    if (!open || !dismissible) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, dismissible]);

  if (!open) return null;

  return (
    <div className={`its-modal-backdrop${backdropClassName ? ` ${backdropClassName}` : ''}`} onMouseDown={(e) => dismissible && e.target === e.currentTarget && onClose()}>
      <div className={`its-card its-modal${className ? ` ${className}` : ''}`} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        {dismissible && (
          <button type="button" className="its-modal-close" aria-label="닫기" onClick={onClose}>
            <icons.close size="1rem" aria-hidden="true" />
          </button>
        )}
        {title != null && (
          <h2 id={titleId} className="its-modal-title">
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
};
