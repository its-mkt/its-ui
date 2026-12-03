import React, { useImperativeHandle, useRef, useState } from 'react';
import { icons, type IconName } from './Icon';
import { cx } from '../utils/cx';

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** 입력칸 앞 아이콘 (검색칸이면 'search') */
  icon?: IconName;
  /** 주면 값이 있을 때 오른쪽에 지우기(×) 버튼이 생긴다. 값을 비우는 것은 쓰는 쪽에서 (value 를 쓰는 입력칸용) */
  onClear?: () => void;
  /** type="password" 일 때 오른쪽에 비밀번호 보기·숨기기 버튼 */
  reveal?: boolean;
  /** icon · onClear · reveal 을 쓸 때 입력칸을 감싸는 틀의 클래스 (폭·여백은 여기에) */
  wrapClassName?: string;
}

/**
 * 대시보드 공용 입력칸 (검색·비밀번호 등). ref 는 input 요소로 간다 (오류 때 포커스 옮기기 등).
 * icon · onClear · reveal 을 쓰지 않으면 input 하나만 그린다 (예전과 같은 DOM)
 */
export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, type = 'text', icon, onClear, reveal, wrapClassName, ...rest }, ref) => {
    const inner = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inner.current as HTMLInputElement);
    const [shown, setShown] = useState(false);

    const canReveal = reveal && type === 'password';
    const input = (
      <input {...rest} ref={inner} type={canReveal && shown ? 'text' : type} className={cx('its-input', className)} />
    );
    if (!icon && !onClear && !canReveal) return input;

    const Glyph = icon ? icons[icon] : null;
    const hasValue = rest.value != null && String(rest.value) !== '';
    const showClear = onClear && hasValue && !rest.disabled && !rest.readOnly;
    return (
      <span className={cx('its-input-wrap', Glyph && 'has-icon', (onClear || canReveal) && 'has-end', wrapClassName)}>
        {Glyph && <Glyph className="its-input-icon" size="1rem" aria-hidden="true" />}
        {input}
        {showClear && (
          <button
            type="button"
            className="its-input-button"
            aria-label="입력 지우기"
            onClick={() => {
              onClear();
              // 지운 뒤 바로 다시 입력하게 포커스를 돌려준다
              inner.current?.focus();
            }}
          >
            <icons.close size="0.875rem" aria-hidden="true" />
          </button>
        )}
        {canReveal && (
          <button
            type="button"
            className="its-input-button"
            aria-label={shown ? '비밀번호 숨기기' : '비밀번호 보기'}
            aria-pressed={shown}
            disabled={rest.disabled}
            onClick={() => setShown((v) => !v)}
          >
            {shown ? <icons.hide size="1rem" aria-hidden="true" /> : <icons.show size="1rem" aria-hidden="true" />}
          </button>
        )}
      </span>
    );
  },
);
TextInput.displayName = 'TextInput';
