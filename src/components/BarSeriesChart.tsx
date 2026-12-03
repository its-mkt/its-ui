import React, { useEffect, useId, useRef, useState } from 'react';
import { fmt } from '../utils/format';
import { axisLabel, FINE_STEPS, measureSvgText, niceMax } from '../utils/chart';
import { cx } from '../utils/cx';
import { useElementWidth } from '../hooks/useElementWidth';
import { EmptyState } from './EmptyState';
import { Legend } from './Legend';

/** 차트 위 통계 줄에 보일 칸 */
export type BarSeriesStat = 'sum' | 'avg' | 'max' | 'min';

export interface BarSeriesChartProps {
  /** 가로축 글자 — 짧게 ('3', '1월') */
  labels: string[];
  /** 가로축 둘째 줄 (요일 등) — 주면 축 글자가 두 줄이 된다 */
  subLabels?: string[];
  /** 툴팁·통계 줄에 쓸 긴 이름 ('3월 5일 (수)') — 없으면 labels */
  titles?: string[];
  /** labels 순서대로의 값 — null 은 값이 없는 기간 (막대 없음, 평균·통계·툴팁에서 뺀다) */
  values: (number | null)[];
  /** 값 단위 — 툴팁·통계 값 뒤 ('회', '명') */
  unit: string;
  /** 평균 점선 + '평균 N' 글자 (기본 true) */
  average?: boolean;
  /** 평균 이름 — '일평균' · '월평균' (점선 글자·통계 줄·범례) */
  averageLabel?: string;
  /** 진행 중인 기간(오늘·이번 달) — 빗금 막대로 그리고 평균·최고·최저에서 뺀다 */
  partial?: number[];
  /** 주말 기간 — 축 글자를 --its-weekend 색, 막대를 옅게 */
  weekend?: number[];
  /** 최고값 막대·글자를 강조색으로 (기본 true) */
  highlightMax?: boolean;
  /** 차트 위 통계 줄 — true 면 합계·평균·최고·최저, 배열이면 그 칸만 (기본 false) */
  stats?: boolean | BarSeriesStat[];
  /** 통계 줄 합계 이름 — '누계' 등 (기본 '합계') */
  sumLabel?: string;
  /** 막대 이름 — 범례 첫 칸 ('방문 수', '월 합계'). 없으면 범례를 그리지 않는다 */
  seriesName?: string;
  /** 막대를 누르면 (연간 차트에서 그 달로 이동 등) — 막대가 키보드로도 눌리는 버튼이 된다. 터치 기기는 첫 탭에 값, 두 번째 탭에 실행 */
  onSelect?: (index: number) => void;
  /** 모든 값이 없거나 0 일 때 문구 */
  emptyMessage?: React.ReactNode;
  /** 차트 이름 (스크린 리더) — '일별 방문 추이' */
  'aria-label'?: string;
  className?: string;
}

/** 폭이 이보다 좁으면 휴대폰 배치 — 높이 232px, 왼쪽 축 여백을 줄이고 평균 글자를 선 위 안쪽에 둔다 */
const NARROW_WIDTH = 520;

/** 툴팁 요소 — 글자는 textContent 로만 넣는다 */
const el = (tag: string, className?: string, text?: string): HTMLElement => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
};

/**
 * 카드 안에 넣는 단일 계열 막대 차트 — 일별·월별 추이 한 줄. 평균 점선, 통계 줄(합계·평균·최고·최저),
 * 주말 글자색 · 진행 중 기간 빗금 · 최고값 강조, 막대 위 툴팁(TipHost 자리)을 그린다.
 * 여러 계열을 견주거나 차트 종류를 바꾸려면 MultiChart
 */
