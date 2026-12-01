// 날짜 도우미 — 광고 인사이트 utils/format(ym·prevM) · utils/dayRange 에서 범용 부분만 가져왔다.
// 비교 기간(전월 동기간 등) 계산은 서비스 규칙이라 넣지 않는다. 날짜는 모두 'YYYY-MM-DD', 달은 'YYYY-MM' 글자로 다룬다

/** 일·기간 — 하루만 고르면 from === to */
export interface DayRange {
  from: string;
  to: string;
}

/** 두 자리로 채운다 (3 → '03') */
export const pad = (n: number): string => String(n).padStart(2, '0');

/** (2026, 3) → '2026-03' */
export const ym = (y: number | string, m: number | string): string => `${y}-${pad(+m)}`;

/** 전달 ('2026-01' → '2025-12'). 형식이 틀리면 빈 글자 */
export const prevM = (mo?: string): string => {
  if (!mo || typeof mo !== 'string') return '';
  const [y, m] = mo.split('-').map(Number);
  if (!y || !m) return '';
  return m === 1 ? ym(y - 1, 12) : ym(y, m - 1);
};

/** 다음 달 ('2025-12' → '2026-01'). 형식이 틀리면 빈 글자 */
export const nextM = (mo?: string): string => {
  if (!mo || typeof mo !== 'string') return '';
  const [y, m] = mo.split('-').map(Number);
  if (!y || !m) return '';
  return m === 12 ? ym(y + 1, 1) : ym(y, m + 1);
};

/** 달을 min~max 안으로 맞춘다 (모두 'YYYY-MM') */
export const clampMonth = (mo: string, min: string, max: string): string => (mo < min ? min : mo > max ? max : mo);

/** Date → 'YYYY-MM-DD' (로컬 날짜 기준) */
export const toDayKey = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** 'YYYY-MM-DD' → Date (로컬 자정) */
export const fromDayKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

/** 그 달의 날짜 수 ('2026-11' → 30) */
export const daysOfMonth = (month: string): number => new Date(+month.slice(0, 4), +month.slice(5, 7), 0).getDate();

/** 시작·끝이 뒤바뀌어도 앞뒤를 바로잡는다 */
export const orderedRange = (a: string, b: string): DayRange => (a <= b ? { from: a, to: b } : { from: b, to: a });

export const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

/** '2026-11-05' → '2026.11.05 (목)' */
export const dayLabel = (day: string): string => `${day.replace(/-/g, '.')} (${WEEKDAY_LABELS[fromDayKey(day).getDay()]})`;

/** 범위 표시 글자 — 하루면 '2026.11.05', 기간이면 '2026.11.01 ~ 11.05' (해가 다르면 끝에도 연도) */
export const rangeLabel = (r: DayRange): string => {
  if (r.from === r.to) return r.from.replace(/-/g, '.');
  const sameYear = r.from.slice(0, 4) === r.to.slice(0, 4);
  const end = sameYear ? r.to.slice(5).replace('-', '.') : r.to.replace(/-/g, '.');
  return `${r.from.replace(/-/g, '.')} ~ ${end}`;
};

/** 일수 (양 끝 포함) */
export const rangeDays = (r: DayRange): number =>
  Math.round((fromDayKey(r.to).getTime() - fromDayKey(r.from).getTime()) / 86400000) + 1;

/** 날짜를 n 일 옮긴다 ('2026-11-30', 1 → '2026-12-01', 음수면 앞으로) */
export const addDays = (day: string, n: number): string => {
  const d = fromDayKey(day);
  d.setDate(d.getDate() + n);
  return toDayKey(d);
};
