import React, { useId, useRef, useState } from 'react';
import { icons } from './Icon';
import { cx } from '../utils/cx';

export interface FileDropProps {
  /** 고르거나 끌어 놓은 파일 (accept 에 맞는 것만, multiple 이 아니면 하나) */
  onFiles: (files: File[]) => void;
  /** 받을 파일 (input accept 와 같은 형식: '.psd' · 'image/*' · '.html,text/html') */
  accept?: string;
  /** 여러 개 받기 */
  multiple?: boolean;
  /** accept 에 맞지 않아 뺀 파일. 주지 않으면 조용히 뺀다 */
  onReject?: (files: File[]) => void;
  /** 큰 글자 안내 */
  title?: React.ReactNode;
  /** 그 아래 강조색 글자 */
  sub?: React.ReactNode;
  /** 맨 아래 흐린 설명 (파일이 어디로 가는지 등) */
  hint?: React.ReactNode;
  /** md: 첫 화면의 큰 칸 · sm: 카드 안 한 줄 칸 */
  size?: 'md' | 'sm';
  /** 받지 않는 상태 (흐리게, 눌러도 열리지 않음) */
  disabled?: boolean;
  /** 처리 중. 주면 안내 대신 이 내용(Spinner·단계 표시 등)을 보이고 받지 않는다 */
  busy?: React.ReactNode;
  /** 읽기 이름 (기본 title 글자) */
  'aria-label'?: string;
  className?: string;
}

/** accept 한 항목이 파일과 맞는지: 확장자(.psd) · 종류(image/*) · 정확한 종류(text/html) */
const matches = (file: File, accept?: string) => {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean)
    .some((a) => (a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a));
};

/**
 * 파일을 끌어 놓거나 눌러서 고르는 칸. 누르기·Enter·Space 로 파일 창이 열리고,
 * 끌어 오는 동안 테두리가 강조색으로 바뀐다. 파일 올리기 자체(서버 전송)는 쓰는 쪽에서 한다
 */
export const FileDrop: React.FC<FileDropProps> = ({
  onFiles,
  accept,
  multiple,
  onReject,
  title = '파일을 여기에 끌어다 놓으세요',
  sub = '또는 파일 선택',
  hint,
  size = 'md',
  disabled,
  busy,
  'aria-label': ariaLabel,
  className,
}) => {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const hintId = useId();
  const blocked = disabled || busy != null;

  const take = (list: FileList | null) => {
    if (blocked || !list?.length) return;
    const all = [...list];
    const ok = all.filter((f) => matches(f, accept));
    const bad = all.filter((f) => !ok.includes(f));
    if (bad.length) onReject?.(bad);
    const picked = multiple ? ok : ok.slice(0, 1);
    if (picked.length) onFiles(picked);
  };
  const open = () => {
    if (!blocked) input.current?.click();
  };

  return (
    <div
      className={cx('its-file-drop', size === 'sm' && 'sm', over && 'over', disabled && 'disabled', busy != null && 'busy', className)}
      role="button"
      tabIndex={blocked ? -1 : 0}
      aria-disabled={blocked || undefined}
      aria-busy={busy != null || undefined}
      aria-label={ariaLabel ?? (typeof title === 'string' ? title : undefined)}
      aria-describedby={hint != null ? hintId : undefined}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
      onDragOver={(e) => {
        // 여기서 받는다는 표시. 받지 않는 상태면 커서가 「놓을 수 없음」
        e.preventDefault();
        e.dataTransfer.dropEffect = blocked ? 'none' : 'copy';
        if (!blocked) setOver(true);
      }}
      onDragLeave={(e) => {
        // 안쪽 글자 위로 옮길 때는 그대로 둔다
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        take(e.dataTransfer.files);
      }}
    >
      {busy != null ? (
        <div className="its-file-drop-busy">{busy}</div>
      ) : (
        <>
          <icons.fileUpload className="its-file-drop-icon" aria-hidden="true" />
          <span className="its-file-drop-text">
            <span className="its-file-drop-title">{title}</span>
            {sub != null && <span className="its-file-drop-sub">{sub}</span>}
          </span>
          {hint != null && (
            <span id={hintId} className="its-file-drop-hint">
              {hint}
            </span>
          )}
        </>
      )}
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        tabIndex={-1}
        onChange={(e) => {
          take(e.target.files);
          // 같은 파일을 다시 골라도 onChange 가 오게 비운다
          e.target.value = '';
        }}
      />
    </div>
  );
};
