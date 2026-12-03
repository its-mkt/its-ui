import React, { useEffect, useState } from 'react';
import { Button, Card, LoginError, LoginForm, LoginIcon, Modal, showToast } from '../src';
import { Demo, PropsTable, Usage } from './lib';

/** 예시용 가짜 로그인. demo@my-store.kr / 1234 만 통과, offline@my-store.kr 은 네트워크 오류(예외) */
const fakeLogin = async ({ id, password }: { id: string; password: string }) => {
  await new Promise((r) => setTimeout(r, 600));
  if (id === 'offline@my-store.kr') throw new TypeError('Failed to fetch');
  if (id !== 'demo@my-store.kr' || password !== '1234') return '이메일 또는 비밀번호가 맞지 않습니다.';
  showToast('로그인했습니다.');
};

export const LoginFormDoc: React.FC = () => {
  const [open, setOpen] = useState(false);
  // 지난번 이메일을 저장소에서 늦게 불러오는 흐름 (처음 그릴 때는 빈 값)
  const [lastId, setLastId] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setLastId('demo@my-store.kr'), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <Usage
        when={['아이디(이메일)·비밀번호로 들어가는 접속 화면', '보던 화면 위에 띄우는 관리자 로그인 창 (Modal 안)']}
        not={['회원가입·인증번호처럼 단계가 있는 폼 → Field · TextInput 으로 직접 만들고 오류는 LoginError', '로그인 처리(API·세션 저장)는 넣지 않는다: onSubmit 에서 쓰는 쪽이 한다']}
      />
      <Demo
        title="창 안에 띄우기"
        code={`
<Modal open={open} onClose={close} labelledBy="login-title">
  <LoginIcon />   {/* 제목 위 동그란 자물쇠 */}
  <h2 id="login-title">관리자 로그인</h2>
  <p>관리자 계정으로 들어가면 상품·주문 정보를 고칠 수 있습니다.</p>
  <LoginForm
    onSubmit={async ({ id, password }) => {
      const res = await api.login(id, password);
      if (!res.ok) return '이메일 또는 비밀번호가 맞지 않습니다.';  // 돌려준 문구를 칸 아래에 보인다
      close();
    }}
    onForgot={() => setResetting(true)}
    submitProps={{ 'data-btn': 'login-submit' }}   {/* 클릭 기록용 속성 */}
  />
</Modal>`}
      >
        <Button variant="primary" icon="lock" onClick={() => setOpen(true)}>
          관리자 로그인 열기
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          labelledBy="doc-login-title"
        >
          <LoginIcon />
          <h2 id="doc-login-title">관리자 로그인</h2>
          <p>관리자 계정으로 들어가면 상품·주문 정보를 고칠 수 있습니다. (예시: demo@my-store.kr / 1234, 네트워크 오류는 offline@my-store.kr)</p>
          <LoginForm
            onSubmit={async (v) => {
              const err = await fakeLogin(v);
              if (err) return err;
              setOpen(false);
            }}
            onForgot={() => showToast('비밀번호 찾기 화면으로 넘어갑니다.')}
            submitProps={{ 'data-btn': 'doc-login-submit' }}
            forgotProps={{ 'data-btn': 'doc-login-forgot' }}
          />
        </Modal>
      </Demo>
      <Demo
        title="카드에 넣기 · 지난번 이메일 채우기"
        code={`
<Card name="login" title="my-store 관리자">
  <LoginForm initialId={lastEmail} onSubmit={login} />  {/* 늦게 불러와도 손대지 않은 칸이면 채우고 비밀번호 칸에 커서 */}
</Card>`}
      >
        <div style={{ maxWidth: '22rem', width: '100%' }}>
          <Card name="doc-login" title="my-store 관리자">
            <LoginForm initialId={lastId} onSubmit={fakeLogin} />
          </Card>
        </div>
      </Demo>
      <Demo
        title="사번으로 · 바깥에서 정한 오류"
        code={`
<LoginForm idType="text" idPlaceholder="사번" submitLabel="들어가기"
  error={expired && '로그인이 끝났습니다. 다시 로그인해 주세요.'} onSubmit={login} />

{/* 직접 만든 폼의 오류 한 줄 */}
<LoginError message="인증번호가 맞지 않습니다." />`}
      >
        <div style={{ maxWidth: '22rem', width: '100%', display: 'grid', gap: '1.5rem' }}>
          <LoginForm idType="text" idPlaceholder="사번" submitLabel="들어가기" error="로그인이 끝났습니다. 다시 로그인해 주세요." onSubmit={fakeLogin} />
          <LoginError message="인증번호가 맞지 않습니다." />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['onSubmit', '({ id, password }) => string | void | Promise', '로그인 버튼을 누르면 부른다. 실패 문구를 돌려주면 칸 아래에 보이고, 아무것도 돌려주지 않으면 성공. 기다리는 동안 버튼이 막힌다'],
          ['initialId', 'string', '아이디 칸에 미리 채울 값. 있으면 비밀번호 칸에 커서. 나중에 들어와도 손대지 않은 칸이면 채운다'],
          ['idType', "'text' | 'email'", '아이디 칸 종류. email 은 휴대폰에서 이메일 자판 (어느 쪽이든 브라우저 형식 검사 창은 뜨지 않는다)', "'text'"],
          ['idPlaceholder · passwordPlaceholder', 'string', '칸 안내 글자 (스크린 리더 이름도 같다)', "'이메일' · '비밀번호'"],
          ['submitLabel · submittingLabel', 'string', '버튼 글자 · 기다리는 동안 글자', "'로그인' · '확인 중...'"],
          ['failMessage', 'ReactNode', 'onSubmit 이 예외를 던졌을 때(네트워크 끊김 등) 보일 문구', "'로그인하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'"],
          ['error', 'ReactNode', '바깥에서 정한 오류 (세션 끝남 등). onSubmit 이 돌려준 오류가 먼저'],
          ['onForgot · forgotLabel', '() => void · ReactNode', '비밀번호 찾기 링크. onForgot 이 없으면 그리지 않는다', "'비밀번호를 잊으셨나요?'"],
          ['children', 'ReactNode', '로그인 버튼 아래에 더 둘 것 (다른 로그인 방법 등)'],
          ['submitProps · forgotProps', 'LoginButtonProps', '로그인 버튼 · 찾기 링크에 더 붙일 속성. 클릭 기록용 data-btn 등'],
          ['LoginIcon · icon', 'IconRef', '창 맨 위 동그란 아이콘', "'lock'"],
          ['LoginError · message', 'ReactNode', '빨간 오류 한 줄 (role="alert")'],
        ]}
      />
    </>
  );
};
