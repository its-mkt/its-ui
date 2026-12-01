import React, { useId } from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';

export interface ProgressProps {
  /** 진행 값 (0 ~ max). null 이면 얼마나 남았는지 모르는 상태로 띠가 오간다 */
  value: number | null;
  /** 최댓값 (기본 100) */
  max?: number;
  /** 막대 위 이름 (스크린 리더도 읽는다) */
  label?: React.ReactNode;
  /** 막대 오른쪽 위에 퍼센트 글자 */
  showValue?: boolean;
  /** 막대 색 — acc: 강조색(기본) · ok: 완료 초록 */
  tone?: 'acc' | 'ok';
  className?: string;
}

/** 진행 막대 (Radix Progress) — 업로드·수집처럼 끝이 있는 작업. 화면 자리표시는 Skel 계열 */
export const Progress: React.FC<ProgressProps> = ({ value, max = 100, label, showValue, tone = 'acc', className }) => {
  const labelId = useId();
  const pct = value == null ? null : Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={`its-progress-wrap${className ? ` ${className}` : ''}`}>
      {(label != null || (showValue && pct != null)) && (
        <div className="its-progress-head">
          <span id={labelId}>{label}</span>
          {showValue && pct != null && <span className="its-progress-val">{Math.round(pct)}%</span>}
        </div>
      )}
      <ProgressPrimitive.Root
        className={`its-progress ${tone}${pct == null ? ' indeterminate' : ''}`}
        value={value}
        max={max}
        aria-labelledby={label != null ? labelId : undefined}
      >
        <ProgressPrimitive.Indicator
          className="its-progress-bar"
          style={pct == null ? undefined : { transform: `translateX(-${100 - pct}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  );
};
