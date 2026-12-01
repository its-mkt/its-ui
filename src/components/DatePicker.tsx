import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { icons } from './Icon';
import {
  ym,
  WEEKDAY_LABELS,
  addDays,
  clampMonth,
  daysOfMonth,
  fromDayKey,
  nextM,
  orderedRange,
  pad,
  prevM,
  rangeDays,
  rangeLabel,
  toDayKey,
  type DayRange,
} from '../utils/date';
import { cx } from '../utils/cx';
import { useDismiss } from '../hooks/useDismiss';
import { Dropdown } from './Dropdown';

/** 왼쪽 빠른 기간 목록의 한 줄 */
export interface DatePreset {
  /** 목록에 보일 이름 ('최근 7일') */
  label: string;
  /** 오늘('YYYY-MM-DD')을 받아 범위를 돌려준다. null 이면 고른 범위를 지운다 (월 단위로 보기) */
  range: (today: string) => DayRange | null;
}

/** 최근 n 일 (오늘 포함) */
const lastDays = (n: number) => (today: string): DayRange => ({ from: addDays(today, -(n - 1)), to: today });

/** 기본 빠른 기간 — 전체 기간(지우기) · 오늘 · 최근 7일 · 최근 30일 */
export const DEFAULT_DATE_PRESETS: DatePreset[] = [
  { label: '전체 기간', range: () => null },
  { label: '오늘', range: lastDays(1) },
  { label: '최근 7일', range: lastDays(7) },
  { label: '최근 30일', range: lastDays(30) },
];

export interface DatePickerProps {
  /** 지금 고른 일·기간 — 없으면 월 단위로 보는 중 */
  value: DayRange | null;
  /** 고를 수 있는 가장 이른 날·늦은 날 (YYYY-MM-DD) */
  min: string;
  max: string;
  /** [적용] 을 누르면 고른 범위를, '전체 기간' 처럼 지우는 항목이면 null 을 넘긴다 */
  onChange: (range: DayRange | null) => void;
  /** 왼쪽 빠른 기간 목록 — 기본 DEFAULT_DATE_PRESETS, 빈 배열이면 목록을 숨긴다 */
  presets?: DatePreset[];
  className?: string;
}

const sameRange = (a: DayRange | null, b: DayRange | null) => (a && b ? a.from === b.from && a.to === b.to : a === b);

/**
 * 일·기간 선택 달력 — [📅] 아이콘 버튼을 누르면 왼쪽 빠른 기간 목록 + 오른쪽 달력이 열린다. 고른 범위가 있을 때만 버튼에 범위 글자가 붙는다.
 * 목록을 누르면 그 범위가 달력에 칠해지고, 달력에서는 첫 번째로 누른 날이 시작일, 두 번째로 누른 날이 종료일이다
 * (같은 날을 두 번 누르거나 하나만 누르면 그날 하루). 어느 쪽이든 [적용] 을 눌러야 바뀌고, 바깥 클릭·Esc 로 닫으면 적용하지 않는다.
 * 빠른 기간은 오늘을 기준으로 세되 min~max 밖은 잘라 낸다 (데이터가 어제까지면 '최근 7일' 은 6일). 휴대폰 폭에서는 목록이 달력 위 가로 줄이 된다.
 */
