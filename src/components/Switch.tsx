import React, { useId } from 'react';
import { Switch as SwitchPrimitive } from 'radix-ui';

export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, 'children'> {
  /** 이름 — 이름을 눌러도 켜고 끈다 */
  label?: React.ReactNode;
  /** 이름 아래 흐린 설명 */
  description?: React.ReactNode;
  /** 이름을 스위치 왼쪽에 둔다 (설정 목록처럼 이름이 앞에 오는 줄) */
  labelFirst?: boolean;
}

/** 켜기/끄기 스위치 (Radix Switch) — 바로 적용되는 설정에 쓴다. 저장 버튼을 눌러야 적용되면 Checkbox */
export const Switch: React.FC<SwitchProps> = ({ label, description, labelFirst, id, className, ...rest }) => {
  const autoId = useId();
  const swId = id ?? autoId;
  const labelEl = label != null && (
    <label htmlFor={swId} className="its-check-label">
      {label}
      {description != null && <small className="its-muted">{description}</small>}
    </label>
  );
  return (
    <span className={`its-check${rest.disabled ? ' disabled' : ''}${className ? ` ${className}` : ''}`}>
      {labelFirst && labelEl}
      <SwitchPrimitive.Root {...rest} id={swId} className="its-switch">
        <SwitchPrimitive.Thumb className="its-switch-thumb" />
      </SwitchPrimitive.Root>
      {!labelFirst && labelEl}
    </span>
  );
};
