import React from 'react';
import { icons } from './Icon';

/** 머리글 설명 속성 — tip 이 있으면 TipHost 가 읽는 data-tip 으로 붙인다 */
export function thTipProps(tip?: string): { 'data-tip'?: string; 'data-tip-desc'?: string } {
  return tip ? { 'data-tip': tip, 'data-tip-desc': '' } : {};
}

/** 머리글 글자 — 설명이 있으면 옆에 ⓘ 를 붙여 툴팁이 있음을 알린다 */
export const ThLabel: React.FC<{ /** 머리글 설명 */ tip?: string; children: React.ReactNode }> = ({ tip, children }) =>
  tip ? (
    <span className="its-th-tip">
      {children}
      <icons.info className="its-th-tip-icon" aria-hidden="true" />
    </span>
  ) : (
    <span>{children}</span>
  );

export interface ThProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  /** 머리글 설명("제목|설명") — 화면에 TipHost 가 있어야 보인다 */
  tip?: string;
  children: React.ReactNode;
}

/** 정렬 없는 표 머리칸 — 설명이 있으면 마우스를 올릴 때 공용 툴팁(TipHost)을 보여 준다 */
export const Th: React.FC<ThProps> = ({ tip, children, ...rest }) => {
  const tipProps = thTipProps(tip);
  return (
    <th {...rest} {...tipProps}>
      {tipProps['data-tip'] ? <ThLabel tip={tipProps['data-tip']}>{children}</ThLabel> : children}
    </th>
  );
};
