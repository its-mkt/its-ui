import React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { fmt } from '../utils/format';

export interface TabsItem {
  /** 탭 구분 키 */
  value: string;
  /** 탭 이름 */
  label: React.ReactNode;
  /** 주면 이름 오른쪽에 건수 배지 — 0 건도 0 으로 보여 준다 */
  count?: number;
  /** 탭을 고르면 보이는 내용 */
  content: React.ReactNode;
  /** 고를 수 없게 한다 (결과가 없는 탭 등) */
  disabled?: boolean;
}

export interface TabsProps {
  items: TabsItem[];
  /** 고른 탭 (밖에서 다룰 때) */
  value?: string;
  /** 처음 고를 탭 — 없으면 첫 탭 */
  defaultValue?: string;
  /** 탭을 바꿀 때 */
  onValueChange?: (value: string) => void;
  /** 무엇을 나누는 탭인지 (스크린 리더) — "견적 상태" */
  'aria-label'?: string;
  /** 숨긴 탭의 내용도 DOM 에 남겨 둔다 (입력 중인 값·스크롤 위치를 지킬 때) */
  keepMounted?: boolean;
  className?: string;
}

/**
 * 밑줄 탭 + 내용 패널 (Radix Tabs) — 탭과 패널을 aria 로 잇고 ←→·Home·End 로 탭을 옮긴다.
 * 모양은 TabBar 와 같다. 탭만 그리고 내용은 직접 바꿀 때(주소·필터에 묶인 탭)는 TabBar · TabButton
 */
export const Tabs: React.FC<TabsProps> = ({
  items,
  value,
  defaultValue,
  onValueChange,
  'aria-label': ariaLabel,
  keepMounted,
  className,
}) => (
  <TabsPrimitive.Root
    value={value}
    defaultValue={value === undefined ? (defaultValue ?? items[0]?.value) : undefined}
    onValueChange={onValueChange}
    className={className}
  >
    <TabsPrimitive.List className="its-tabs" aria-label={ariaLabel}>
      {items.map((it) => (
        <TabsPrimitive.Trigger key={it.value} value={it.value} disabled={it.disabled}>
          <span>{it.label}</span>
          {it.count != null && <span className="its-tab-count">{fmt(it.count)}</span>}
        </TabsPrimitive.Trigger>
      ))}
    </TabsPrimitive.List>
    {items.map((it) => (
      <TabsPrimitive.Content key={it.value} value={it.value} className="its-tabs-panel" forceMount={keepMounted || undefined}>
        {it.content}
      </TabsPrimitive.Content>
    ))}
  </TabsPrimitive.Root>
);
