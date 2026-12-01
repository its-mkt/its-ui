import React, { useState } from 'react';
import { DropdownMenu } from 'radix-ui';
import { icons, resolveIcon, type IconRef } from './Icon';

export interface ActionMenuItem {
  /** 항목 종류 — 할 일 항목은 생략한다 (구분선·묶음 제목과 나눌 때만 'item') */
  type?: 'item';
  /** 항목 구분용 키 */
  key: string;
  /** 메뉴에 보이는 이름 — 글자 또는 요소 */
  label: React.ReactNode;
  /** 이름 아래 흐린 둘째 줄 설명 (예: '담당 · 메모 · 테스트') */
  description?: React.ReactNode;
  /** 이름 앞 아이콘 — 세트 이름('delete') 또는 lucide 아이콘 */
  icon?: IconRef;
  /** 눌렀을 때 할 일 (메뉴는 닫힌다) — href · items 항목은 없어도 된다 */
  onSelect?: () => void;
  /** 있으면 링크 항목 — 다른 사이트 주소(http…)면 새 창으로 연다 */
  href?: string;
  /** 있으면 하위 메뉴 — 한 단계까지 (하위 메뉴 안의 items 는 무시한다) */
  items?: ActionMenuLeafEntry[];
  /** 삭제처럼 되돌릴 수 없는 항목 — 경고색으로 보인다 */
  danger?: boolean;
  /** 있으면 한 번 누를 때 이 문구로 바뀌고, 한 번 더 눌러야 실행한다 (예: '한 번 더 누르면 삭제') */
  confirmLabel?: string;
  /** 누를 수 없음 (흐리게) */
  disabled?: boolean;
}

/** 항목 사이 구분선 */
export interface ActionMenuSeparator {
  type: 'separator';
  /** 구분용 키 */
  key: string;
}

/** 항목 묶음 제목 — 누를 수 없는 흐린 글자 */
export interface ActionMenuLabel {
  type: 'label';
  /** 구분용 키 */
  key: string;
  /** 묶음 이름 */
  label: React.ReactNode;
}

/** 하위 메뉴에 넣을 수 있는 항목 (하위 메뉴는 한 단계까지) */
export type ActionMenuLeafEntry = Omit<ActionMenuItem, 'items'> | ActionMenuSeparator | ActionMenuLabel;

/** 메뉴 한 줄 — 할 일 항목 · 구분선 · 묶음 제목 */
export type ActionMenuEntry = ActionMenuItem | ActionMenuSeparator | ActionMenuLabel;

export interface ActionMenuProps {
  /** 메뉴 항목 — 비어 있으면 버튼을 그리지 않는다. { type: 'separator' } 구분선 · { type: 'label' } 묶음 제목도 넣을 수 있다 */
  items: ActionMenuEntry[];
  /** 버튼 이름 (스크린 리더·툴팁) — 아이콘뿐인 버튼이라 꼭 준다 */
  'aria-label'?: string;
  /** @deprecated aria-label 을 쓴다 (광고 인사이트 호환) */
  ariaLabel?: string;
  /** 버튼 아이콘 — 세트 이름 또는 lucide 아이콘 (기본: 설정 톱니) */
  icon?: IconRef;
  /** 기본 아이콘 버튼 대신 쓸 트리거 요소 하나 (Button·Avatar 버튼 등) — ref 와 props 를 받는 요소여야 한다 */
  trigger?: React.ReactElement;
  /** 처리 중이라 누를 수 없을 때 */
  disabled?: boolean;
  /** 메뉴를 버튼의 어느 끝에 맞출지 — start: 왼쪽 끝 · end: 오른쪽 끝(기본) */
  align?: 'start' | 'end';
  className?: string;
}

const isSeparator = (e: ActionMenuEntry | ActionMenuLeafEntry): e is ActionMenuSeparator => e.type === 'separator';
const isLabel = (e: ActionMenuEntry | ActionMenuLeafEntry): e is ActionMenuLabel => e.type === 'label';

