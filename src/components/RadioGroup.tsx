import React, { useId } from 'react';
import { RadioGroup as RadioPrimitive } from 'radix-ui';

export interface RadioOption<T extends string> {
  value: T;
  label: React.ReactNode;
  /** 이름 아래 흐린 설명 */
  description?: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string> {
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** 묶음 이름 (스크린 리더) — 화면에 제목이 있으면 그 요소 id 를 aria-labelledby 로 */
  'aria-label'?: string;
  /** 묶음 제목 요소의 id */
  'aria-labelledby'?: string;
  /** @deprecated aria-label 을 쓴다 */
  ariaLabel?: string;
  /** @deprecated aria-labelledby 를 쓴다 */
  labelledBy?: string;
  /** form 으로 보낼 때 이름 */
  name?: string;
  /** 가로로 늘어놓기 (기본 세로) */
  inline?: boolean;
  disabled?: boolean;
  className?: string;
}

/** 라디오 묶음 (Radix RadioGroup) — 방향키로 옮겨 고른다. 짧은 선택지 2~4개는 SegmentedControl 도 고려 */
export function RadioGroup<T extends string>({
  options,
  value,
  onChange,
  'aria-label': ariaLabelProp,
  'aria-labelledby': labelledByProp,
  ariaLabel,
  labelledBy,
  name,
  inline,
  disabled,
  className,
}: RadioGroupProps<T>): React.ReactElement {
  const base = useId();
  return (
    <RadioPrimitive.Root
      className={`its-radio-group${inline ? ' inline' : ''}${className ? ` ${className}` : ''}`}
      value={value}
      onValueChange={(v) => onChange(v as T)}
      aria-label={ariaLabelProp ?? ariaLabel}
      aria-labelledby={labelledByProp ?? labelledBy}
      name={name}
      disabled={disabled}
      orientation={inline ? 'horizontal' : 'vertical'}
    >
      {options.map((o, i) => {
        const id = `${base}-${i}`;
        return (
          <span key={o.value} className={`its-check${disabled || o.disabled ? ' disabled' : ''}`}>
            <RadioPrimitive.Item id={id} value={o.value} disabled={o.disabled} className="its-radio">
              <RadioPrimitive.Indicator className="its-radio-ind" />
            </RadioPrimitive.Item>
            <label htmlFor={id} className="its-check-label">
              {o.label}
              {o.description != null && <small className="its-muted">{o.description}</small>}
            </label>
          </span>
        );
      })}
    </RadioPrimitive.Root>
  );
}
