/** 클래스 이름 잇기 — 거짓 값(false·null·undefined·'')은 빼고 공백으로 잇는다. cx('its-text', size && `fs-${size}`) */
export const cx = (...parts: (string | false | null | undefined)[]): string => parts.filter(Boolean).join(' ');
