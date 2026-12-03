import React, { useEffect, useRef, useState } from 'react';
import { icons } from './Icon';
import { Button, type ButtonProps } from './Button';
import { showToast } from './Toast';

import { cx } from '../utils/cx';

/* ───────── Text ───────── */

export type TextSize = 'xs' | 'sm' | 'md' | 'lg';
export type TextTone = 'default' | 'sub' | 'acc' | 'ok' | 'warn' | 'err';

export interface TextProps extends Omit<React.HTMLAttributes<HTMLElement>, 'color'> {
  /** 그릴 태그 — 문단이면 'p', 덩어리면 'div' (기본 'span') */
  as?: 'span' | 'p' | 'div' | 'label' | 'strong' | 'em' | 'small';
  /** 글자 크기 — xs 0.75rem · sm 0.875rem(본문) · md 1rem · lg 1.125rem. 정하지 않으면 부모를 따른다 */
  size?: TextSize;
  /** 글자 색 — sub 흐림 · acc 강조 · ok 성공 · warn 주의 · err 오류 (기본은 부모 색) */
  tone?: TextTone;
  /** 굵기 — regular 400 · medium 500 · bold 600 */
  weight?: 'regular' | 'medium' | 'bold';
  /** 가로 정렬 */
  align?: 'left' | 'center' | 'right';
  /** true: 한 줄 넘치면 … 로 자른다 · 숫자: 그 줄 수까지만 보이고 자른다. 글자만 넘기면 잘린 전체 글자를 title 로 보여 준다 */
  truncate?: boolean | number;
  /** 숫자 자릿수 너비를 맞춘다 (표·금액처럼 위아래로 숫자를 비교할 때) */
  numeric?: boolean;
}

/** 글자 한 덩어리 — 크기·색·굵기·말줄임을 토큰으로 맞춘다 */
export const Text: React.FC<TextProps> = ({
  as: Tag = 'span',
  size,
  tone,
  weight,
  align,
  truncate,
  numeric,
  className,
  style,
  title,
  children,
  ...rest
}) => {
  const lines = typeof truncate === 'number' && truncate > 1 ? truncate : truncate ? 1 : 0;
  return (
    <Tag
      {...rest}
      className={cx(
        'its-text',
        size && `fs-${size}`,
        tone && tone !== 'default' && `tone-${tone}`,
        weight && `fw-${weight}`,
        align && `ta-${align}`,
        lines === 1 && 'trunc',
        lines > 1 && 'clamp',
        numeric && 'num',
        className
      )}
      style={lines > 1 ? ({ ...style, '--its-clamp': lines } as React.CSSProperties) : style}
      title={title ?? (lines > 0 && typeof children === 'string' ? children : undefined)}
    >
      {children}
    </Tag>
  );
};

/* ───────── Heading ───────── */

export interface HeadingProps extends Omit<React.HTMLAttributes<HTMLHeadingElement>, 'title'> {
  /** 제목 단계 (h1~h4, 기본 2). 문서 구조대로 고르고, 크기만 바꾸려면 size 를 쓴다 */
  level?: 1 | 2 | 3 | 4;
  /** 보이는 크기만 바꾼다 — 정하지 않으면 단계별 기본 크기 */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** 제목 아래 흐린 설명 한 줄 */
  description?: React.ReactNode;
  /** 제목 줄 오른쪽 도구 (버튼·드롭다운 등) */
  actions?: React.ReactNode;
  /** 화면 머리말 모양: 왼쪽 강조 막대 · 설명 한 단계 크게 · 아래 여백 1.5rem (광고 인사이트 화면 머리) */
  accent?: boolean;
}

/** 화면·구역 제목 — 설명과 오른쪽 도구를 같은 줄 규칙으로 놓는다 */
export const Heading: React.FC<HeadingProps> = ({ level = 2, size, description, actions, accent, className, children, ...rest }) => {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';
  const heading = (
    <Tag {...rest} className={cx('its-heading', `lv-${level}`, size && `fs-${size}`, !description && !actions && !accent && className)}>
      {children}
    </Tag>
  );
  if (!description && !actions && !accent) return heading;
  return (
    <div className={cx('its-heading-row', accent && 'accent', className)}>
      <div className="its-heading-text">
        {heading}
        {description && <p className="its-heading-desc">{description}</p>}
      </div>
      {actions && <div className="its-heading-actions">{actions}</div>}
    </div>
  );
};

/* ───────── Code ───────── */

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

/** 글 사이의 짧은 코드·값 (파일 이름, 변수, 주소 일부) — 여러 줄 코드는 pre 로 따로 둔다 */
export const Code: React.FC<CodeProps> = ({ className, children, ...rest }) => (
  <code {...rest} className={cx('its-code', className)}>
    {children}
  </code>
);

/* ───────── Kbd ───────── */

export interface KbdProps {
  /** 키 하나 — keys 를 주면 무시한다 */
  children?: React.ReactNode;
  /** 함께 누르는 키 목록 — ['Ctrl', 'K'] 는 Ctrl + K 로 보인다 */
  keys?: React.ReactNode[];
  className?: string;
}

/** 키보드 키 안내 (Ctrl + K, Esc) */
export const Kbd: React.FC<KbdProps> = ({ children, keys, className }) => {
  if (!keys) return <kbd className={cx('its-kbd', className)}>{children}</kbd>;
  return (
    <span className={cx('its-kbd-group', className)}>
      {keys.map((k, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span aria-hidden="true">+</span>}
          <kbd className="its-kbd">{k}</kbd>
        </React.Fragment>
      ))}
    </span>
  );
};

/* ───────── CopyButton ───────── */

/** 클립보드에 글자를 넣는다 — 보안 연결(https·localhost)이 아니면 예전 방식으로 한 번 더 시도한다 */
const writeClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
};

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick' | 'icon' | 'value'> {
  /** 복사할 글자 */
  value: string;
  /** 복사한 뒤 토스트 문구 — false 면 토스트 없이 아이콘만 체크로 바뀐다 */
  toast?: React.ReactNode | false;
  /** 복사한 뒤 호출 (성공 여부) */
  onCopied?: (ok: boolean) => void;
}

/** 복사 버튼 — 누르면 value 를 복사하고 잠깐 체크 표시 + 토스트. 글자 없이 쓰면 아이콘 버튼(aria-label 기본 "복사") */
export const CopyButton: React.FC<CopyButtonProps> = ({
  value,
  toast = '복사했습니다.',
  onCopied,
  children,
  size = 'xs',
  'aria-label': ariaLabel,
  ...rest
}) => {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    const ok = await writeClipboard(value);
    if (ok) {
      setDone(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(false), 1500);
      if (toast !== false) showToast(toast);
    } else {
      showToast('복사하지 못했습니다. 직접 선택해 복사해 주세요.', 'warn');
    }
    onCopied?.(ok);
  };

  const iconOnly = children == null;
  return (
    <Button
      {...rest}
      size={size}
      icon={done ? icons.check : icons.copy}
      iconOnly={iconOnly}
      aria-label={ariaLabel ?? (iconOnly ? '복사' : undefined)}
      onClick={copy}
    >
      {children}
    </Button>
  );
};
