import React from 'react';
import { cx } from '../utils/cx';
import { fmt } from '../utils/format';
import { Delta } from './Delta';
import { EmptyState } from './EmptyState';

export interface RankBarsItem {
  /** 이름 (구분 키) */
  key: string;
  /** 기준 기간 값 — 막대 길이 */
  value: number;
  /** 비교 기간 값 — compare 일 때 아래 얇은 막대 */
  prev?: number | null;
  /** 막대 색 (CSS 값, 예: 'var(--its-chart-1)'). 없으면 기본 막대색(--its-bar) */
  color?: string;
  /** 값 뒤 흐린 보조 글자 (막대 끝·툴팁) — "(45건)" */
  sub?: string;
  /** 비교 기간 값 뒤 보조 글자 */
  prevSub?: string;
}

export interface RankBarsColumn {
  /** 머리글 */
  label: string;
  /** 칸 폭 (기본 2.5rem) */
  width?: string;
  /** 칸 내용 */
  render: (item: RankBarsItem, index: number) => React.ReactNode;
  /** 굵게 (점유율 등 주 값) */
  strong?: boolean;
}

export interface RankBarsProps {
  id?: string;
  /** 줄 목록 (보일 순서대로). 값이 0 인 줄은 숨긴다 (비교 모드에서 비교 기간 값이 있으면 남긴다) */
  items: RankBarsItem[];
  /** 비교 모드 — 굵은 막대(기준) 아래 얇은 막대(비교) + 증감 열 */
  compare?: boolean;
  /** 툴팁 제목에 붙는 기간 이름 — "11월" · "전월" */
  curLabel?: string;
  prevLabel?: string;
  /** 머리글 — 이름 열 · 막대 열 */
  nameLabel?: string;
  barLabel?: string;
  /** 값 글자 (기본 천 단위 쉼표) */
  format?: (value: number) => string;
  /** 막대 100% 가 되는 값 (비교 모드가 아닐 때). 없으면 가장 큰 값, 점유율이면 100 */
  max?: number;
  /** 증감 값 계산 — 기본 (값 − 비교) ÷ 비교 × 100. 점유율 차이처럼 직접 셀 때 */
  delta?: (item: RankBarsItem) => number | null;
  /** 증감 단위 (기본 '%', 점유율 차이면 '%p') */
  deltaUnit?: string;
  /** 오른쪽 값 열 — 비교 모드가 아니면 기본으로 값 한 칸, 비교 모드면 증감 뒤에 붙는다 (견적 건수 등) */
  columns?: RankBarsColumn[];
  /** 비교 막대 색 — 없으면 기준 막대와 같은 색을 옅게 */
  prevColor?: string;
  /** 이름 앞에 막대 색 점 */
  dots?: boolean;
  /** 이 순위까지만 색을 쓰고 나머지는 회색(--its-chart-8) */
  colorTop?: number;
  /** 주면 이름이 버튼이 되어 누르면 key 를 넘긴다 (검색 결과로 이동 등) */
  onSelect?: (key: string) => void;
  /** 이름 버튼에 마우스를 올리면 보이는 글 (기본 "○○ 자세히 보기") */
  selectTitle?: (key: string) => string;
  /** 줄이 하나도 없을 때 */
  emptyMessage?: React.ReactNode;
  className?: string;
}

const rateDelta = (it: RankBarsItem) => (it.prev ? Math.round(((it.value - it.prev) / it.prev) * 1000) / 10 : null);

/**
 * 순위형 가로 막대 목록 — 항목이 많아 도넛·누적 막대보다 순위와 값이 잘 읽혀야 할 때.
 * 줄마다 이름 · 막대 · 오른쪽 값 열. 비교 모드는 굵은 막대(기준) 아래 얇은 막대(비교)를 겹쳐 길이로 비교한다.
 * 막대 툴팁은 data-tip 이라 앱에 TipHost 가 있어야 보인다
 */
