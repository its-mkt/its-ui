import { useState } from 'react';

/** 밖에서 다루는 값(value)이 있으면 그것을, 없으면 안에서 따라가는 값을 쓴다. 바꿀 때는 안쪽 값과 onChange 를 함께 부른다 (패키지 안에서만 쓴다) */
export function useControllableState<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState<T>(defaultValue);
  const current = value === undefined ? inner : value;
  const set = (v: T) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  return [current, set] as const;
}
