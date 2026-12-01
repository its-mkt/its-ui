import React from 'react';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: React.ReactNode;
  title?: string;
  /** 누를 수 없게 비활성화한다 (준비 중인 항목 등) */
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string | number> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** 크기 — md(기본) · sm: 카드 제목 줄처럼 좁은 자리 */
  size?: 'md' | 'sm';
  /** @deprecated size="sm" 을 쓴다 (광고 인사이트 호환) */
  mini?: boolean;
  /** 라벨이 아이콘뿐일 때 — 버튼을 정사각형으로 만든다 (아이콘에 aria-label 이나 옵션 title 을 꼭 단다) */
  iconOnly?: boolean;
  /** 무엇을 고르는 묶음인지 (스크린 리더) — "보기 방식", "테마" */
  'aria-label'?: string;
  className?: string;
  id?: string;
  /** @deprecated data-k 속성 — 광고 인사이트 화면 연결용 */
  dataKey?: string;
  /** @deprecated data-chart 속성 — 광고 인사이트 화면 연결용 */
  dataChart?: string;
}

/** 2~5개 중 하나를 바로 고르는 붙은 버튼 묶음 — 고른 버튼에 aria-pressed 가 붙는다 */
export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  size = 'md',
  mini = false,
  iconOnly = false,
  'aria-label': ariaLabel,
  className,
  id,
  dataKey,
  dataChart,
}: SegmentedControlProps<T>): React.ReactElement {
  const small = size === 'sm' || mini;
  return (
    <span
      className={`its-segmented${small ? ' its-segmented-mini' : ''}${iconOnly ? ' its-segmented-icon' : ''}${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={ariaLabel}
      id={id}
      data-k={dataKey}
      data-chart={dataChart}
    >
      {options.map((opt) => {
        const on = value === opt.value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            data-v={opt.value}
            data-btn={`seg-${String(opt.value).toLowerCase()}`}
            className={`its-segmented-btn its-segmented-btn-${String(opt.value).toLowerCase()}${on ? ' on' : ''}`}
            title={opt.title}
            disabled={opt.disabled}
            aria-pressed={on}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </span>
  );
}
