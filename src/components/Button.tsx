import React from 'react';
import { resolveIcon, type IconRef } from './Icon';
import { Spinner } from './Spinner';

type ButtonVariant = 'default' | 'primary' | 'danger' | 'link';
type ButtonSize = 'md' | 'sm' | 'xs';

export interface ButtonStyleProps {
  /** default: 기본 버튼 · primary: 강조(파란 배경) · danger: 삭제처럼 되돌릴 수 없는 실행(빨간 배경) · link: 밑줄 글자 버튼 */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 함께 표시할 아이콘 — 세트 이름('delete') 또는 lucide 아이콘 */
  icon?: IconRef;
  /** 아이콘 위치 — end 는 "열기 ↗" 처럼 글자 뒤에 둔다 */
  iconPosition?: 'start' | 'end';
  /** 아이콘만 있는 버튼 — aria-label 을 꼭 함께 넘긴다 */
  iconOnly?: boolean;
}

const ICON_SIZE: Record<ButtonSize, string> = { md: '1rem', sm: '0.875rem', xs: '0.8125rem' };

/** 아이콘 칸에 그릴 것 — 저장 중이면 돌아가는 고리, 아니면 Lucide 아이콘 */
const iconSlot = ({ icon, size = 'md' }: ButtonStyleProps, loading?: boolean): React.ReactNode => {
  if (loading) return <Spinner size={size === 'md' ? 'md' : 'sm'} label={null} />;
  if (!icon) return null;
  const Glyph = resolveIcon(icon);
  return <Glyph size={ICON_SIZE[size]} aria-hidden="true" />;
};

const buttonClass = (
  { variant = 'default', size = 'md', iconOnly }: ButtonStyleProps,
  hasIcon: boolean,
  className?: string
) => {
  const base =
    variant === 'link'
      ? 'its-link-btn'
      : `its-btn${variant === 'primary' ? ' acc' : variant === 'danger' ? ' acc danger' : ''}${size !== 'md' ? ` its-btn-${size}` : ''}${iconOnly ? ' ic' : hasIcon ? ' its-btn-icon' : ''}`;
  return className ? `${base} ${className}` : base;
};

const renderContent = (iconEl: React.ReactNode, iconPosition: ButtonStyleProps['iconPosition'] = 'start', children: React.ReactNode) => {
  const label = children != null && children !== false && (iconEl ? <span>{children}</span> : children);
  return iconPosition === 'end' ? <>{label}{iconEl}</> : <>{iconEl}{label}</>;
};

export interface ButtonProps extends ButtonStyleProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 저장·전송 중 — 아이콘 자리에 돌아가는 고리를 보이고 누르지 못하게 한다 (글자는 그대로 둬 폭이 흔들리지 않는다) */
  loading?: boolean;
}

/** 대시보드 공용 버튼. 화면별 모양은 className으로 덧입힌다. ref 는 button 요소로 간다 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, icon, iconPosition, iconOnly, loading, disabled, className, type = 'button', children, ...rest }, ref) => {
    const iconEl = iconSlot({ icon, size }, loading);
    return (
      <button
        {...rest}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        type={type}
        className={buttonClass({ variant, size, iconOnly }, !!iconEl, className)}
      >
        {renderContent(iconEl, iconPosition, children)}
      </button>
    );
  }
);
Button.displayName = 'Button';

export interface ButtonLinkProps extends ButtonStyleProps, React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/** 다른 사이트 주소(http·https)인지 — 같은 사이트 안 이동은 새 탭으로 열지 않는다 */
const isExternal = (href: string) => /^https?:\/\//i.test(href) && (typeof window === 'undefined' || !href.startsWith(window.location.origin));

/** 버튼 모양의 링크 — 다른 사이트 주소면 새 탭으로 열고, 같은 사이트 안 주소(#/page, /path)는 그 자리에서 연다 */
export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ variant, size, icon, iconPosition, iconOnly, className, href, target, rel, children, ...rest }, ref) => {
    const iconEl = iconSlot({ icon, size });
    const external = isExternal(href);
    return (
      <a
        {...rest}
        ref={ref}
        href={href}
        target={target ?? (external ? '_blank' : undefined)}
        rel={rel ?? (external ? 'noopener noreferrer' : undefined)}
        className={buttonClass({ variant, size, iconOnly }, !!iconEl, className)}
      >
        {renderContent(iconEl, iconPosition, children)}
      </a>
    );
  }
);
ButtonLink.displayName = 'ButtonLink';
