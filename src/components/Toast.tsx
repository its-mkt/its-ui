import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { icons } from './Icon';

/** ok: 성공(초록, 잠시 뒤 자동으로 닫힘) · warn: 주의·부분 실패(주황) · error: 실패(빨강) — warn·error 는 직접 닫을 때까지 둔다 */
export type ToastTone = 'ok' | 'warn' | 'error';

interface ToastItem {
  id: number;
  tone: ToastTone;
  message: React.ReactNode;
  /** 0 이면 자동으로 닫지 않는다 */
  duration: number;
  action?: ToastAction;
}

/** 토스트 안 실행 버튼 — "되돌리기" · "다시 시도" 처럼 그 결과에 바로 이어 할 일 */
export interface ToastAction {
  /** 버튼 글자 (동사로) */
  label: string;
  /** 누르면 실행하고 토스트를 닫는다 */
  onClick: () => void;
}

/** 성공 토스트가 떠 있는 시간 */
const OK_MS = 3000;
/** 실행 버튼이 있는 성공 토스트 — 버튼을 찾아 누를 시간을 더 준다 */
const ACTION_MS = 6000;
/** 한 번에 쌓아 두는 최대 개수 — 넘치면 오래된 것부터 지운다 */
const MAX = 4;

let items: ToastItem[] = [];
let seq = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const getSnapshot = () => items;

/** 토스트를 닫는다 */
export function dismissToast(id: number): void {
  items = items.filter((t) => t.id !== id);
  emit();
}

/**
 * 화면 위 가운데에 짧은 결과 알림을 띄운다 — 어느 화면·함수에서나 부를 수 있다 (ToastHost 가 그린다).
 * 저장·승인처럼 결과를 바로 알려야 하는 동작에 쓰고, 계속 보여야 하는 경고는 화면 안 Notice 로 둔다
 */
export interface ToastOptions {
  /** 떠 있는 시간(ms). 기본: ok 3000(실행 버튼이 있으면 6000) · warn·error 는 직접 닫을 때까지(0). 마우스를 올리거나 포커스가 들어오면 멈춘다 */
  duration?: number;
  /** 실행 버튼 — { label: '되돌리기', onClick } */
  action?: ToastAction;
}

export function showToast(message: React.ReactNode, tone: ToastTone = 'ok', options: ToastOptions = {}): number {
  const id = ++seq;
  const duration = options.duration ?? (tone === 'ok' ? (options.action ? ACTION_MS : OK_MS) : 0);
  items = [...items, { id, tone, message, duration, action: options.action }].slice(-MAX);
  emit();
  return id;
}

const ToastView: React.FC<{ item: ToastItem }> = ({ item }) => {
  // 성공은 잠시 뒤 닫고, 주의·실패는 읽고 닫을 수 있게 둔다.
  // 마우스를 올리거나 포커스가 들어와 있는 동안은 멈추고, 떠나면 남은 시간만큼 이어 간다 (읽을 시간 조절)
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const remaining = useRef(item.duration);
  useEffect(() => {
    if (!item.duration || paused) return;
    const start = Date.now();
    const t = window.setTimeout(() => dismissToast(item.id), remaining.current);
    return () => {
      window.clearTimeout(t);
      remaining.current -= Date.now() - start;
    };
  }, [item, paused]);
  const Icon = item.tone === 'ok' ? icons.success : icons.warning;
  return (
    <div
      className={`its-toast ${item.tone}`}
      role={item.tone === 'ok' ? 'status' : 'alert'}
      // 마우스만 멈춘다. 터치로 탭하면 호환 mouseenter 가 와도 mouseleave 가 늦게 와서 타이머가 멈춘 채 남는다
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        // 토스트 안 버튼끼리 옮길 때는 계속 멈춘다
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <Icon size="1rem" aria-hidden="true" />
      <span className="its-toast-msg">{item.message}</span>
      {item.action && (
        <button
          type="button"
          className="its-toast-action"
          onClick={() => {
            item.action!.onClick();
            dismissToast(item.id);
          }}
        >
          {item.action.label}
        </button>
      )}
      <button type="button" className="its-toast-close" aria-label="알림 닫기" onClick={() => dismissToast(item.id)}>
        <icons.close size="0.875rem" aria-hidden="true" />
      </button>
    </div>
  );
};

/** 토스트 자리 — 앱에 한 번만 둔다 (App). 헤더 바로 아래 가운데에 쌓인다 */
export const ToastHost: React.FC = () => {
  const list = useSyncExternalStore(subscribe, getSnapshot);
  if (!list.length) return null;
  return (
    <div className="its-toast-host" aria-live="polite">
      {list.map((t) => (
        <ToastView key={t.id} item={t} />
      ))}
    </div>
  );
};
