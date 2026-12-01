import React from 'react';

export interface SkelBarProps {
  /** 막대 너비 (CSS 길이) — 없으면 100% */
  width?: string;
  /** 막대 높이 (CSS 길이) — 없으면 1rem */
  height?: string;
  /** @deprecated width 를 쓴다 */
  w?: string;
  /** @deprecated height 를 쓴다 */
  h?: string;
  /** its-skeleton 뒤에 덧붙일 클래스 */
  className?: string;
}

/** 회색 자리표시 막대 (공용 .its-skeleton 색·깜빡임) */
export const SkelBar: React.FC<SkelBarProps> = ({ width, height, w, h, className = '' }) => (
  <span className={`its-skeleton ${className}`.trim()} style={{ width: width ?? w, height: height ?? h }} aria-hidden="true" />
);
const Bar = SkelBar;

export interface SkelRowsProps {
  /** 줄 수 */
  rows?: number;
  /** 칸마다 막대 너비 */
  widths: string[];
  className?: string;
}

/** 실제 표 안(tbody)에 넣는 자리표시 행 — widths 는 칸마다 막대 너비 */
export const SkelRows: React.FC<SkelRowsProps> = ({ rows = 5, widths, className }) => (
  <>
    {Array.from({ length: rows }, (_, i) => (
      <tr key={i} className={`its-skeleton-tr${className ? ` ${className}` : ''}`} aria-hidden="true">
        {widths.map((w, ci) => (
          <td key={ci}>
            <Bar width={w} />
          </td>
        ))}
      </tr>
    ))}
  </>
);

/** 표 모양 자리표시 (표를 아직 그릴 수 없을 때 카드 안에 둔다) */
export const SkelTable: React.FC<{ /** 줄 수 */ rows?: number; className?: string }> = ({ rows = 5, className }) => (
  <div className={`its-skeleton-table${className ? ` ${className}` : ''}`} aria-hidden="true">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="its-skeleton-row">
        <Bar width="24%" />
        <Bar width="12%" />
        <Bar width="12%" />
        <Bar width="12%" />
        <Bar width="16%" />
      </div>
    ))}
  </div>
);

/** 차트 카드 자리표시 (제목 · 그래프 · 범례 자리) */
export const SkelChartCard: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`its-card its-skeleton-card${className ? ` ${className}` : ''}`} aria-hidden="true">
    <Bar width="40%" height="1rem" />
    <Bar height="12rem" className="its-skeleton-chart" />
    <Bar width="50%" height="0.75rem" />
  </div>
);

const LIST_WIDTHS = ['90%', '70%', '55%', '40%', '28%', '18%'];
/** 순위형 막대 목록 자리표시 — 카드 안에 둔다 */
export const SkelList: React.FC = () => (
  <>
    {LIST_WIDTHS.map((w) => (
      <div key={w} className="its-skeleton-list">
        <Bar width="5.5rem" height="0.75rem" />
        <span className="its-skeleton-list-track">
          <Bar width={w} height="1.25rem" />
        </span>
        <Bar width="3rem" height="0.75rem" />
      </div>
    ))}
  </>
);
