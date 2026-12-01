import React from 'react';
import type { SortOrder } from '../hooks/useSort';
import { SortIcon } from './SortIcon';
import { ThLabel, thTipProps } from './Th';

export interface SortableThProps<K extends string>
  extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, 'onClick'> {
  /** 이 열의 정렬 키 */
  sortKey: K;
  /** 현재 정렬 중인 키·방향 (useSort 반환값) */
  activeKey: K;
  order: SortOrder;
  onSort: (key: K) => void;
  /** 머리글 설명("제목|설명") — 화면에 TipHost 가 있어야 보인다 */
  tip?: string;
  children: React.ReactNode;
}

/**
 * 눌러서 정렬하는 표 머리칸. 정렬 중이면 sorted 클래스와 aria-sort 를 붙인다.
 * 칸 안에 버튼(.its-th-sort-btn)을 둬 Tab 으로 가서 Enter·Space 로도 정렬한다 (칸 어디를 눌러도 그대로 정렬)
 */
export function SortableTh<K extends string>({
  sortKey,
  activeKey,
  order,
  onSort,
  className,
  title,
  tip,
  children,
  ...rest
}: SortableThProps<K>): React.ReactElement {
  const active = sortKey === activeKey;
  const autoTitle =
    typeof children === 'string'
      ? `${children} 기준 ${active && order === 'desc' ? '오름차순' : '내림차순'} 정렬`
      : undefined;
  const tipProps = thTipProps(tip);

  return (
    <th
      {...rest}
      className={`${className ? `${className} ` : ''}its-sortable${active ? ` sorted ${order}` : ''}`}
      // 설명 툴팁이 있으면 브라우저 기본 툴팁(정렬 안내)은 겹치지 않게 뺀다
      title={tipProps['data-tip'] ? undefined : title ?? autoTitle}
      {...tipProps}
      aria-sort={active ? (order === 'desc' ? 'descending' : 'ascending') : 'none'}
      onClick={() => onSort(sortKey)}
    >
      {/* 버튼 누름은 칸(th)의 onClick 으로 올라가 한 번만 정렬한다 */}
      <button type="button" className="its-th-sort-btn">
        <span className="its-th-sort-inner">
          <ThLabel tip={tipProps['data-tip']}>{children}</ThLabel>
          <SortIcon active={active} order={order} />
        </span>
      </button>
    </th>
  );
}
