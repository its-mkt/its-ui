import React, { useLayoutEffect, useRef } from 'react';
import { Dialog } from 'radix-ui';
import { icons } from './Icon';

/** 창 크기 — md: 기본(26rem, 가운데 정렬) · lg: 넓게(34rem, 왼쪽 정렬) · full: 화면을 거의 다 덮음 */
export type ModalSize = 'md' | 'lg' | 'full';

export interface ModalProps {
  /** 열려 있는지 — false 면 아무것도 그리지 않는다 */
  open: boolean;
  /** 바탕·닫기 버튼·Esc 로 닫을 때 */
  onClose: () => void;
  /** 창 제목 — 주면 맨 위에 h2 로 그리고 창 이름(aria-labelledby)으로 잇는다 */
  title?: React.ReactNode;
  /** 제목 아래 설명 — 주면 흐린 글자로 그리고 창 설명(aria-describedby)으로 잇는다 */
  description?: React.ReactNode;
  /** 제목을 직접 그릴 때 그 요소의 id (title 을 주면 필요 없다) */
  labelledBy?: string;
  /** 창 크기 — md(기본) 26rem 가운데 정렬 · lg 34rem 왼쪽 정렬 · full 화면 가장자리 1.25rem 만 남기고 덮음 */
  size?: ModalSize;
  /** 카드에 덧붙일 클래스 (기본 its-card its-modal 뒤에 붙는다) */
  className?: string;
  /** false 면 닫기 버튼·Esc·바탕 클릭으로 닫지 않는다 (권한 확인 중처럼 기다려야 하는 창) */
  dismissible?: boolean;
  /** 바탕에 덧붙일 클래스 (기본 its-modal-backdrop 뒤에 붙는다) */
  backdropClassName?: string;
  children: React.ReactNode;
}

/**
 * 화면 위에 띄우는 창 (Radix Dialog) — 흐린 바탕 + 가운데 카드 + 오른쪽 위 닫기 버튼.
 * 바탕을 누르거나 Esc 를 누르면 닫히고, 열려 있는 동안 포커스를 창 안에 가두며 닫으면 연 버튼으로 포커스를 돌려준다
 * (로그인 창·내 계정 설정). 실행 전 확인만 받으면 ConfirmDialog
 */
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  description,
  labelledBy,
  size = 'md',
  className,
  dismissible = true,
  backdropClassName,
  children,
}) => {
  // 연 요소(버튼 등)를 기억했다가 닫을 때 포커스를 돌려준다 — Dialog.Trigger 를 쓰지 않아 Radix 는 돌아갈 곳을 모른다.
  // useLayoutEffect 는 Radix FocusScope 가 창 안으로 포커스를 옮기기(useEffect) 전에 돈다
  const returnFocus = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (open && typeof document !== 'undefined') returnFocus.current = document.activeElement as HTMLElement | null;
  }, [open]);

  // 막을 때는 Radix 의 닫기 동작(Esc·바깥 누름)을 취소한다
  const block = (e: Event) => {
    if (!dismissible) e.preventDefault();
  };

  // title 이 없으면 Radix 는 aria-labelledby 를 붙이지 않으므로, labelledBy 를 줬을 때만 직접 잇는다
  // (키를 undefined 로 넘기면 Radix 기본값을 덮어 버리므로 필요할 때만 넣는다)
  const labelProps = title == null && labelledBy ? { 'aria-labelledby': labelledBy } : {};

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && dismissible && onClose()}>
      <Dialog.Portal>
        {/* Radix 는 바탕(Overlay)과 카드(Content)를 형제로 두지만, 카드를 바탕 안에 넣어(Radix 지원)
            예전과 같은 DOM(바탕 > 카드)과 바탕의 flex 가운데 정렬·긴 창 바탕 스크롤을 그대로 쓴다 */}
        <Dialog.Overlay className={`its-modal-backdrop${backdropClassName ? ` ${backdropClassName}` : ''}`}>
          <Dialog.Content
            className={`its-card its-modal${size !== 'md' ? ` its-modal-${size}` : ''}${className ? ` ${className}` : ''}`}
            aria-modal="true"
            {...labelProps}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              const el = returnFocus.current;
              if (el && el.isConnected && el !== document.body) el.focus({ preventScroll: true });
            }}
            onEscapeKeyDown={block}
            onPointerDownOutside={block}
            onInteractOutside={block}
          >
            {dismissible && (
              <Dialog.Close className="its-modal-close" aria-label="닫기">
                <icons.close size="1rem" aria-hidden="true" />
              </Dialog.Close>
            )}
            {title != null && (
              <Dialog.Title className="its-modal-title">
                {title}
              </Dialog.Title>
            )}
            {description != null && (
              <Dialog.Description className="its-modal-description">{description}</Dialog.Description>
            )}
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
