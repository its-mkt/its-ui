import React from 'react';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';
import { icons } from './Icon';

export interface CollapsibleProps {
  /** 기본 펼침 버튼의 글자 — "자세히 보기" */
  label?: React.ReactNode;
  /** 펼쳤을 때 버튼 글자 — 없으면 label 그대로 ("접기") */
  openLabel?: React.ReactNode;
  /** 기본 버튼 대신 쓸 요소 (Button 등 — ref 와 onClick 을 받는 요소) */
  trigger?: React.ReactElement;
  /** 펼친 상태 (밖에서 다룰 때) */
  open?: boolean;
  /** 처음 펼쳐 둘지 */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 펼치지 못하게 한다 */
  disabled?: boolean;
  /** 펼치면 보이는 내용 */
  children: React.ReactNode;
  className?: string;
}

/**
 * 하나만 접고 펴기 (Radix Collapsible) — "자세히 보기"·고급 설정·필터 패널처럼 한 덩어리를 숨겨 둘 때.
 * 같은 모양의 항목이 여럿이면 Accordion
 */
export const Collapsible: React.FC<CollapsibleProps> = ({
  label = '자세히 보기',
  openLabel,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  children,
  className,
}) => {
  const [inner, setInner] = React.useState(defaultOpen ?? false);
  const isOpen = open ?? inner;
  const handleChange = (v: boolean) => {
    if (open === undefined) setInner(v);
    onOpenChange?.(v);
  };
  return (
    <CollapsiblePrimitive.Root
      open={isOpen}
      onOpenChange={handleChange}
      disabled={disabled}
      className={`its-collapsible${className ? ` ${className}` : ''}`}
    >
      <CollapsiblePrimitive.Trigger asChild>
        {trigger ?? (
          <button type="button" className="its-collapsible-trigger">
            <span>{isOpen && openLabel != null ? openLabel : label}</span>
            <icons.chevronDown className="its-collapsible-chev" aria-hidden="true" />
          </button>
        )}
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="its-collapsible-content">
        <div className="its-collapsible-inner">{children}</div>
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  );
};
