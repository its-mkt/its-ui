import React from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { icons } from './Icon';

export interface AccordionItem {
  /** 항목 구분 키 */
  value: string;
  /** 머리 줄 글자 */
  title: React.ReactNode;
  /** 머리 줄 오른쪽 흐린 보조 글자 (건수 등) */
  meta?: React.ReactNode;
  /** 펼치면 보이는 내용 */
  content: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionBaseProps {
  items: AccordionItem[];
  className?: string;
}

export type AccordionProps = AccordionBaseProps &
  (
    | {
        /** single: 하나만 펼침(기본) · multiple: 여러 개 동시에 */
        type?: 'single';
        /** 펼친 항목 (밖에서 다룰 때) */
        value?: string;
        /** 처음 펼쳐 둘 항목 */
        defaultValue?: string;
        onValueChange?: (value: string) => void;
      }
    | {
        type: 'multiple';
        value?: string[];
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

/** 접고 펴는 목록 (Radix Accordion) — 자주 묻는 질문·설정 묶음 */
export const Accordion: React.FC<AccordionProps> = ({ items, className, ...rootProps }) => {
  const body = items.map((it) => (
    <AccordionPrimitive.Item key={it.value} value={it.value} disabled={it.disabled} className="its-accordion-item">
      <AccordionPrimitive.Header className="its-accordion-head">
        <AccordionPrimitive.Trigger className="its-accordion-trigger">
          <span className="its-accordion-title">{it.title}</span>
          {it.meta != null && <span className="its-accordion-meta">{it.meta}</span>}
          <icons.chevronDown className="its-accordion-chev" aria-hidden="true" />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="its-accordion-content">
        <div className="its-accordion-inner">{it.content}</div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  ));
  const cls = `its-accordion${className ? ` ${className}` : ''}`;
  if (rootProps.type === 'multiple') {
    return (
      <AccordionPrimitive.Root {...rootProps} type="multiple" className={cls}>
        {body}
      </AccordionPrimitive.Root>
    );
  }
  return (
    <AccordionPrimitive.Root {...rootProps} type="single" collapsible className={cls}>
      {body}
    </AccordionPrimitive.Root>
  );
};
