import React from 'react';
import { Toggle as TogglePrimitive } from 'radix-ui';
import { resolveIcon, type IconRef } from './Icon';
import { cx } from '../utils/cx';

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> {
  /** 크기 — md(기본, 높이 2rem) · sm(1.75rem, 표 위 도구 줄 — Button size="xs" 와 같은 높이) */
  size?: 'md' | 'sm';
  /** 함께 표시할 아이콘 — 세트 이름('filter') 또는 lucide 아이콘 */
  icon?: IconRef;
  /** 아이콘만 있는 정사각형 버튼 — aria-label 을 꼭 함께 넘긴다 */
  iconOnly?: boolean;
}

/**
 * 혼자 켜고 끄는 버튼 (Radix Toggle) — 즐겨찾기·"합계 줄 보기"처럼 눌러 둔 상태가 남는 버튼. 켜지면 aria-pressed=true.
 * 여러 개 중 하나를 고르면 SegmentedControl, 설정을 켜고 끄면 Switch
 */
export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ size = 'md', icon, iconOnly, className, children, ...rest }, ref) => {
    const Glyph = icon ? resolveIcon(icon) : null;
    return (
      <TogglePrimitive.Root
        {...rest}
        ref={ref}
        className={cx('its-btn its-toggle', size === 'sm' && 'its-btn-xs', iconOnly ? 'ic' : Glyph && 'its-btn-icon', className)}
      >
        {Glyph && <Glyph size={size === 'sm' ? '0.875rem' : '1rem'} aria-hidden="true" />}
        {children != null && children !== false && !(iconOnly && Glyph) && (Glyph ? <span>{children}</span> : children)}
      </TogglePrimitive.Root>
    );
  }
);
Toggle.displayName = 'Toggle';
