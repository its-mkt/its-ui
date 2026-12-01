import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Dialog } from 'radix-ui';
import { icons } from './Icon';
import { TextInput } from './TextInput';

export interface SearchDialogProps {
  /** 열려 있는지 */
  open: boolean;
  /** 바탕·닫기 버튼·Esc 로 닫을 때 */
  onClose: () => void;
  /** 입력한 검색어 */
  query: string;
  /** 검색어를 바꿀 때 */
  onQueryChange: (query: string) => void;
  /** Enter 를 누를 때 (앞뒤 공백을 뺀 검색어, 비어 있으면 부르지 않는다) */
  onSubmit?: (query: string) => void;
  /** 입력칸 안내 글 */
  placeholder?: string;
  /** 창 이름 (스크린 리더) */
  label?: string;
  /** 입력칸 아래 줄 — 목록에서 골라 찾는 단계 선택 등 (SegmentedControl · Dropdown) */
  scope?: React.ReactNode;
  /** 오른쪽 칸 — 즐겨찾기·최근 검색어 (SearchGroup). 있으면 창이 넓어진다 */
  aside?: React.ReactNode;
  /** 맨 아래 줄 — SearchMore("Enter로 전체 보기") */
  footer?: React.ReactNode;
  /** 카드에 덧붙일 클래스 */
  className?: string;
  /** 결과 — SearchHint · SearchSummary · SearchResults > SearchGroup > SearchItem */
  children?: React.ReactNode;
}

const ROW = '.its-search-dialog-row:not(:disabled)';

/**
 * 검색 창 (Radix Dialog) — 위쪽에 뜨는 카드 + 입력칸 + 결과 + 오른쪽 최근 검색어 칸.
 * 결과를 미리 보여 주고 Enter 로 결과 화면에 가는 '빠른 검색'. 열기 단축키는 useSearchHotkey (Ctrl·⌘ + K).
 * 입력칸에서 ↓ ↑ 로 결과 줄을 오가고, Esc 로 닫는다
 */
export const SearchDialog: React.FC<SearchDialogProps> = ({
  open,
  onClose,
  query,
  onQueryChange,
  onSubmit,
  placeholder = '검색',
  label = '검색',
  scope,
  aside,
  footer,
  className,
  children,
}) => {
  // 연 버튼으로 포커스를 돌려준다 (Modal 과 같은 방식)
  const returnFocus = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (open && typeof document !== 'undefined') returnFocus.current = document.activeElement as HTMLElement | null;
  }, [open]);

  const input = useRef<HTMLInputElement>(null);

  // ↓ ↑ — 입력칸과 결과 줄 사이를 오간다 (Tab 도 그대로 된다)
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    if (e.nativeEvent.isComposing) return;
    const rows = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(ROW));
    if (!rows.length) return;
    const at = rows.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    if (e.key === 'ArrowDown') rows[at < 0 ? 0 : Math.min(at + 1, rows.length - 1)].focus();
    else if (at <= 0) input.current?.focus();
    else rows[at - 1].focus();
  };

  const q = query.trim();

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="its-modal-backdrop its-search-backdrop">
          <Dialog.Content
            className={`its-card its-search-dialog${aside ? ' has-history' : ''}${className ? ` ${className}` : ''}`}
            aria-modal="true"
            aria-describedby={undefined}
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              input.current?.focus();
            }}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              const el = returnFocus.current;
              if (el && el.isConnected && el !== document.body) el.focus({ preventScroll: true });
            }}
            onKeyDown={onKeyDown}
          >
            <Dialog.Title className="its-sr-only">{label}</Dialog.Title>
            <form
              className="its-search-dialog-form"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                if (q) onSubmit?.(q);
              }}
            >
              <icons.search size="1.125rem" aria-hidden="true" />
              <TextInput
                ref={input}
                className="its-search-dialog-input"
                type="search"
                placeholder={placeholder}
                aria-label="검색어"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                autoComplete="off"
                enterKeyHint="search"
              />
              <Dialog.Close className="its-search-dialog-close" aria-label="닫기">
                <icons.close size="1rem" aria-hidden="true" />
              </Dialog.Close>
            </form>
            {scope != null && (
              <div className="its-search-dialog-scope" role="group" aria-label="단계 선택 검색">
                {scope}
              </div>
            )}
            <div className="its-search-dialog-body">
              <div className="its-search-dialog-main">{children}</div>
              {aside != null && (
                <aside className="its-search-dialog-history" aria-label="즐겨찾기와 최근 검색어">
                  {aside}
                </aside>
              )}
            </div>
            {footer}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

