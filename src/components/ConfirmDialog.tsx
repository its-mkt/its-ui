import React, { useState } from 'react';
import { AlertDialog } from 'radix-ui';
import { icons } from './Icon';
import { Spinner } from './Spinner';

export interface ConfirmDialogProps {
  open: boolean;
  /** 열림 상태가 바뀔 때 (취소·Esc 로 닫힐 때 false) */
  onOpenChange: (open: boolean) => void;
  /** 질문 제목 — "회원을 삭제할까요?" 처럼 할 일을 묻는다 */
  title: React.ReactNode;
  /** 결과 설명 — 되돌릴 수 있는지 알려 준다 */
  description?: React.ReactNode;
  /** 실행 버튼 글자 — "확인" 대신 동사로 ("삭제", "승인") */
  confirmLabel?: string;
  /** 취소 버튼 글자 */
  cancelLabel?: string;
  /** 삭제처럼 되돌릴 수 없는 일 — 실행 버튼이 빨간색, 경고 아이콘 */
  danger?: boolean;
  /**
   * 실행 버튼을 눌렀을 때. 그냥 함수면 바로 닫히고,
   * Promise 를 돌려주면 끝날 때까지 버튼에 돌아가는 고리를 보이고 기다렸다가 닫는다 (실패해 throw 하면 창을 열어 둔다)
   */
  onConfirm: () => unknown;
}

/**
 * 실행 전에 한 번 더 묻는 창 (Radix AlertDialog) — 바탕을 눌러도 닫히지 않고 취소·실행 중 하나를 골라야 한다.
 * 처음 포커스는 취소 버튼에 둔다 (Enter 를 잘못 눌러 실행되지 않게). 표 줄 안 가벼운 확인은 ActionMenu 의 confirmLabel
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = '확인',
  cancelLabel = '취소',
  danger,
  onConfirm,
}) => {
  const [busy, setBusy] = useState(false);

  const run = async (e: React.MouseEvent) => {
    const result = onConfirm();
    if (!(result instanceof Promise)) return; // 바로 닫힌다 (Action 기본 동작)
    e.preventDefault();
    setBusy(true);
    try {
      await result;
      onOpenChange(false);
    } catch {
      /* 실패하면 창을 열어 둔다 — 알림은 onConfirm 쪽에서 띄운다 */
    } finally {
      setBusy(false);
    }
  };

  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="its-modal-backdrop its-dialog-backdrop" />
        <AlertDialog.Content className={`its-card its-modal its-confirm${danger ? ' danger' : ''}`}>
          {danger && (
            <span className="its-confirm-icon" aria-hidden="true">
              <icons.warning size="1.25rem" />
            </span>
          )}
          <AlertDialog.Title asChild>
            <h2>{title}</h2>
          </AlertDialog.Title>
          {description != null ? (
            <AlertDialog.Description asChild>
              <p>{description}</p>
            </AlertDialog.Description>
          ) : (
            <AlertDialog.Description className="its-sr-only">{typeof title === 'string' ? title : '확인'}</AlertDialog.Description>
          )}
          <div className="its-confirm-actions">
            <AlertDialog.Cancel className="its-btn" disabled={busy}>
              {cancelLabel}
            </AlertDialog.Cancel>
            <AlertDialog.Action
              className={`its-btn acc${danger ? ' danger' : ''}${busy ? ' its-btn-icon' : ''}`}
              disabled={busy}
              aria-busy={busy || undefined}
              onClick={run}
            >
              {busy && <Spinner size="sm" label={null} />}
              {busy ? <span>{confirmLabel}</span> : confirmLabel}
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};
