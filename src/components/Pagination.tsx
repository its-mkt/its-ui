import React, { useMemo } from 'react';
import { icons } from './Icon';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** 현재 페이지 양옆으로 보여 줄 번호 개수 */
  delta?: number;
  /** 전체가 1쪽뿐이면 그리지 않는다 (기본 false) */
  hideOnSinglePage?: boolean;
  /** 이 페이지 이동의 이름 (스크린 리더) — 한 화면에 여럿이면 구분해 준다 (기본 '페이지 이동') */
  'aria-label'?: string;
  /** 불러오는 중처럼 잠시 누를 수 없을 때 — 모든 버튼을 막는다 */
  disabled?: boolean;
  className?: string;
}

/** [‹] 1 … 4 5 [6] 7 8 … 20 [›] — 처음·끝 번호와 현재 주변만 보이고 나머지는 … 로 줄인다 */
export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
  delta = 2,
  hideOnSinglePage = false,
  'aria-label': ariaLabel = '페이지 이동',
  disabled = false,
  className,
}) => {
  const pageNumbers = useMemo((): (number | 'ellipsis')[] => {
    const result: (number | 'ellipsis')[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
        result.push(i);
      } else if (result[result.length - 1] !== 'ellipsis') {
        result.push('ellipsis');
      }
    }
    return result;
  }, [page, totalPages, delta]);

  if (hideOnSinglePage && totalPages <= 1) return null;
  return (
    <nav className={`its-pagination${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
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
      {pageNumbers.map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`el-${i}`} className="its-pagination-ellipsis">…</span>
        ) : (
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
