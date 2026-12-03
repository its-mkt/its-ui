import React, { useMemo } from 'react';
import { icons } from './Icon';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** 현재 페이지 양옆으로 보여 줄 번호 개수 — 번호는 늘 2×delta+1 개(기본 5개)씩 보이고, 처음·끝 근처에서는 한쪽으로 채운다 */
  delta?: number;
  /** « 처음 · » 끝 버튼을 보인다 (기본 true) */
  showFirstLast?: boolean;
  /** 전체가 1쪽뿐이면 그리지 않는다 (기본 false) */
  hideOnSinglePage?: boolean;
  /** 이 페이지 이동의 이름 (스크린 리더) — 한 화면에 여럿이면 구분해 준다 (기본 '페이지 이동') */
  'aria-label'?: string;
  /** 불러오는 중처럼 잠시 누를 수 없을 때 — 모든 버튼을 막는다 */
  disabled?: boolean;
  className?: string;
}

/** 현재 페이지를 가운데 두고 count 개 번호 — 처음·끝 근처에서는 창을 밀어 count 개를 채운다 */
const pageWindow = (page: number, totalPages: number, delta: number): number[] => {
  const count = Math.min(totalPages, delta * 2 + 1);
  const start = Math.max(1, Math.min(page - delta, totalPages - count + 1));
  return Array.from({ length: count }, (_, i) => start + i);
};

/** [«] [‹] 4 5 [6] 7 8 [›] [»] — 번호는 현재 페이지 주변 5개(2×delta+1)만, 멀리 갈 때는 처음·끝 버튼 */
export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
  delta = 2,
  showFirstLast = true,
  hideOnSinglePage = false,
  'aria-label': ariaLabel = '페이지 이동',
  disabled = false,
  className,
}) => {
  const pageNumbers = useMemo(() => pageWindow(page, totalPages, delta), [page, totalPages, delta]);

  if (hideOnSinglePage && totalPages <= 1) return null;
  const atFirst = page <= 1;
  const atLast = page >= totalPages;
  const arrow = (label: string, target: number, off: boolean, Glyph: (typeof icons)[keyof typeof icons]) => (
    <button
      type="button"
      className="its-pagination-btn its-pagination-arrow"
      disabled={disabled || off}
      onClick={() => onChange(target)}
      title={label}
      aria-label={label}
    >
      <Glyph size="0.875rem" strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
  return (
    <nav className={`its-pagination${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
      {showFirstLast && arrow('처음 페이지', 1, atFirst, icons.chevronsLeft)}
      {arrow('이전 페이지', Math.max(1, page - 1), atFirst, icons.chevronLeft)}
      {pageNumbers.map((p) => (
        <button
          key={p}
          type="button"
          className={`its-pagination-btn${p === page ? ' active' : ''}`}
          disabled={disabled}
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}
      {arrow('다음 페이지', Math.min(totalPages, page + 1), atLast, icons.chevronRight)}
      {showFirstLast && arrow('마지막 페이지', totalPages, atLast, icons.chevronsRight)}
    </nav>
  );
};
