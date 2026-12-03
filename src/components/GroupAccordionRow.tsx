import React from 'react';
import { icons } from './Icon';
import { cx } from '../utils/cx';

export interface AccordionChevronProps {
  /** 펼친 상태 — 오른쪽(›)에서 아래로 돈다 */
  open: boolean;
  /** group: 묶음 줄용 1rem (기본) · tree: 1차 > 2차 펼침 줄용 작은 화살표 */
  variant?: 'group' | 'tree';
  /** 펼칠 내용이 없을 때 자리만 차지하게 숨긴다 (줄 글자 시작 위치를 맞춘다) */
  placeholder?: boolean;
}

/** 표 펼침 줄 맨 앞의 오른쪽 화살표(›) — 펼치면 아래로 돈다 */
export const AccordionChevron: React.FC<AccordionChevronProps> = ({ open, variant = 'group', placeholder }) => (
  <icons.chevronRight
    className={cx('its-accordion-chevron', variant === 'tree' && 'tree', open && 'open')}
    strokeWidth={2.25}
    style={placeholder ? { visibility: 'hidden' } : undefined}
    aria-hidden="true"
  />
);

export interface IconLabelProps {
  /** 이름 앞 아이콘 (로고·아바타 등) */
  icon?: React.ReactNode;
  /** 이름 (넘치면 말줄임) */
  title: React.ReactNode;
  /** 이름 뒤 흐린 보조 글자 — "(13개)" 처럼 괄호까지 넣어 준다 */
  sub?: React.ReactNode;
  /** 아이콘 앞에 놓을 것 (펼침 화살표 등) */
  lead?: React.ReactNode;
  className?: string;
}

/** 아이콘 + 이름 + 흐린 보조 글자를 가운데 맞춰 한 줄로 — 표 이름 칸·묶음 줄 */
export const IconLabel: React.FC<IconLabelProps> = ({ icon, title, sub, lead, className }) => (
  <span className={cx('its-icon-label', className)}>
    {lead}
    {icon}
    <span className="its-icon-label-title">{title}</span>
    {sub != null && <small className="its-icon-label-sub">{sub}</small>}
  </span>
);

export interface GroupAccordionRowProps {
  /** 줄 이름 (굵은 제목) */
  title: React.ReactNode;
  /** 제목 앞 아이콘 (로고 등) */
  icon?: React.ReactNode;
  /** 제목 뒤 흐린 보조 글자 — "(13개 상품)" 처럼 괄호까지 넣어 준다 */
  count?: React.ReactNode;
  /** 펼친 상태 */
  open: boolean;
  /** 펼칠 하위 줄이 있는지 — false 면 화살표 자리만 남기고 눌러도 펼치지 않는다 */
  canOpen?: boolean;
  onToggle?: () => void;
  /** 마우스를 올릴 때 "클릭하여 ○○ 펼치기/접기" 의 ○○ */
  toggleLabel?: string;
  /** 줄 색 — 없으면 강조색(합계 줄과 같은 바탕). 묶음마다 색을 나눌 때 ok · warn · err */
  tone?: 'ok' | 'warn' | 'err';
  /** 강조색 바탕 없이 일반 줄 색으로 그린다 (화살표·펼침 모양만 같게) */
  plain?: boolean;
  className?: string;
  /** 나머지 칸 (td) */
  children: React.ReactNode;
}

/**
 * 표 안에서 눌러 하위 줄(GroupChildRow)을 펼치는 묶음 줄. 첫 칸은 화살표 + 아이콘 + 이름 + 보조 글자.
 * 줄 전체를 눌러 펼치고, 첫 칸의 버튼으로 키보드(Tab → Enter·Space)로도 펼친다
 */
export const GroupAccordionRow: React.FC<GroupAccordionRowProps> = ({
  title,
  icon,
  count,
  open,
  canOpen = true,
  onToggle,
  toggleLabel = '목록',
  tone,
  plain,
  className,
  children,
}) => {
  const hint = canOpen ? `클릭하여 ${toggleLabel} ${open ? '접기' : '펼치기'}` : undefined;
  return (
    <tr
      className={cx(!plain && 'its-total-row', 'its-group-row', tone, open && 'open', !canOpen && 'static', className)}
      onClick={
        canOpen
          ? (e) => {
              // 줄 안의 버튼·링크·입력칸을 누른 것은 그 조작만 하고 펼치기·접기는 하지 않는다
              if ((e.target as Element).closest('button, a, input, select, textarea, label, [role=button]')) return;
              onToggle?.();
            }
          : undefined
      }
      title={hint}
    >
      <td>
        <div className="its-group-row-cell">
          {canOpen ? (
            <button
              type="button"
              className="its-group-row-toggle"
              aria-expanded={open}
              onClick={(e) => {
                e.stopPropagation();
                onToggle?.();
              }}
            >
              <IconLabel lead={<AccordionChevron open={open} />} icon={icon} title={title} sub={count} />
            </button>
          ) : (
            <IconLabel lead={<AccordionChevron open={open} placeholder />} icon={icon} title={title} sub={count} />
          )}
        </div>
      </td>
      {children}
    </tr>
  );
};

/** GroupAccordionRow 아래에 펼쳐진 하위 줄 — 첫 칸을 들여 쓴다 */
export const GroupChildRow: React.FC<{ label: React.ReactNode; className?: string; children: React.ReactNode }> = ({
  label,
  className,
  children,
}) => (
  <tr className={cx('its-group-child-row', className)}>
    <td className="its-group-child-label">{label}</td>
    {children}
  </tr>
);
