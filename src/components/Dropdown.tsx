import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { icons } from './Icon';

export interface DropdownOption<T extends string | number> {
  value: T;
  label: React.ReactNode;
  /** 목록에서만 라벨 뒤에 흐리게 붙는 보조 표시 (예: 하위 항목 개수) — 선택된 값 표시에는 나오지 않는다 */
  hint?: React.ReactNode;
  title?: string;
  disabled?: boolean;
}

/** 옵션 묶음 — 목록에 고를 수 없는 묶음 제목과 구분선을 그리고 그 아래에 options 를 둔다 */
export interface DropdownGroup<T extends string | number> {
  /** 묶음 제목 (고를 수 없음) */
  group: string;
  /** 묶음 안 옵션 */
  options: DropdownOption<T>[];
}

/** 목록 한 칸 — 옵션 또는 옵션 묶음 */
export type DropdownItem<T extends string | number> = DropdownOption<T> | DropdownGroup<T>;

const isGroup = <T extends string | number>(o: DropdownItem<T>): o is DropdownGroup<T> => 'group' in o && Array.isArray((o as DropdownGroup<T>).options);

export interface DropdownProps<T extends string | number> {
  /** 고를 옵션 — { group, options } 묶음을 섞어 넣으면 묶음 제목·구분선이 생긴다 */
  options: DropdownItem<T>[];
  value: T;
  onChange: (value: T) => void;
  /** 무엇을 고르는 목록인지 (스크린 리더) */
  'aria-label'?: string;
  /** @deprecated aria-label 을 쓴다 (광고 인사이트 호환) */
  ariaLabel?: string;
  className?: string;
  id?: string;
  disabled?: boolean;
  /** 고른 값이 목록에 없을 때 트리거에 흐리게 보일 글자 (예: "매체 선택") */
  placeholder?: React.ReactNode;
  /** 트리거에 선택된 라벨 대신 보일 내용 (예: 상태 뱃지) — 없으면 선택된 항목의 label */
  valueLabel?: React.ReactNode;
  /** 스크롤 영역(표 등) 안에서 목록이 잘리지 않게 화면 기준으로 띄운다. 공간이 모자라면 위로 펼치고, 바깥을 스크롤하면 닫는다 */
  fixedMenu?: boolean;
}

/**
 * 대시보드 톤에 맞춘 드롭다운 (기본 select 의 OS 목록 대신). 바깥 클릭·Esc 로 닫고 ↑↓·Home·End·Enter 로 고른다.
 * 옵션 묶음({ group, options })을 넣으면 묶음 제목은 건너뛰고 옵션만 오간다. Modal 같은 Radix 창 안에서 Esc 는 목록만 닫는다
 */
