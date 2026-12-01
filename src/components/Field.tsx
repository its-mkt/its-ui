import React, { useId } from 'react';
import { Label } from 'radix-ui';
import { icons } from './Icon';

/** Field 가 입력칸에 붙이는 속성 */
export interface FieldControlProps {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  'aria-required'?: true;
}

export interface FieldProps {
  /** 입력칸 위 이름 */
  label: React.ReactNode;
  /** 이름 옆 "(필수)" 표시 */
  required?: boolean;
  /** 입력칸 아래 흐린 도움말 */
  hint?: React.ReactNode;
  /** 오류 문구 — 있으면 도움말 대신 빨간 글자로 보이고 입력칸에 aria-invalid 가 붙는다 */
  error?: React.ReactNode;
  className?: string;
  /**
   * 입력칸 하나 — 요소로 주면 id·aria 속성을 자동으로 덧붙인다.
   * 감싼 컴포넌트처럼 직접 붙여야 하면 함수로: {(p) => <TextInput {...p} />}
   */
  children: React.ReactElement<Record<string, unknown>> | ((p: FieldControlProps) => React.ReactNode);
}

/** 이름 + 입력칸 + 도움말/오류 한 묶음 (Radix Label) — 이름을 누르면 입력칸으로 간다 */
export const Field: React.FC<FieldProps> = ({ label, required, hint, error, className, children }) => {
  const id = useId();
  const msgId = `${id}-msg`;
  const msg = error ?? hint;
  const control: FieldControlProps = {
    id,
    'aria-describedby': msg != null ? msgId : undefined,
    'aria-invalid': error != null ? true : undefined,
    'aria-required': required ? true : undefined,
  };
  return (
    <div className={`its-field${error != null ? ' has-error' : ''}${className ? ` ${className}` : ''}`}>
      <Label.Root htmlFor={id} className="its-field-label">
        {label}
        {required && <span className="its-field-req">(필수)</span>}
      </Label.Root>
      {typeof children === 'function' ? children(control) : React.cloneElement(children, { ...control })}
      {msg != null && (
        <p id={msgId} className={error != null ? 'its-field-error' : 'its-field-hint'} role={error != null ? 'alert' : undefined}>
          {error != null && <icons.warning size="0.875rem" aria-hidden="true" />}
          <span>{msg}</span>
        </p>
      )}
    </div>
  );
};

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/** 여러 줄 입력칸 — TextInput 과 같은 모양, 세로로만 늘릴 수 있다. ref 는 textarea 요소로 간다 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, rows = 4, ...rest }, ref) => (
  <textarea {...rest} ref={ref} rows={rows} className={`its-input its-textarea${className ? ` ${className}` : ''}`} />
));
Textarea.displayName = 'Textarea';
