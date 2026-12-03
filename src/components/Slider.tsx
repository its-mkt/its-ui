import React, { useId } from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';

export interface SliderProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>, 'children' | 'aria-label'> {
  /** 막대 위 이름 (스크린 리더도 읽는다) */
  label?: React.ReactNode;
  /** 막대 오른쪽 위에 지금 값 — 범위(손잡이 2개)면 "최소 – 최대" */
  showValue?: boolean;
  /** 값 글자 모양 — (v) => `${v}%` (showValue · 스크린 리더 값 읽기에 함께 쓴다) */
  format?: (value: number) => string;
  /** 이름(label)이 없을 때 손잡이 이름 (스크린 리더) */
  'aria-label'?: string;
  /** 범위의 손잡이마다 이름 — ['최솟값', '최댓값'] */
  thumbLabels?: string[];
}

/**
 * 값 고르기 막대 (Radix Slider) — 비율·금액 범위처럼 대략 값을 끌어서 고를 때. 정확한 숫자를 넣어야 하면 TextInput.
 * value · defaultValue 는 배열이다: [50] 은 손잡이 하나, [20, 80] 은 범위. ←→ 로 step 만큼, PageUp·PageDown 으로 크게 움직인다
 */
export const Slider = React.forwardRef<HTMLSpanElement, SliderProps>(
  ({ label, showValue, format = String, 'aria-label': ariaLabel, thumbLabels, className, value, defaultValue, onValueChange, min = 0, ...rest }, ref) => {
    const labelId = useId();
    // 값 글자를 보여 주려면 지금 값을 알아야 한다 — 밖에서 다루지 않으면 안에서 따라간다
    const [inner, setInner] = React.useState<number[]>(defaultValue ?? [min]);
    const current = value ?? inner;
    const handleChange = (v: number[]) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    const valueText = current.map(format).join(' – ');
    return (
      <div className={`its-slider-wrap${rest.disabled ? ' disabled' : ''}${className ? ` ${className}` : ''}`}>
        {(label != null || showValue) && (
          <div className="its-slider-head">
            <span id={labelId}>{label}</span>
            {showValue && <span className="its-slider-value">{valueText}</span>}
          </div>
        )}
        <SliderPrimitive.Root
          {...rest}
          ref={ref}
          min={min}
          value={value}
          defaultValue={defaultValue}
          onValueChange={handleChange}
          className="its-slider"
        >
          <SliderPrimitive.Track className="its-slider-track">
            <SliderPrimitive.Range className="its-slider-range" />
          </SliderPrimitive.Track>
          {current.map((v, i) => (
            <SliderPrimitive.Thumb
              key={i}
              className="its-slider-thumb"
              aria-label={thumbLabels?.[i] ?? (label == null ? ariaLabel : undefined)}
              aria-labelledby={thumbLabels?.[i] == null && label != null ? labelId : undefined}
              aria-valuetext={format(v)}
            />
          ))}
        </SliderPrimitive.Root>
      </div>
    );
  }
);
Slider.displayName = 'Slider';
