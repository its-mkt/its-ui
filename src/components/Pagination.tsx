import React, { useMemo } from 'react';
import { icons } from './Icon';
import { cx } from '../utils/cx';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** 현재 페이지 양옆으로 보여 줄 번호 개수 (기본 1). 첫·끝 번호와 … 를 더해 번호 칸 수는 늘 2×delta+5 개로 같다 */
  delta?: number;
  /** 전체가 1쪽뿐이면 그리지 않는다 (기본 false) */
  hideOnSinglePage?: boolean;
  /** 이 페이지 이동의 이름 (스크린 리더). 한 화면에 여럿이면 구분해 준다 (기본 '페이지 이동') */
  'aria-label'?: string;
  /** 불러오는 중처럼 잠시 누를 수 없을 때. 모든 버튼을 막는다 */
  disabled?: boolean;
  className?: string;
}

type PageItem = number | 'start-ellipsis' | 'end-ellipsis';

const range = (from: number, to: number): number[] => (to < from ? [] : Array.from({ length: to - from + 1 }, (_, i) => from + i));

/**
 * 번호 칸 — 첫·끝 번호는 늘 보이고, 현재 페이지 양옆 delta 개, 그 사이가 비면 … (MUI · Ant Design 과 같은 방식).
 * 칸 수를 늘 같게 맞춰 페이지를 넘겨도 버튼 자리가 흔들리지 않는다. 전체가 적으면 모두 보인다
 */
const pageItems = (page: number, total: number, delta: number): PageItem[] => {
  const slots = delta * 2 + 5; // 첫 + … + 양옆·현재 + … + 끝
  if (total <= slots) return range(1, total);
  const start = Math.max(Math.min(page - delta, total - delta * 2 - 2), 3);
  const end = Math.min(Math.max(page + delta, delta * 2 + 3), total - 2);
  return [
    1,
    start > 3 ? 'start-ellipsis' : 2,
    ...range(start, end),
    end < total - 2 ? 'end-ellipsis' : total - 1,
    total,
  ];
};

/** [‹] 1 … 5 [6] 7 … 20 [›] — 첫·끝 번호와 현재 주변만 보이고 나머지는 … 로 줄인다. 칸 수는 늘 같다 */
export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
  delta = 1,
  hideOnSinglePage = false,
  'aria-label': ariaLabel = '페이지 이동',
  disabled = false,
  className,
}) => {
  const items = useMemo(() => pageItems(page, totalPages, Math.max(0, delta)), [page, totalPages, delta]);

  if (hideOnSinglePage && totalPages <= 1) return null;
  return (
    <nav className={cx('its-pagination', className)} aria-label={ariaLabel}>
      <button
        type="button"
        className="its-pagination-btn its-pagination-arrow"
        disabled={disabled || page <= 1}
        onClick={() => onChange(Math.max(1, page - 1))}
        title="이전 페이지"
        aria-label="이전 페이지"
      >
        <icons.chevronLeft size="0.875rem" strokeWidth={2.25} aria-hidden="true" />
      </button>
      {items.map((p) =>
        typeof p !== 'number' ? (
          <span key={p} className="its-pagination-ellipsis" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={cx('its-pagination-btn', p === page && 'active')}
            disabled={disabled}
            onClick={() => onChange(p)}
            aria-label={`${p} 페이지`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}
      <button
        type="button"
        className="its-pagination-btn its-pagination-arrow"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        title="다음 페이지"
        aria-label="다음 페이지"
      >
        <icons.chevronRight size="0.875rem" strokeWidth={2.25} aria-hidden="true" />
      </button>
    </nav>
  );
};
