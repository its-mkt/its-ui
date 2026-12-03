import React from 'react';
import { EmptyState, type EmptyStateProps } from './EmptyState';
import { fmt } from '../utils/format';
import { cx } from '../utils/cx';
import { ExtLink } from './ExtLink';
import { icons } from './Icon';

export interface NumTdProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** 숫자 — 천 단위 쉼표로 표시. null·undefined 면 fallback 을 보여 준다 */
  value?: number | null;
  /** 숫자 뒤에 붙는 단위 (원·건·개 …) */
  unit?: string;
  /** 굵게 */
  bold?: boolean;
  /** 값이 없을 때 글자 */
  fallback?: React.ReactNode;
  /** value 대신 이미 만든 글자(비율 등)를 줄 때 */
  children?: React.ReactNode;
}

/** 표의 숫자 칸(오른쪽 정렬). value+unit 으로 만들거나 children 으로 직접 준다 */
export const NumTd: React.FC<NumTdProps> = ({ value, unit = '', bold, fallback = '–', className, children, ...rest }) => {
  const content = children !== undefined ? children : value == null ? fallback : `${fmt(value)}${unit}`;
  return (
    <td {...rest} className={`its-num${className ? ` ${className}` : ''}`}>
      {bold ? <b>{content}</b> : content}
    </td>
  );
};

export interface TotalRowProps {
  /** 첫 칸 글자 */
  label?: React.ReactNode;
  /** tr.its-total-row 뒤에 덧붙일 클래스 */
  className?: string;
  children: React.ReactNode;
}

/** 표 맨 아래 합계 줄 (tr.its-total-row) — 나머지 칸은 children 으로 */
export const TotalRow: React.FC<TotalRowProps> = ({ label = '합계', className, children }) => (
  <tr className={`its-total-row${className ? ` ${className}` : ''}`}>
    <td>{label}</td>
    {children}
  </tr>
);

/** 표가 비었을 때 한 줄 — <tr><td colSpan><EmptyState/></td></tr> */
export const EmptyRow: React.FC<EmptyStateProps & {
  /** 가로로 합칠 칸 수 (표의 열 수) */
  colSpan: number;
}> = ({ colSpan, ...empty }) => (
  <tr>
    <td colSpan={colSpan}>
      <EmptyState {...empty} />
    </td>
  </tr>
);

/** 출처 한 건 — label 은 앞에 붙는 이름, text 는 보일 글자(없으면 label), href 를 주면 새 창 링크 */
export interface FootnoteSourceItem {
  label?: string;
  text?: string;
  href?: string;
}

export interface TableFootnoteProps {
  id?: string;
  /** 오른쪽 끝 "단위: …" (차트 범례처럼 오른쪽 아래) */
  unit?: string;
  /** 맨 앞 기준 문구 (진한 글자) — "11월 1일~30일 기준" */
  basis?: string;
  /** 출처 목록 — 글자 · { label, text, href } · 요소. 항목 사이에 · 를 넣는다 */
  sources?: (string | FootnoteSourceItem | React.ReactElement)[];
  /** 오른쪽 바로가기 링크 (새 창, ↗ 아이콘) */
  action?: { text: string; href: string };
  className?: string;
  /** 출처 뒤에 덧붙일 내용 */
  children?: React.ReactNode;
}

/** 표·차트 아래 한 줄 — 기준 · 출처 · 바로가기 · 단위 (div.its-table-footnote) */
export const TableFootnote: React.FC<TableFootnoteProps> = ({ id, unit, basis, sources = [], action, className, children }) => (
  <div id={id} className={cx('its-table-footnote', className)}>
    {basis && <span className="its-table-footnote-basis">{basis}</span>}
    {sources.map((item, idx) => {
      if (!item) return null;
      if (typeof item === 'string' || React.isValidElement(item)) return <span key={idx}>{item}</span>;
      const src = item;
      return (
        <span key={idx}>
          {src.label && `${src.label}: `}
          {src.href ? <ExtLink href={src.href}>{src.text || src.label}</ExtLink> : src.text}
        </span>
      );
    })}
    {children}
    {action && (
      <ExtLink href={action.href} className="its-table-footnote-action">
        {action.text}
        <icons.goTo size="0.75rem" aria-hidden="true" />
      </ExtLink>
    )}
    {unit && <span className="its-table-footnote-unit">단위: {unit}</span>}
  </div>
);