/** 다른 사이트 주소인지 — 새 창으로 열 링크 */
const isExternal = (href: string) => {
  if (!/^(https?:)?\/\//i.test(href)) return false;
  try {
    return typeof window === 'undefined' || new URL(href, window.location.href).origin !== window.location.origin;
  } catch {
    return true;
  }
};

/**
 * 아이콘 버튼을 누르면 할 일 목록을 띄우는 메뉴 (Radix DropdownMenu) — 표 줄마다 버튼 여러 개를 늘어놓는 대신 쓴다.
 * 표 스크롤 영역에 잘리지 않게 화면 위에 띄우고(아래가 모자라면 위로), 바깥 클릭·Esc 로 닫고 ↑↓ 로 고른다.
 * 항목 설명·링크·하위 메뉴·구분선·묶음 제목을 넣을 수 있다
 */
export const ActionMenu: React.FC<ActionMenuProps> = ({
  items,
  'aria-label': ariaLabelProp,
  ariaLabel: ariaLabelLegacy,
  icon = 'settings',
  trigger,
  disabled,
  align = 'end',
  className,
}) => {
  const ariaLabel = ariaLabelProp ?? ariaLabelLegacy ?? '더보기';
  const Icon = resolveIcon(icon);
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState('');

  if (!items.length) return null;

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setArmed('');
  };

  const renderEntry = (it: ActionMenuEntry | ActionMenuLeafEntry, nested: boolean): React.ReactNode => {
    if (isSeparator(it)) return <DropdownMenu.Separator key={it.key} className="its-action-menu-separator" />;
    if (isLabel(it))
      return (
        <DropdownMenu.Label key={it.key} className="its-action-menu-label">
          {it.label}
        </DropdownMenu.Label>
      );

    const ItemIcon = it.icon && resolveIcon(it.icon);
    const isArmed = armed === it.key;
    const cls = `its-action-menu-item${it.danger ? ' danger' : ''}${isArmed ? ' armed' : ''}`;
    const text = isArmed ? it.confirmLabel : it.label;
    const body = (
      <>
        {ItemIcon && <ItemIcon size="0.875rem" aria-hidden="true" />}
        {it.description != null ? (
          <span className="its-action-menu-item-text">
            <span>{text}</span>
            <small className="its-action-menu-item-description">{it.description}</small>
          </span>
        ) : (
          <span>{text}</span>
        )}
      </>
    );

    const sub = !nested && 'items' in it ? it.items : undefined;
    if (sub && sub.length > 0) {
      return (
        <SubMenu key={it.key} className={cls} disabled={it.disabled} dataBtn={`action-${it.key}`} label={body}>
          {sub.map((s) => renderEntry(s, true))}
        </SubMenu>
      );
    }

    const onSelect = (e: Event) => {
      // 한 번 누르면 확인 문구로 바꾸고 메뉴를 열어 둔다 (한 번 더 눌러야 실행)
      if (it.confirmLabel && !isArmed) {
        e.preventDefault();
        setArmed(it.key);
        return;
      }
      it.onSelect?.();
    };

    if (it.href != null) {
      const external = isExternal(it.href);
      return (
        <DropdownMenu.Item key={it.key} asChild disabled={it.disabled} onSelect={onSelect}>
          <a
            className={cls}
            data-btn={`action-${it.key}`}
            href={it.disabled ? undefined : it.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            {body}
            {external && (
              <>
                <icons.external className="its-action-menu-external" size="0.75rem" aria-hidden="true" />
                <span className="its-sr-only">(새 창)</span>
              </>
            )}
          </a>
        </DropdownMenu.Item>
      );
    }

    return (
      <DropdownMenu.Item key={it.key} asChild disabled={it.disabled} onSelect={onSelect}>
        <button type="button" className={cls} data-btn={`action-${it.key}`} disabled={it.disabled}>
          {body}
        </button>
      </DropdownMenu.Item>
    );
  };

  return (
    // modal=false: 예전처럼 메뉴가 열려 있어도 화면 스크롤·바깥 조작을 막지 않는다 (항목에서 Modal 을 열어도 포커스가 엉키지 않게)
    <DropdownMenu.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <div className={`its-action-menu${className ? ` ${className}` : ''}`}>
        <DropdownMenu.Trigger asChild disabled={disabled}>
          {trigger ?? (
            <button
              type="button"
              className={`its-btn ic its-btn-sm its-action-menu-btn${open ? ' on' : ''}`}
              data-btn="action-menu"
              aria-label={ariaLabel}
              title={ariaLabel}
              disabled={disabled}
            >
              <Icon size="0.875rem" aria-hidden="true" />
            </button>
          )}
        </DropdownMenu.Trigger>
      </div>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="its-action-menu-pop" aria-label={ariaLabel} align={align} side="bottom" sideOffset={4} collisionPadding={8}>
          {items.map((it) => renderEntry(it, false))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

/** 하위 메뉴 — 마우스를 올리자마자 연다 (Radix 기본은 잠깐 기다렸다 열려 느리게 느껴진다). 닫기·키보드(→ ←)는 Radix 가 맡는다 */
const SubMenu: React.FC<{ className: string; disabled?: boolean; dataBtn: string; label: React.ReactNode; children: React.ReactNode }> = ({
  className,
  disabled,
  dataBtn,
  label,
  children,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <DropdownMenu.Sub open={open} onOpenChange={setOpen}>
      <DropdownMenu.SubTrigger asChild disabled={disabled} onPointerEnter={() => !disabled && setOpen(true)}>
        <button type="button" className={`${className} its-action-menu-submenu`} data-btn={dataBtn} disabled={disabled}>
          {label}
          <icons.chevronRight className="its-action-menu-submenu-arrow" size="0.875rem" aria-hidden="true" />
        </button>
      </DropdownMenu.SubTrigger>
      <DropdownMenu.Portal>
        <DropdownMenu.SubContent className="its-action-menu-pop" sideOffset={4} alignOffset={-4} collisionPadding={8}>
          {children}
        </DropdownMenu.SubContent>
      </DropdownMenu.Portal>
    </DropdownMenu.Sub>
  );
};
