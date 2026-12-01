import React, { useId } from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { icons } from './Icon';

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'checked' | 'onCheckedChange' | 'children'> {
  /** 체크 상태 — 'indeterminate' 는 일부만 고른 상태(—)로 보인다 */
  checked?: boolean | 'indeterminate';
  /** 체크 상태가 바뀔 때 */
  onCheckedChange?: (checked: boolean | 'indeterminate') => void;
  /** 오른쪽 이름 — 이름을 눌러도 체크된다 */
  label?: React.ReactNode;
  /** 이름 아래 흐린 설명 */
  description?: React.ReactNode;
}

/** 체크박스 (Radix Checkbox) — Space 로 토글, 이름을 눌러도 바뀐다 */
export const Checkbox: React.FC<CheckboxProps> = ({ label, description, id, className, ...rest }) => {
  const autoId = useId();
  const boxId = id ?? autoId;
  return (
    <span className={`its-check${rest.disabled ? ' disabled' : ''}${className ? ` ${className}` : ''}`}>
      <CheckboxPrimitive.Root {...rest} id={boxId} className="its-checkbox">
        <CheckboxPrimitive.Indicator className="its-checkbox-ind">
          {rest.checked === 'indeterminate' ? <icons.minus aria-hidden="true" /> : <icons.check aria-hidden="true" />}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label != null && (
        <label htmlFor={boxId} className="its-check-label">
          {label}
          {description != null && <small className="its-muted">{description}</small>}
        </label>
      )}
    </span>
  );
};
