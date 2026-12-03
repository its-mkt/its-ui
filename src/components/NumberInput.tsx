import React, { useEffect, useState } from 'react';
import { icons } from './Icon';
import { cx } from '../utils/cx';
import { useControllableState } from '../hooks/useControllableState';

export interface NumberInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step' | 'size'> {
  /** 값 (비어 있으면 null). 주면 밖에서 다룬다 */
  value?: number | null;
  /** 처음 값 (value 를 주지 않을 때) */
  defaultValue?: number | null;
  /** 값이 바뀔 때 (입력 중에도 숫자가 되면 바로, 비우면 null) */
  onChange?: (value: number | null) => void;
  /** 가장 작은 값 · 가장 큰 값. 칸을 떠날 때와 − + 버튼에서 이 안으로 맞춘다 */
  min?: number;
  max?: number;
  /** − + 버튼·위아래 화살표 한 번에 바뀌는 크기 (기본 1, 소수면 그 자릿수로 맞춘다) */
  step?: number;
  /** 입력칸 뒤 단위 글자 ('개' · 'px' · '%') */
  unit?: string;
  /** − + 버튼 숨기기 (좁은 표 칸 등) */
  hideButtons?: boolean;
  /** 감싸는 틀의 클래스 (폭·여백은 여기에) */
  wrapClassName?: string;
}

/** step 의 소수 자릿수로 반올림 (0.1 + 0.2 같은 오차를 없앤다) */
const roundTo = (v: number, step: number) => {
  const digits = (String(step).split('.')[1] ?? '').length;
  return Number(v.toFixed(digits));
};

/**
 * 숫자 입력칸 + 줄이기(−)·늘리기(+) 버튼 + 단위. 위아래 화살표로도 step 만큼 바뀌고,
 * 칸을 떠날 때 min·max 안으로 맞춘다. 버튼은 마우스·터치용이라 Tab 순서에서 뺀다 (키보드는 화살표)
 */
export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    { value, defaultValue = null, onChange, min, max, step = 1, unit, hideButtons, wrapClassName, className, disabled, readOnly, onBlur, onKeyDown, ...rest },
    ref,
  ) => {
    const [current, setCurrent] = useControllableState<number | null>(value, defaultValue, onChange);
    // 입력 중인 글자 ('-' · '1.' 처럼 아직 숫자가 아닌 것도 둔다)
    const [draft, setDraft] = useState(current == null ? '' : String(current));
    useEffect(() => {
      // 밖에서 값이 바뀌면 글자도 맞춘다 (입력 중인 같은 값이면 그대로)
      setDraft((d) => (d !== '' && Number(d) === current ? d : current == null ? '' : String(current)));
    }, [current]);

    const clamp = (v: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
    const commit = (v: number | null) => {
      const next = v == null ? null : roundTo(clamp(v), step);
      setDraft(next == null ? '' : String(next));
      if (next !== current) setCurrent(next);
    };
    const bump = (dir: 1 | -1) => commit((current ?? min ?? 0) + dir * step);
    const locked = disabled || readOnly;
    const atMin = min != null && current != null && current <= min;
    const atMax = max != null && current != null && current >= max;

    return (
      <span className={cx('its-number-input', disabled && 'disabled', wrapClassName)}>
        {!hideButtons && (
          <button
            type="button"
            className="its-number-input-button"
            tabIndex={-1}
            aria-label="줄이기"
            disabled={locked || atMin}
            onClick={() => bump(-1)}
          >
            <icons.minus size="0.875rem" aria-hidden="true" />
          </button>
        )}
        <input
          {...rest}
          ref={ref}
          type="text"
          inputMode={step % 1 === 0 && (min ?? 0) >= 0 ? 'numeric' : 'decimal'}
          role="spinbutton"
          aria-valuenow={current ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={current != null && unit ? `${current}${unit}` : undefined}
          disabled={disabled}
          readOnly={readOnly}
          className={cx('its-input', className)}
          value={draft}
          onChange={(e) => {
            const text = e.target.value.replace(/[^\d.-]/g, '');
            setDraft(text);
            if (text === '') setCurrent(null);
            else if (text !== '-' && !text.endsWith('.') && !Number.isNaN(Number(text))) setCurrent(Number(text));
          }}
          onBlur={(e) => {
            commit(draft === '' || Number.isNaN(Number(draft)) ? (draft === '' ? null : current) : Number(draft));
            onBlur?.(e);
          }}
          onKeyDown={(e) => {
            if (!locked && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
              e.preventDefault();
              bump(e.key === 'ArrowUp' ? 1 : -1);
            }
            onKeyDown?.(e);
          }}
        />
        {unit && (
          <span className="its-number-input-unit" aria-hidden="true">
            {unit}
          </span>
        )}
        {!hideButtons && (
          <button
            type="button"
            className="its-number-input-button"
            tabIndex={-1}
            aria-label="늘리기"
            disabled={locked || atMax}
            onClick={() => bump(1)}
          >
            <icons.add size="0.875rem" aria-hidden="true" />
          </button>
        )}
      </span>
    );
  },
);
NumberInput.displayName = 'NumberInput';
