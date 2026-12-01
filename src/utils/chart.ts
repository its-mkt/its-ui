// 차트 도우미 — 광고 인사이트 utils/format 에서 SVG 차트가 쓰는 부분만 가져왔다

/** 지금 문서의 1rem(px) — SVG 안 크기를 글자 크기에 맞출 때 */
export const rem = (): number => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

/** SVG 글자 폭(px)을 캔버스로 잰다 — 글자가 겹치지 않게 자리를 잡을 때 */
export const measureSvgText = (() => {
  let ctx: CanvasRenderingContext2D | null = null;
  return (text: string, fontSize: number): number => {
    if (!ctx) ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return text.length * fontSize * 0.6;
    ctx.font = `500 ${fontSize}px "Pretendard Variable", "Pretendard", sans-serif`;
    return ctx.measureText(text).width;
  };
})();

/** 축 최댓값을 보기 좋은 수로 올린다 (437 → 500, 1,820 → 2,000) */
export const niceMax = (v: number): number => {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  return Math.ceil(v / p) * p;
};

/** 축 눈금 글자 — 1,000 이상은 k (1500 → '1.5k') */
export const axisLabel = (v: number): string => (v >= 1000 ? +(v / 1000).toFixed(1) + 'k' : String(Math.round(v)));
