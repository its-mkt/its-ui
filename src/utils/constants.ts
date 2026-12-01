/** 반응형 기준 폭(px) — 스타일 mixins 의 $breakpoints 와 같은 값 (광고 인사이트 utils/constants 와 같다) */
export const BREAKPOINTS = { sm: 480, md: 768, lg: 1024, xl: 1280, xxl: 1440 } as const;

/** 휴대폰을 가로로 눕힌 화면의 높이 상한(px) — 스타일의 $phone-landscape-height 와 같은 값 */
export const PHONE_LANDSCAPE_HEIGHT = 500;

/** 휴대폰 배치 조건 — 스타일의 mixins.mobile 과 같다 (md 이하, 또는 lg 이하이면서 높이 500px 이하인 가로 화면) */
export const MOBILE_LAYOUT_QUERY = `(max-width: ${BREAKPOINTS.md}px), (max-width: ${BREAKPOINTS.lg}px) and (max-height: ${PHONE_LANDSCAPE_HEIGHT}px)`;
