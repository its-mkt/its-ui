import React, { useEffect, useRef, useState } from 'react';
import { icons, resolveIcon, type IconRef } from './Icon';
import { TextInput } from './TextInput';
import { Button, type ButtonProps } from './Button';
import { cx } from '../utils/cx';

/** 입력칸 아래 빨간 오류 한 줄 (role="alert"). LoginForm 이 쓰고, 가입·비밀번호 찾기처럼 직접 만든 폼에서도 쓴다 */
export const LoginError: React.FC<{ /** 오류 문구 */ message: React.ReactNode; className?: string }> = ({ message, className }) => (
  <div className={cx('its-login-error', className)} role="alert">
    <icons.warning size="0.75rem" aria-hidden="true" />
    <span>{message}</span>
  </div>
);

/** 로그인 창 맨 위 동그란 아이콘 (기본 자물쇠). Modal 안 제목 위에 둔다 */
export const LoginIcon: React.FC<{ /** 아이콘. 세트 이름 또는 lucide 아이콘 (기본 자물쇠) */ icon?: IconRef; className?: string }> = ({ icon, className }) => {
  const Glyph = icon ? resolveIcon(icon) : icons.lock;
  return (
    <div className={cx('its-login-icon', className)} aria-hidden="true">
      <Glyph size="1.25rem" />
    </div>
  );
};

/** 버튼에 더 붙일 속성 (data-btn 같은 클릭 기록용 data-* 포함) */
export type LoginButtonProps = Omit<ButtonProps, 'type' | 'onClick' | 'children' | 'variant'> & { [key: `data-${string}`]: string | undefined };

export interface LoginFormValues {
  /** 아이디 칸 값 (앞뒤 공백을 뺀 값) */
  id: string;
  /** 비밀번호 칸 값 */
  password: string;
}

export interface LoginFormProps {
  /**
   * 로그인 버튼을 누르면 부른다. 실패하면 오류 문구를 돌려준다 (Promise 도 된다). 아무것도 돌려주지 않으면 성공.
   * 기다리는 동안 버튼은 submittingLabel 로 바뀌고 막힌다
   */
  onSubmit: (values: LoginFormValues) => string | null | undefined | void | Promise<string | null | undefined | void>;
  /** 아이디 칸에 미리 채울 값 (지난번 로그인한 이메일 등). 있으면 비밀번호 칸에 커서를 둔다. 나중에 들어와도 아직 아무것도 입력하지 않았으면 채운다 */
  initialId?: string;
  /** 아이디 칸 종류: text(기본, 광고 인사이트와 같음) · email(휴대폰에서 이메일 자판). 어느 쪽이든 브라우저 형식 검사 창은 띄우지 않는다 */
  idType?: 'email' | 'text';
  /** 아이디 칸 안내 글자 (기본 '이메일') */
  idPlaceholder?: string;
  /** 비밀번호 칸 안내 글자 (기본 '비밀번호') */
  passwordPlaceholder?: string;
  /** 로그인 버튼 글자 (기본 '로그인') */
  submitLabel?: string;
  /** 기다리는 동안 버튼 글자 (기본 '확인 중...') */
  submittingLabel?: string;
  /** onSubmit 이 예외를 던졌을 때(네트워크 끊김 등) 보일 문구 (기본 '로그인하지 못했습니다. 잠시 뒤 다시 시도해 주세요.') */
  failMessage?: React.ReactNode;
  /** 바깥에서 정한 오류 문구 (서버에서 세션이 끊겼을 때 등). onSubmit 이 돌려준 오류가 있으면 그것이 먼저 */
  error?: React.ReactNode;
  /** '비밀번호를 잊으셨나요?' 링크를 누르면 부른다. 없으면 링크를 그리지 않는다 */
  onForgot?: () => void;
  /** 비밀번호 찾기 링크 글자 (기본 '비밀번호를 잊으셨나요?') */
  forgotLabel?: React.ReactNode;
  /** 로그인 버튼 아래(찾기 링크 위)에 더 둘 것 (다른 로그인 방법 등) */
  children?: React.ReactNode;
  /** 로그인 버튼에 더 붙일 속성 (data-btn 등) */
  submitProps?: LoginButtonProps;
  /** 비밀번호 찾기 링크에 더 붙일 속성 (data-btn 등) */
  forgotProps?: LoginButtonProps;
  /** 폼(form)에 붙일 클래스 */
  className?: string;
}

/**
 * 아이디·비밀번호 로그인 폼 (광고 인사이트 접속 화면·관리자 로그인 창의 폼과 같은 모양).
 * 로그인 처리는 쓰는 쪽 onSubmit 에 맡기고, 돌려준 오류를 칸 아래에 보인다. 브라우저 비밀번호 자동 채우기가 되도록
 * name·autoComplete 를 username / current-password 로 둔다. 창 틀·제목은 Modal 이나 Card 로 감싼다
 */
export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  initialId = '',
  idType = 'text',
  idPlaceholder = '이메일',
  passwordPlaceholder = '비밀번호',
  submitLabel = '로그인',
  submittingLabel = '확인 중...',
  failMessage = '로그인하지 못했습니다. 잠시 뒤 다시 시도해 주세요.',
  error: outerError,
  onForgot,
  forgotLabel = '비밀번호를 잊으셨나요?',
  children,
  submitProps,
  forgotProps,
  className,
}) => {
  const [id, setId] = useState(initialId);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<React.ReactNode>(null);
  const [submitting, setSubmitting] = useState(false);
  const idRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  /** 아이디 칸을 사용자가 직접 고쳤는지. 고쳤으면 나중에 들어온 initialId 로 덮지 않는다 */
  const touched = useRef(false);

  // 지난번 이메일을 나중에(저장소·서버에서) 불러온 경우: 손대지 않은 칸만 채우고, 아이디 칸에 있던 커서를 비밀번호로 옮긴다
  useEffect(() => {
    if (!initialId || touched.current) return;
    setId(initialId);
    if (document.activeElement === idRef.current) passwordRef.current?.focus();
  }, [initialId]);
  const shown = error || outerError;
  const inputClass = cx('its-login-input', !!shown && 'err');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await onSubmit({ id: id.trim(), password });
      if (res) setError(res);
    } catch {
      // 처리하지 못한 예외도 칸 아래에 알린다 (그냥 두면 아무 표시 없이 버튼만 돌아온다)
      setError(failMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form className={cx('its-login-form', className)} onSubmit={submit} noValidate>
        <TextInput
          ref={idRef}
          className={inputClass}
          type={idType}
          name="username"
          autoComplete="username"
          placeholder={idPlaceholder}
          aria-label={idPlaceholder}
          aria-invalid={shown ? true : undefined}
          value={id}
          onChange={(e) => {
            touched.current = true;
            setId(e.target.value);
          }}
          autoFocus={!initialId}
        />
        <TextInput
          ref={passwordRef}
          className={inputClass}
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder={passwordPlaceholder}
          aria-label={passwordPlaceholder}
          aria-invalid={shown ? true : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus={!!initialId}
        />
        {shown && <LoginError message={shown} />}
        <Button {...submitProps} variant="primary" type="submit" className={cx('its-login-submit', submitProps?.className)} disabled={submitting || submitProps?.disabled}>
          {submitting ? submittingLabel : submitLabel}
        </Button>
        {children}
      </form>
      {onForgot && (
        <p className="its-login-method">
          <Button {...forgotProps} variant="link" onClick={onForgot}>
            {forgotLabel}
          </Button>
        </p>
      )}
    </>
  );
};
