import React from 'react';

export type TextInputProps = React.InputHTMLAttributes<HTMLInputElement>;

/** 대시보드 공용 입력칸 (검색·비밀번호 등). ref 는 input 요소로 간다 (오류 때 포커스 옮기기 등) */
export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(({ className, type = 'text', ...rest }, ref) => (
  <input {...rest} ref={ref} type={type} className={`its-input${className ? ` ${className}` : ''}`} />
));
TextInput.displayName = 'TextInput';
