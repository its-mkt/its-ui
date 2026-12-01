import React from 'react';
import { EmptyState, type EmptyStateProps } from './EmptyState';
import { fmt } from '../utils/format';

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
