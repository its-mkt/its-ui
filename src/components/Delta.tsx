import React from 'react';
import { cx } from '../utils/cx';

/** 소수 자릿수별 숫자 형식 — 표 안에 수백 개가 그려져도 형식기는 자릿수마다 한 번만 만든다 */
const formatters = new Map<number, Intl.NumberFormat>();
const formatterFor = (digits: number) => {
  let f = formatters.get(digits);
  if (!f) {
    f = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    formatters.set(digits, f);
  }
  return f;
};

export interface DeltaProps {
  /** 증감 값 (12.3 → ▲ 12.3%). null·undefined·NaN 이면 비교할 값이 없다는 뜻으로 – 를 보인다 */
  value: number | null | undefined;
  /** 뒤에 붙는 단위 (기본 '%'). 건수 차이면 '건', 금액이면 '원' 처럼 */
  unit?: string;
  /** 소수 자릿수 (기본 1) */
  digits?: number;
  /** 글자 크기 — xs 0.75rem · sm 0.875rem (기본은 부모를 따른다) */
  size?: 'xs' | 'sm';
  /** 화살표 없이 + / − 부호로 보인다 (표 안처럼 좁을 때) */
  sign?: boolean;
  className?: string;
  /** 마우스를 올리면 보이는 설명 (예: "전월 대비") */
  title?: string;
}

/**
 * 증감 표시 — 오르면 ▲ 빨강(--its-up), 내리면 ▼ 파랑(--its-down), 0 이면 흐린 – . 계산은 쓰는 쪽에서 하고 값만 넘긴다.
 * 색은 좋고 나쁨이 아니라 방향만 뜻한다 (국내 증감 표기 관례)
 */
export const Delta: React.FC<DeltaProps> = ({ value, unit = '%', digits = 1, size, sign, className, title }) => {
  const valid = typeof value === 'number' && Number.isFinite(value);
  const rounded = valid ? Number(value.toFixed(digits)) : 0;
  const dir = !valid ? 'none' : rounded > 0 ? 'up' : rounded < 0 ? 'down' : 'flat';
  const abs = formatterFor(digits).format(Math.abs(rounded));
  const mark = dir === 'up' ? (sign ? '+' : '▲') : dir === 'down' ? (sign ? '−' : '▼') : '';
  const spoken = dir === 'up' ? '증가' : dir === 'down' ? '감소' : dir === 'flat' ? '변화 없음' : '비교 값 없음';

  return (
    <span className={cx('its-delta', dir, size && `fs-${size}`, className)} title={title}>
      {dir === 'none' ? (
        <span aria-hidden="true">–</span>
      ) : (
        <span aria-hidden="true">
          {mark && <span className="its-delta-mark">{mark}</span>}
          {abs}
          {unit}
        </span>
      )}
      <span className="its-sr-only">
        {spoken}
        {dir !== 'none' && ` ${abs}${unit}`}
      </span>
    </span>
  );
};