/** 결과가 없을 때·처음 열었을 때 안내 글 */
export const SearchHint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="its-search-dialog-hint">{children}</p>
);

/** 결과 위 한 줄 요약 — 굵은 글자(b)는 진하게 */
export const SearchSummary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="its-search-dialog-summary">{children}</p>
);

/** 결과 묶음을 감싸는 스크롤 칸 */
export const SearchResults: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="its-search-dialog-results">{children}</div>
);

export interface SearchGroupProps {
  /** 묶음 제목 */
  title: React.ReactNode;
  /** 제목 옆 개수 */
  count?: React.ReactNode;
  /** 제목 오른쪽 버튼 — "전체 삭제" 등 (SearchGroupAction) */
  action?: React.ReactNode;
  /** 덧붙일 클래스 */
  className?: string;
  /** SearchItem 목록 */
  children: React.ReactNode;
}

/** 결과·최근 검색어 묶음 — 작은 제목 + 줄 목록 */
export const SearchGroup: React.FC<SearchGroupProps> = ({ title, count, action, className, children }) => (
  <section className={`its-search-dialog-group${action ? ' its-search-dialog-recent' : ''}${className ? ` ${className}` : ''}`}>
    <h3>
      {title}
      {count != null && <span> {count}</span>}
      {action}
    </h3>
    {children}
  </section>
);

/** 묶음 제목 오른쪽 글자 버튼 — "전체 삭제" */
export const SearchGroupAction: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, type = 'button', ...rest }) => (
  <button {...rest} type={type} className={`its-search-dialog-recent-clear${className ? ` ${className}` : ''}`} />
);

export interface SearchItemProps {
  /** 이름 (넘치면 말줄임) */
  name: React.ReactNode;
  /** 오른쪽 흐린 글자 — 금액·날짜·분류 */
  meta?: React.ReactNode;
  /** 이름 앞 아이콘 — 최근 검색어는 "time", 즐겨찾기는 "search" */
  icon?: React.ReactNode;
  /** 누를 때 (Enter 도 같다) */
  onSelect: () => void;
  /** 줄 오른쪽 작은 버튼 — 즐겨찾기 별·삭제 (SearchItemAction) */
  actions?: React.ReactNode;
  /** 줄 버튼에 덧붙일 클래스 */
  className?: string;
}

/** 결과 한 줄 — 누르면 그 결과로 간다. actions 를 주면 오른쪽에 작은 버튼을 둔다 (최근 검색어 줄) */
export const SearchItem: React.FC<SearchItemProps> = ({ name, meta, icon, onSelect, actions, className }) => {
  const row = (
    <button type="button" className={`its-search-dialog-row${className ? ` ${className}` : ''}`} onClick={onSelect}>
      {icon}
      <span className="its-search-dialog-name">{name}</span>
      {meta != null && <span className="its-search-dialog-meta">{meta}</span>}
    </button>
  );
  if (actions == null) return row;
  return (
    <div className="its-search-dialog-recent-row">
      {row}
      <span className="its-search-dialog-recent-actions">{actions}</span>
    </div>
  );
};

export interface SearchItemActionProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 버튼 이름 (스크린 리더) — "최근 검색어 ○○ 삭제" */
  'aria-label': string;
  /** 아이콘 */
  icon: React.ReactNode;
  /** 켜짐 — 즐겨찾기 별처럼 누를 때마다 바뀌는 버튼 (aria-pressed 로도 알린다) */
  on?: boolean;
}

/** 줄 오른쪽 작은 아이콘 버튼 — 즐겨찾기 별(on)·최근 검색어 삭제 */
export const SearchItemAction: React.FC<SearchItemActionProps> = ({ icon, on, className, type = 'button', ...rest }) => (
  <button
    {...rest}
    type={type}
    aria-pressed={on}
    className={`its-search-dialog-recent-action${on ? ' on' : ''}${className ? ` ${className}` : ''}`}
  >
    {icon}
  </button>
);

/** 맨 아래 강조 줄 — "Enter로 전체 보기 →" */
export const SearchMore: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
  <button type="button" className="its-search-dialog-more" onClick={onClick}>
    <span>{children}</span>
    <icons.arrowRight size="0.875rem" aria-hidden="true" />
  </button>
);

/**
 * 검색 단축키 — Ctrl·⌘ + K 를 누르면 open() 을 부른다.
 * 한글 입력 상태에서도 되도록 글자 대신 키 위치(KeyK)로 본다
 */
export function useSearchHotkey(open: () => void, enabled = true): void {
  const fn = useRef(open);
  fn.current = open;
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.code === 'KeyK') {
        e.preventDefault();
        fn.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}