export function Dropdown<T extends string | number>({
  options: items,
  value,
  onChange,
  'aria-label': ariaLabelProp,
  ariaLabel: ariaLabelLegacy,
  className,
  id,
  disabled,
  fixedMenu,
  valueLabel,
  placeholder,
}: DropdownProps<T>): React.ReactElement {
  const ariaLabel = ariaLabelProp ?? ariaLabelLegacy;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  // 키보드 이동·선택은 묶음을 펼친 옵션 목록 기준 (묶음 제목은 칸이 아니다)
  const options = useMemo(() => items.flatMap((o) => (isGroup(o) ? o.options : [o])), [items]);

  const selectedIdx = options.findIndex((o) => o.value === value);
  const selected = options[selectedIdx];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    listRef.current?.focus({ preventScroll: true });
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // 화면 기준 위치 — 그리기 전에 재서 아래에 안 들어가면 공간이 더 넓은 쪽으로 펼친다
  useLayoutEffect(() => {
    if (!fixedMenu) return;
    if (!open) {
      setMenuStyle(undefined);
      return;
    }
    if (!triggerRef.current || !listRef.current) return;
    const GAP = 4;
    const MARGIN = 8;
    const t = triggerRef.current.getBoundingClientRect();
    const { offsetHeight, offsetWidth } = listRef.current;
    const below = window.innerHeight - t.bottom - GAP - MARGIN;
    const above = t.top - GAP - MARGIN;
    const down = offsetHeight <= below || below >= above;
    setMenuStyle({
      position: 'fixed',
      left: Math.max(MARGIN, Math.min(t.left, window.innerWidth - offsetWidth - MARGIN)),
      minWidth: t.width,
      maxHeight: Math.min(offsetHeight, down ? below : above),
      top: down ? t.bottom + GAP : 'auto',
      bottom: down ? 'auto' : window.innerHeight - t.top + GAP,
    });
  }, [open, fixedMenu]);

  // 화면 기준으로 띄운 목록은 트리거를 따라가지 않으므로 바깥이 스크롤되면 닫는다
  useEffect(() => {
    if (!open || !fixedMenu) return;
    const startTop = triggerRef.current?.getBoundingClientRect().top ?? 0;
    const onScroll = (e: Event) => {
      if (listRef.current?.contains(e.target as Node)) return;
      // 스크롤 이벤트만으로 닫지 않는다 — 트리거가 실제로 움직였을 때만 (열면서 생기는 이벤트에 바로 닫히지 않게)
      if (Math.abs((triggerRef.current?.getBoundingClientRect().top ?? startTop) - startTop) > 1) setOpen(false);
    };
    const onResize = () => setOpen(false);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open, fixedMenu]);

  // Esc 는 목록만 닫는다 — Radix Dialog(Modal·ConfirmDialog 등)의 DismissableLayer 는 document 에 capture 단계로
  // keydown 을 듣기 때문에, React 의 onKeyDown(Capture) 에서 stopPropagation 해도 이미 늦다 (React 는 root 에서 듣고,
  // capture 는 window → document → … 순서라 document 리스너가 먼저 돈다). 그래서 목록이 열려 있는 동안만 그보다 앞인
  // window capture 에서 이 드롭다운 안에서 난 Esc 를 받아 전파를 끊고 목록을 닫는다 (창은 열린 채로 남는다)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !rootRef.current?.contains(e.target as Node)) return;
      e.stopPropagation();
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);

  // 키보드로 옮긴 항목이 목록 밖이면 보이게 스크롤
  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const openList = () => {
    setActive(selectedIdx);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const pick = (idx: number) => {
    const opt = options[idx];
    if (!opt || opt.disabled) return;
    close();
    if (opt.value !== value) onChange(opt.value);
  };

  const step = (from: number, dir: 1 | -1) => {
    for (let i = from + dir; i >= 0 && i < options.length; i += dir) {
      if (!options[i].disabled) return i;
    }
    return from;
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') setActive((a) => step(a, 1));
    else if (e.key === 'ArrowUp') setActive((a) => step(a, -1));
    else if (e.key === 'Home') setActive(step(-1, 1));
    else if (e.key === 'End') setActive(step(options.length, -1));
    else if (e.key === 'Enter' || e.key === ' ') pick(active);
    else if (e.key === 'Escape' || e.key === 'Tab') close(); // Esc 는 보통 위 window 리스너가 먼저 처리한다
    else return;
    e.preventDefault();
  };

  const renderOption = (o: DropdownOption<T>, i: number) => (
    <div
      key={String(o.value)}
      id={`${listId}-${i}`}
      data-idx={i}
      role="option"
      aria-selected={o.value === value}
      aria-disabled={o.disabled || undefined}
      title={o.title}
      className={`its-dropdown-opt${o.value === value ? ' on' : ''}${i === active ? ' active' : ''}${o.disabled ? ' disabled' : ''}`}
      onMouseEnter={() => !o.disabled && setActive(i)}
      onClick={() => pick(i)}
    >
      <span>
        {o.label}
        {o.hint != null && <span className="its-dropdown-opt-hint">{o.hint}</span>}
      </span>
      {o.value === value && <icons.check className="its-dropdown-check" strokeWidth={2.5} aria-hidden="true" />}
    </div>
  );

  // 묶음은 구분선 + 고를 수 없는 제목 + role="group" 으로 감싼 옵션. 묶음 뒤에 낱 옵션이 오면 구분선을 하나 더 넣는다
  const renderItems = () => {
    let idx = 0;
    return items.map((o, n) => {
      const sep = n > 0 && (isGroup(o) || isGroup(items[n - 1])) ? <div className="its-dropdown-separator" role="presentation" /> : null;
      if (!isGroup(o)) {
        const el = renderOption(o, idx++);
        return sep ? <React.Fragment key={`opt-${String(o.value)}`}>{sep}{el}</React.Fragment> : el;
      }
      const headId = `${listId}-g${n}`;
      return (
        <React.Fragment key={`group-${n}-${o.group}`}>
          {sep}
          <div role="group" aria-labelledby={headId}>
            <div className="its-dropdown-group" id={headId} role="presentation">
              {o.group}
            </div>
            {o.options.map((opt) => renderOption(opt, idx++))}
          </div>
        </React.Fragment>
      );
    });
  };

  return (
    <div className={`its-dropdown${open ? ' open' : ''}${disabled ? ' disabled' : ''}${className ? ` ${className}` : ''}`} ref={rootRef} id={id}>
      <button
        type="button"
        className="its-dropdown-trigger"
        data-btn="dd-trigger"
        ref={triggerRef}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => (open ? close() : openList())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            openList();
          }
        }}
      >
        <span className="its-dropdown-value">
          {valueLabel ?? selected?.label ?? (placeholder != null && <span className="its-muted">{placeholder}</span>)}
        </span>
        <icons.chevronDown className="its-dropdown-chev" strokeWidth={2.25} aria-hidden="true" />
      </button>

      {open && (
        <div
          className="its-dropdown-menu"
          role="listbox"
          id={listId}
          ref={listRef}
          tabIndex={-1}
          style={fixedMenu ? menuStyle ?? { position: 'fixed', visibility: 'hidden', minWidth: 0 } : undefined}
          aria-label={ariaLabel}
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          onKeyDown={onListKey}
        >
          {renderItems()}
        </div>
      )}
    </div>
  );
}