export const RankBars: React.FC<RankBarsProps> = ({
  id,
  items,
  compare = false,
  curLabel,
  prevLabel = '비교 기간',
  nameLabel = '이름',
  barLabel = '값',
  format = fmt,
  max,
  delta = rateDelta,
  deltaUnit = '%',
  columns,
  prevColor,
  dots,
  colorTop,
  onSelect,
  selectTitle = (k) => `${k} 자세히 보기`,
  emptyMessage = '표시할 데이터가 없습니다.',
  className,
}) => {
  const rows = items.filter((it) => it.value > 0 || (compare && (it.prev ?? 0) > 0));
  if (!rows.length) {
    return (
      <div id={id} className={className}>
        <EmptyState message={emptyMessage} />
      </div>
    );
  }

  const cols = columns ?? (compare ? [] : [{ label: barLabel, render: (it: RankBarsItem) => format(it.value), strong: true }]);
  // 비교 모드는 가장 긴 막대(기준·비교 통틀어)를 기준으로, 막대 끝에 값 글자가 붙으므로 70% 까지만 쓴다
  const scaleMax = Math.max(1, compare ? Math.max(...rows.map((it) => Math.max(it.value, it.prev ?? 0))) : (max ?? Math.max(...rows.map((it) => it.value))));
  const full = compare ? 70 : 100;
  // max 보다 큰 값도 막대가 옆 값 칸을 덮지 않게 full 에서 자른다
  const widthOf = (v: number) => (v > 0 ? Math.min(full, Math.max(1.5, (v / scaleMax) * full)) : 0);
  const tip = (it: RankBarsItem, period: string | undefined, v: number, sub?: string) =>
    `${period ? `${it.key} · ${period}` : it.key}|${format(v)}${sub ? ` ${sub}` : ''}`;

  return (
    <div id={id} className={cx('its-rank-bars', compare && 'cmp', dots && 'dots', className)}>
      {/* 열 머리글: 아래 줄과 같은 구조라 칸 폭이 어긋나지 않는다 */}
      <div className="its-rank-bars-row its-rank-bars-head" aria-hidden="true">
        <span className="its-rank-bars-name">{nameLabel}</span>
        <div className="its-rank-bars-bars">{barLabel}</div>
        <div className="its-rank-bars-values">
          {compare && <span className="its-rank-bars-delta">증감</span>}
          {cols.map((c) => (
            <span key={c.label} className="its-rank-bars-col" style={{ width: c.width }}>
              {c.label}
            </span>
          ))}
        </div>
      </div>
      {rows.map((it, idx) => {
        const color = colorTop !== undefined && idx >= colorTop ? 'var(--its-chart-8)' : (it.color ?? 'var(--its-bar)');
        const dot = dots && <i className="its-rank-bars-dot" style={{ background: color }} />;
        return (
          <div key={it.key} className={cx('its-rank-bars-row', compare && 'has-prev')}>
            {onSelect ? (
              <button type="button" className="its-rank-bars-name link" title={selectTitle(it.key)} onClick={() => onSelect(it.key)}>
                {dot}
                {it.key}
              </button>
            ) : (
              <span className="its-rank-bars-name" title={it.key}>
                {dot}
                {it.key}
              </span>
            )}
            <div className="its-rank-bars-bars">
              <div className="its-rank-bars-track">
                <div
                  className="its-rank-bars-fill"
                  style={{ width: `${widthOf(it.value)}%`, background: color }}
                  data-tip={tip(it, curLabel, it.value, it.sub)}
                />
                {/* 비교 모드: 기준 값은 굵은 막대 끝에 붙인다 */}
                {compare && (
                  <span className="its-rank-bars-cur-val">
                    {format(it.value)}
                    {it.sub && <span className="its-rank-bars-cur-sub">{it.sub}</span>}
                  </span>
                )}
              </div>
              {compare && (
                <div className="its-rank-bars-prev">
                  <div
                    className={cx('its-rank-bars-prev-fill', prevColor && 'solid')}
                    style={{ width: `${widthOf(it.prev ?? 0)}%`, background: prevColor ?? color }}
                    data-tip={tip(it, prevLabel, it.prev ?? 0, it.prevSub)}
                  />
                  <span className="its-rank-bars-prev-val">
                    {format(it.prev ?? 0)}
                    {it.prevSub && <span className="its-rank-bars-prev-sub">{it.prevSub}</span>}
                  </span>
                </div>
              )}
            </div>
            <div className="its-rank-bars-values">
              {compare && (
                <span className="its-rank-bars-delta">
                  <Delta value={delta(it)} unit={deltaUnit} size="xs" title={`${prevLabel} 대비`} />
                </span>
              )}
              {cols.map((c) => (
                <span key={c.label} className={cx('its-rank-bars-col', c.strong && 'strong')} style={{ width: c.width }}>
                  {c.render(it, idx)}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
