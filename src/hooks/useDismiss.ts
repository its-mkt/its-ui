import { useEffect, type RefObject } from 'react';

/**
 * 열린 메뉴·목록을 바깥 클릭이나 Esc 로 닫는다.
 * @param ref 이 요소 안을 누르면 닫지 않는다
 * @param open 열려 있을 때만 듣는다
 * @param close 닫을 때 부를 함수
 * @param onEscape Esc 를 눌렀을 때 close 대신 부를 함수 — 안쪽 목록부터 닫거나 닫은 뒤 포커스를 돌려줄 때
 */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
  onEscape?: (e: KeyboardEvent) => void
): void {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (onEscape) onEscape(e);
      else close();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
    // close 는 setState 를 부르는 함수라 바뀌어도 다시 달 필요가 없다
  }, [open]);
}