export const DatePicker: React.FC<DatePickerProps> = ({ value, min, max, onChange, presets = DEFAULT_DATE_PRESETS, className }) => {
  const [open, setOpen] = useState(false);
  // 적용 전에 고른 범위 — null 이면 '전체 기간'(지우기)
  const [draft, setDraft] = useState<DayRange | null>(value);
  // 시작일만 누르고 종료일을 기다리는 중
  const [anchor, setAnchor] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const startView = (value?.to || max).slice(0, 7);
  const [view, setView] = useState<string>(startView);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // 패널이 화면 오른쪽 밖으로 나가면 버튼 오른쪽 끝에 맞춘다 (휴대폰 폭에서 조작부 끝에 붙은 달력). 열 때 한 번 잰다
  const [alignEnd, setAlignEnd] = useState(false);

  useLayoutEffect(() => {
    if (!open || !panelRef.current || !rootRef.current) return;
    const left = rootRef.current.getBoundingClientRect().left;
    setAlignEnd(left + panelRef.current.offsetWidth > document.documentElement.clientWidth - 8);
  }, [open]);

  const close = () => setOpen(false);
  useDismiss(rootRef, open, close, (e) => {
    // 연·월 목록이 열려 있으면 목록만 닫는다 — 목록이 Esc 를 먼저 처리해 이미 닫혔으면 defaultPrevented 로 안다
    if (e.defaultPrevented || rootRef.current?.querySelector('.its-dropdown.open')) return;
    close();
    triggerRef.current?.focus({ preventScroll: true });
  });

  const openPanel = () => {
    setAnchor(null);
    setHover(null);
    setView(startView);
    setDraft(value);
    setOpen(true);
  };

  const minMonth = min.slice(0, 7);
  const maxMonth = max.slice(0, 7);
  const viewY = +view.slice(0, 4);
  const viewM = +view.slice(5, 7);
  const prevView = prevM(view);
  const nextView = nextM(view);
  const today = toDayKey(new Date());

  // 빠른 기간마다 실제 범위 — min~max 로 자르고, 다 잘려 나가면 고를 수 없다
  const presetRanges = useMemo(
    () =>
      presets.map((p) => {
        const r = p.range(today);
        if (!r) return { label: p.label, range: null, out: false };
        const clipped = { from: r.from < min ? min : r.from, to: r.to > max ? max : r.to };
        return { label: p.label, range: clipped, out: clipped.from > clipped.to };
      }),
    [presets, today, min, max]
  );

  // 기간을 고르는 동안 마우스를 옮길 때마다 다시 그리므로, 목록·칸은 바뀔 때만 만든다
  const yearOptions = useMemo(() => {
    const first = +minMonth.slice(0, 4);
    const last = +maxMonth.slice(0, 4);
    return Array.from({ length: last - first + 1 }, (_, i) => last - i).map((y) => ({ value: y, label: `${y}년` }));
  }, [minMonth, maxMonth]);
  const monthOptions = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => i + 1).map((m) => ({
        value: m,
        label: `${m}월`,
        disabled: ym(viewY, m) < minMonth || ym(viewY, m) > maxMonth,
      })),
    [viewY, minMonth, maxMonth]
  );
  // 연도를 바꿔 고를 수 없는 달이 되면 가장 가까운 달로 맞춘다
  const selectYear = (y: number) => setView(clampMonth(ym(y, viewM), minMonth, maxMonth));

  // 칸마다 날짜와 읽어 줄 이름 ('2026.11.05 (목)') — 요일은 칸 위치로 안다
  const cells = useMemo(() => {
    const lead = fromDayKey(`${view}-01`).getDay();
    const out: ({ day: string; label: string } | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= daysOfMonth(view); d++) {
      const day = `${view}-${pad(d)}`;
      out.push({ day, label: `${day.replace(/-/g, '.')} (${WEEKDAY_LABELS[(lead + d - 1) % 7]})` });
    }
    while (out.length % 7) out.push(null);
    return out;
  }, [view]);

  const pick = (day: string) => {
    if (!anchor) {
      setAnchor(day);
      setDraft({ from: day, to: day });
      return;
    }
    setDraft(orderedRange(anchor, day));
    setAnchor(null);
  };

  const pickPreset = (range: DayRange | null) => {
    setAnchor(null);
    setHover(null);
    setDraft(range);
    if (range) setView(range.to.slice(0, 7));
  };

  const confirm = () => {
    onChange(draft);
    close();
  };

  // 달력에 칠할 범위 — 기간을 고르는 중이면 시작일~마우스 위치, 아니면 고른 범위
  const shown: DayRange | null = anchor ? orderedRange(anchor, hover || anchor) : draft;
  const summary = anchor
    ? '종료일을 누르세요 (같은 날을 다시 누르면 하루)'
    : draft
      ? `${rangeLabel(draft)}${draft.from === draft.to ? '' : ` · ${rangeDays(draft)}일`}`
      : '시작일을 누르세요';
  // 종료일을 기다리는 중이거나 지금 값과 같으면 적용할 것이 없다
  const canApply = !anchor && !sameRange(draft, value);

  return (
    <div className={cx('its-date-picker', open && 'open', !!value && 'on', className)} ref={rootRef}>
      <button
        type="button"
        className="its-date-picker-trigger"
        data-btn="date-picker"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={value ? `일·기간 ${rangeLabel(value)} 선택됨` : '일·기간 선택'}
        title={value ? `${rangeLabel(value)} 조회 중` : '일 또는 기간으로 조회'}
        onClick={() => (open ? close() : openPanel())}
        ref={triggerRef}
      >
        <icons.calendar aria-hidden="true" />
        {value && <span className="its-date-picker-text">{rangeLabel(value)}</span>}
      </button>

      {open && (
        <div className={cx('its-date-picker-panel', alignEnd && 'end')} role="dialog" aria-label="일·기간 선택" ref={panelRef}>
          {presetRanges.length > 0 && (
            <div className="its-date-picker-presets" role="group" aria-label="빠른 기간">
              {presetRanges.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className={cx('its-date-picker-preset', !anchor && sameRange(p.range, draft) && 'on')}
                  aria-pressed={!anchor && sameRange(p.range, draft)}
                  disabled={p.out}
                  title={p.out ? '데이터가 없는 기간입니다' : p.range ? rangeLabel(p.range) : undefined}
                  onClick={() => pickPreset(p.range)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
          <div className="its-date-picker-calendar">
            <div className="its-date-picker-head">
              <button type="button" className="its-date-picker-nav" aria-label="이전 달" disabled={prevView < minMonth} onClick={() => setView(prevView)}>
                <icons.chevronLeft strokeWidth={2.25} aria-hidden="true" />
              </button>
              <div className="its-date-picker-title">
                <Dropdown ariaLabel="연도 선택" value={viewY} options={yearOptions} onChange={selectYear} />
                <Dropdown ariaLabel="월 선택" value={viewM} options={monthOptions} onChange={(m) => setView(ym(viewY, m))} />
              </div>
              <button type="button" className="its-date-picker-nav" aria-label="다음 달" disabled={nextView > maxMonth} onClick={() => setView(nextView)}>
                <icons.chevronRight strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>
            <div className="its-date-picker-grid" role="grid" onMouseLeave={() => setHover(null)}>
              {WEEKDAY_LABELS.map((w, i) => (
                <span key={w} className={cx('its-date-picker-weekday', i === 0 && 'sun', i === 6 && 'sat')} role="columnheader">
                  {w}
                </span>
              ))}
              {cells.map((cell, i) => {
                if (!cell) return <span key={`e${i}`} className="its-date-picker-empty" />;
                const { day, label } = cell;
                const out = day < min || day > max;
                const inRange = !!shown && day >= shown.from && day <= shown.to;
                const cls = cx(
                  'its-date-picker-day',
                  i % 7 === 0 && 'sun',
                  i % 7 === 6 && 'sat',
                  day === today && 'today',
                  inRange && 'in',
                  shown?.from === day && 'start',
                  shown?.to === day && 'end'
                );
                return (
                  <button
                    key={day}
                    type="button"
                    className={cls}
                    role="gridcell"
                    disabled={out}
                    aria-selected={inRange}
                    aria-label={label}
                    title={out ? `${label} (데이터 없음)` : undefined}
                    onMouseEnter={() => anchor && setHover(day)}
                    onClick={() => pick(day)}
                  >
                    {+day.slice(8)}
                  </button>
                );
              })}
            </div>
            <div className="its-date-picker-foot">
              <span className="its-date-picker-summary" aria-live="polite">
                {summary}
              </span>
              <button type="button" className="its-date-picker-confirm" disabled={!canApply} onClick={confirm}>
                적용
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
