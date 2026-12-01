/** 천 단위 쉼표 (반올림) — 표·건수 배지 공통 숫자 표기 */
export const fmt = (n: number): string => Math.round(n).toLocaleString('ko-KR');