export const BarSeriesChart: React.FC<BarSeriesChartProps> = ({
  labels,
  subLabels,
  titles,
  values,
  unit,
  average = true,
  averageLabel = '평균',
  partial = [],
  weekend = [],
  highlightMax = true,
  stats = false,
  sumLabel = '합계',
  seriesName,
  onSelect,
  emptyMessage = '이 기간에 기록된 값이 없습니다.',
  'aria-label': ariaLabel,
  className,
}) => {
  const patternId = `its-bsc-${useId().replace(/:/g, '')}`;
  const { ref: boxRef, width: W } = useElementWidth([labels.length]);
  const [hover, setHover] = useState<number | null>(null);
  const tapRef = useRef<number | null>(null);
  /** 공용 #its-tip 을 지금 이 차트가 채우고 있는지 (다른 차트·TipHost 가 쓰는 중이면 건드리지 않으려고) */
  const ownsTip = useRef(false);

  const n = values.length;
  const has = (i: number) => values[i] != null;
  const val = (i: number) => values[i] ?? 0;
  const present = values.map((_, i) => i).filter(has);
  const partialSet = new Set(partial);
  const weekendSet = new Set(weekend);
  const closed = present.filter((i) => !partialSet.has(i));
  const base = closed.length ? closed : present;
  const avg = base.length ? base.reduce((a, i) => a + val(i), 0) / base.length : 0;
  const sum = present.reduce((a, i) => a + val(i), 0);
  const top = present.length ? Math.max(...present.map(val)) : 0;
  const rmx = base.length ? Math.max(...base.map(val)) : 0;
  const rmn = base.length ? Math.min(...base.map(val)) : 0;
  const iMax = base.find((i) => val(i) === rmx) ?? -1;
  const iMin = base.find((i) => val(i) === rmn) ?? -1;
  const lastI = present[present.length - 1] ?? -1;
  const titleOf = (i: number) => titles?.[i] ?? labels[i] ?? '';

  // 크기 — 원본(광고 인사이트 화면별 통계) 값 그대로, 좁으면 휴대폰 배치
  const mob = W < NARROW_WIDTH;
  const h = mob ? 232 : Math.min(340, Math.max(248, Math.round(W * 0.05) * 4));
  const pl = mob ? 36 : 48;
  const avgText = `${averageLabel} ${fmt(avg)}`;
  const pr = mob || !average ? 4 : 4 * Math.ceil((measureSvgText(avgText, 12) + 16) / 4);
  const pt = 24;
  const pb = subLabels ? 32 : 24;
  const nice = niceMax(Math.max(4, top), FINE_STEPS);
  const bw = n ? (W - pl - pr) / n : 1;
  const y = (v: number) => pt + (h - pt - pb) * (1 - v / nice);
  const showAllValues = n <= 16 && bw >= 36;
  const labelStep = Math.ceil(n / Math.max(4, Math.floor((W - pl - pr) / (mob ? 30 : 34))));

  /** TipHost(#its-tip) 자리에 그 기간 값·평균 대비를 그린다. at: 커서 위치, 없으면 막대 위 (키보드 포커스) */
  const showTip = (i: number, at?: { x: number; y: number }, target?: Element) => {
    setHover(i);
    const tip = document.getElementById('its-tip');
    if (!tip) return;
    const v = val(i);
    const box = el('div', 'its-chart-tip');
    const head = el('div', 'its-chart-tip-head');
    head.append(el('span', undefined, titleOf(i) + (partialSet.has(i) ? ' · 집계 중' : '')), el('b', undefined, `${fmt(v)}${unit}`));
    box.append(head);
    if (average && avg > 0) {
      const diff = ((v - avg) / avg) * 100;
      const row = el('div', 'its-chart-tip-row');
      row.append(el('span', undefined, `${averageLabel} 대비`), el('b', diff >= 0 ? 'up' : 'down', `${diff >= 0 ? '+' : ''}${diff.toFixed(0)}%`));
      const list = el('div', 'its-chart-tip-list');
      list.append(row);
      box.append(list);
    }
    ownsTip.current = true;
    tip.classList.remove('desc');
    tip.replaceChildren(box);
    tip.style.opacity = '1';
    const r = target?.getBoundingClientRect();
    const cx0 = at?.x ?? (r ? r.left + r.width / 2 : 0);
    const cy0 = at?.y ?? (r ? r.top : 0);
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let tx = at ? cx0 + 14 : cx0 - tw / 2;
    if (tx + tw > window.innerWidth - 12) tx = at ? cx0 - tw - 14 : window.innerWidth - tw - 12;
    tx = Math.max(12, tx);
    let ty = at ? cy0 - th / 2 : cy0 - th - 8;
    ty = Math.min(Math.max(12, ty), window.innerHeight - th - 12);
    tip.style.left = `${tx}px`;
    tip.style.top = `${ty}px`;
  };

  const hideTip = () => {
    setHover(null);
    tapRef.current = null;
    if (!ownsTip.current) return;
    ownsTip.current = false;
    const tip = document.getElementById('its-tip');
    if (tip) tip.style.opacity = '0';
  };

  // 값이 바뀌면(연도 → 월 등) 예전 기간 툴팁·강조 띠를 지우고, 차트가 사라질 때도 띄워 둔 툴팁을 닫는다
  // 배열이 새로 만들어져도 내용이 같으면 그대로 둔다 (부모가 다시 그릴 때마다 닫히지 않게)
  const dataKey = JSON.stringify([labels, values]);
  useEffect(() => {
    hideTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataKey]);
  useEffect(
    () => () => {
      const tip = ownsTip.current ? document.getElementById('its-tip') : null;
      if (tip) tip.style.opacity = '0';
    },
    []
  );

  // 차트 밖을 누르면 (터치에서 첫 탭으로 띄운) 툴팁을 닫는다
  useEffect(() => {
    if (hover == null) return;
    const onDown = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        tapRef.current = null;
        hideTip();
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  const handleClick = (i: number, e: React.MouseEvent) => {
    if (!onSelect) return;
    const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (coarse && tapRef.current !== i) {
      tapRef.current = i;
      showTip(i, undefined, e.currentTarget);
      return;
    }
    hideTip();
    onSelect(i);
  };

  const isEmpty = !present.length || top <= 0;

  const statItems: { label: string; value: string; sub?: string }[] = [];
  if (!isEmpty && stats) {
    const want = stats === true ? (['sum', 'avg', 'max', 'min'] as BarSeriesStat[]) : stats;
    want.forEach((k) => {
      if (k === 'sum') statItems.push({ label: sumLabel, value: `${fmt(sum)}${unit}` });
      if (k === 'avg') statItems.push({ label: averageLabel, value: `${fmt(avg)}${unit}` });
      if (k === 'max' && iMax >= 0) statItems.push({ label: '최고', value: fmt(rmx), sub: titleOf(iMax) });
      if (k === 'min' && iMin >= 0) statItems.push({ label: '최저', value: fmt(rmn), sub: titleOf(iMin) });
    });
  }

  const ay = y(avg);
  const bandY = pt - 14;
  const bandH = h - pt - pb + 14;

  return (
    <div className={cx('its-bar-series-chart', className)}>
      {statItems.length > 0 && (
        <div className="its-bar-series-chart-stats">
          {statItems.map((s) => (
            <div key={s.label} className="its-bar-series-chart-stat">
              <div className="its-bar-series-chart-stat-label">{s.label}</div>
              <div className="its-bar-series-chart-stat-value">
                {s.value}
                {s.sub && <small>{s.sub}</small>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="its-bar-series-chart-box" ref={boxRef}>
        {isEmpty ? (
          <EmptyState message={emptyMessage} />
        ) : (
          <svg
            viewBox={`0 0 ${W} ${h}`}
            width={W}
            height={h}
            role={onSelect ? 'group' : 'img'}
            aria-label={ariaLabel}
            onPointerLeave={(e) => e.pointerType === 'mouse' && hideTip()}
          >
            <defs>
              <pattern id={patternId} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect className="its-bar-series-chart-hatch" width="3" height="6" />
              </pattern>
            </defs>

            {[0, 1, 2, 3, 4].map((g) => {
              const v = (nice * g) / 4;
              const yy = y(v);
              return (
                <g key={g}>
                  <line className="its-bar-series-chart-grid" x1={pl} x2={W - pr} y1={yy} y2={yy} strokeDasharray={g ? '2 4' : undefined} />
                  <text x={pl - 8} y={yy + 4} textAnchor="end">
                    {mob ? axisLabel(v) : fmt(v)}
                  </text>
                </g>
              );
            })}

            <rect
              className={cx('its-bar-series-chart-band', hover != null && 'on')}
              x={hover != null ? pl + hover * bw : 0}
              y={bandY}
              width={bw}
              height={bandH}
            />

            {values.map((_, i) => {
              const x = pl + i * bw;
              const isPartial = partialSet.has(i);
              const isWeekend = weekendSet.has(i);
              const isMax = highlightMax && i === iMax && rmx > 0;
              const showLabel = i % labelStep === 0 || (!mob && i === n - 1);
              return (
                <g key={i}>
                  {has(i) && (
                    <>
                      <rect
                        className={cx('its-bar-series-chart-bar', isPartial ? 'partial' : isWeekend && 'weekend', isMax && 'max')}
                        x={x + bw * 0.16}
                        y={y(val(i))}
                        width={bw * 0.68}
                        height={Math.max(val(i) > 0 ? 1.5 : 0, h - pb - y(val(i)))}
                        // CSS fill 보다 앞서야 빗금이 보인다 (속성 fill 은 CSS 에 진다)
                        style={isPartial ? { fill: `url(#${patternId})` } : undefined}
                      />
                      {(showAllValues || i === iMax || (!mob && i === lastI)) && (
                        <text className={cx('its-bar-series-chart-value', isMax && 'max')} x={x + bw / 2} y={y(val(i)) - 5} textAnchor="middle">
                          {bw >= 36 ? fmt(val(i)) : axisLabel(val(i))}
                        </text>
                      )}
                    </>
                  )}
                  {showLabel && (
                    <>
                      <text className={cx(!subLabels && isWeekend && 'weekend')} x={x + bw / 2} y={subLabels ? h - 17 : h - 6} textAnchor="middle">
                        {labels[i]}
                      </text>
                      {subLabels && (
                        <text className={cx('its-bar-series-chart-sub', isWeekend && 'weekend')} x={x + bw / 2} y={h - 5} textAnchor="middle">
                          {subLabels[i]}
                        </text>
                      )}
                    </>
                  )}
                </g>
              );
            })}

            {average && (
              <g className="its-bar-series-chart-average">
                <line x1={pl} x2={W - pr} y1={ay} y2={ay} />
                <text x={mob ? pl + 6 : W - pr + 8} y={mob ? ay - 5 : ay + 4} textAnchor="start">
                  {avgText}
                </text>
              </g>
            )}

            {values.map((_, i) =>
              has(i) ? (
                <rect
                  key={i}
                  className={cx('its-bar-series-chart-hit', onSelect && 'selectable')}
                  x={pl + i * bw}
                  y={bandY}
                  width={bw}
                  height={bandH}
                  tabIndex={onSelect ? 0 : undefined}
                  role={onSelect ? 'button' : undefined}
                  aria-label={onSelect ? `${titleOf(i)} ${fmt(val(i))}${unit}` : undefined}
                  onPointerMove={(e) => e.pointerType === 'mouse' && showTip(i, { x: e.clientX, y: e.clientY })}
                  onPointerDown={(e) => e.pointerType !== 'mouse' && !onSelect && showTip(i, undefined, e.currentTarget)}
                  onClick={(e) => handleClick(i, e)}
                  onFocus={(e) => showTip(i, undefined, e.currentTarget)}
                  onBlur={hideTip}
                  onKeyDown={(e) => {
                    if (onSelect && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      hideTip();
                      onSelect(i);
                    }
                  }}
                />
              ) : (
                <rect
                  key={i}
                  className="its-bar-series-chart-hit empty"
                  x={pl + i * bw}
                  y={bandY}
                  width={bw}
                  height={bandH}
                  onPointerMove={() => hover != null && hideTip()}
                />
              )
            )}
          </svg>
        )}
      </div>

      {!isEmpty && seriesName && (
        <Legend>
          <span>
            <i className="its-bar-series-chart-swatch" />
            {seriesName}
          </span>
          {weekend.length > 0 && (
            <span>
              <i className="its-bar-series-chart-swatch weekend" />
              주말
            </span>
          )}
          {partial.some(has) && (
            <span>
              <i className="its-bar-series-chart-swatch partial" />
              진행 중 ({average ? `${averageLabel}·` : ''}최고·최저 제외)
            </span>
          )}
          {highlightMax && (
            <span>
              <i className="its-bar-series-chart-swatch max" />
              최고
            </span>
          )}
          {average && (
            <span>
              <i className="its-bar-series-chart-swatch average" />
              {averageLabel}
            </span>
          )}
          {onSelect && <span className="its-legend-note">막대를 누르면 이동</span>}
        </Legend>
      )}
    </div>
  );
};
