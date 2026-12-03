import React, { useMemo, useState } from 'react';
import {
  Accordion,
  ActionMenu,
  Avatar,
  Button,
  ButtonLink,
  Icon,
  Card,
  Checkbox,
  Chip,
  Collapsible,
  Code,
  CompareLegend,
  ConfirmDialog,
  CopyButton,
  DatePicker,
  Delta,
  Dropdown,
  EmptyRow,
  EmptyState,
  ExtLink,
  Field,
  FileDrop,
  LiveStatus,
  SaveBar,
  NumberInput,
  Heading,
  Kbd,
  Legend,
  LegendItem,
  Modal,
  MonthPicker,
  MoreButton,
  Muted,
  Notice,
  NumTd,
  Pagination,
  PendingTag,
  Popover,
  Progress,
  RadioGroup,
  rangeDays,
  rangeLabel,
  SegmentedControl,
  Separator,
  ShowMoreButton,
  Slider,
  showToast,
  SkelBar,
  SkelList,
  SkelRows,
  SkelTable,
  SortableTh,
  Spinner,
  StatusBadge,
  Switch,
  TabBar,
  TabButton,
  Tabs,
  Text,
  TextInput,
  Textarea,
  Th,
  Tip,
  Toggle,
  Tooltip,
  TotalRow,
  TableFootnote,
  GroupAccordionRow,
  GroupChildRow,
  useSort,
  type DayRange,
} from '../src';
import { Demo, PropsTable, Usage, type DocEntry } from './lib';
import { AppHeaderDoc, AppShellDoc, AppSidebarDoc } from './appShellDoc';
import { AnchorNavDoc } from './anchorNavDoc';
import { IconDoc } from './iconDoc';
import { SearchDialogDoc } from './searchDoc';
import { KpiCardDoc, MultiChartDoc, RowBarsChartDoc } from './chartDoc';
import { BarSeriesChartDoc } from './barSeriesDoc';
import { LoginFormDoc } from './loginFormDoc';
import { RankBarsDoc } from './rankBarsDoc';

/* ───────── 버튼 ───────── */
const ButtonDoc: React.FC = () => (
  <>
    <Usage
      when={['저장·다시 받기·내보내기 같은 동작을 실행할 때', '강조 버튼(primary)은 한 영역에 하나만 둡니다']}
      not={['표 줄마다 동작이 여럿 → ActionMenu']}
    />
    <Demo
      title="종류"
      code={`
<Button variant="primary">저장</Button>
<Button>취소</Button>
<Button variant="link">자세히 보기</Button>
<Button disabled>처리 중</Button>`}
    >
      <Button variant="primary">저장</Button>
      <Button>취소</Button>
      <Button variant="link">자세히 보기</Button>
      <Button disabled>처리 중</Button>
    </Demo>
    <Demo
      title="아이콘 · 크기"
      code={`
<Button icon="download">내보내기</Button>
<Button icon="external" iconPosition="end">열기</Button>
<Button icon="refresh" iconOnly aria-label="새로 고침" />
<Button size="sm" icon="add">추가</Button>
<Button size="xs">작게</Button>
<Button icon="refresh" className="is-spinning">받는 중</Button>`}
    >
      <Button icon="download">내보내기</Button>
      <Button icon="external" iconPosition="end">
        열기
      </Button>
      <Button icon="refresh" iconOnly aria-label="새로 고침" />
      <Button size="sm" icon="add">
        추가
      </Button>
      <Button size="xs">작게</Button>
      <Button icon="refresh" className="is-spinning">
        받는 중
      </Button>
    </Demo>
    <Demo
      title="링크 · 외부 링크"
      code={`
<ButtonLink href="https://its.itket.com" icon="external" iconPosition="end">사이트 열기</ButtonLink>
<ExtLink href="https://www.radix-ui.com">Radix UI</ExtLink>  {/* 새 탭 + rel 자동 */}`}
    >
      <ButtonLink href="https://its.itket.com" icon="external" iconPosition="end">
        사이트 열기
      </ButtonLink>
      <ExtLink href="https://www.radix-ui.com">Radix UI</ExtLink>
    </Demo>
    <PropsTable
      rows={[
        ['variant', "'default' | 'primary' | 'danger' | 'link'", '기본 · 강조(파란 바탕) · 되돌릴 수 없는 실행(빨간 바탕) · 밑줄 글자', "'default'"],
        ['size', "'md' | 'sm' | 'xs'", '높이 32px · 32px(작은 글자 아이콘) · 28px', "'md'"],
        ['ButtonLink target', 'string', '다른 사이트 주소(http·https)면 새 탭, 같은 사이트 안 주소는 그 자리에서 연다', '주소에 따라'],
        ['ref', 'Ref', 'button(ButtonLink 는 a) 요소로 간다'],
        ['icon', 'IconName | LucideIcon', '함께 표시할 아이콘. 세트 이름("add") 또는 lucide 아이콘'],
        ['iconPosition', "'start' | 'end'", 'end 는 "열기 ↗" 처럼 글자 뒤', "'start'"],
        ['iconOnly', 'boolean', '아이콘만. aria-label 필수'],
        ['…', 'button 속성', 'onClick · disabled · type 등 그대로 (type 기본 button)'],
      ]}
    />
  </>
);

/* ───────── 카드 ───────── */
const CardDoc: React.FC = () => (
  <>
    <Usage when={['제목과 내용을 한 박스로 묶을 때', '넓은 표는 tableWrap 으로 가로 스크롤합니다']} />
    <Demo title="제목·설명·도구"
      plain
      code={`
<Card
  name="sales"
  title="판매 현황"
  subtitle="(11월 기준)"
  tools={<SegmentedControl size="sm" options={…} value={v} onChange={setV} />}
>
  <p>카드 내용</p>
</Card>`}
    >
      <CardSample />
    </Demo>
    <PropsTable
      rows={[
        ['name', 'string', 'its-card-{name} 클래스와 data-card 값 (화면별 덧입히기·테스트용, 없어도 된다)'],
        ['title', 'ReactNode', '카드 제목 (h3)'],
        ['subtitle', 'ReactNode', '제목 옆 흐린 보조 글자. 괄호까지 넣어 준다'],
        ['tools', 'ReactNode', '제목 줄 오른쪽 끝 도구 (구간 선택 등)'],
        ['tableWrap', 'boolean', '넓은 표를 가로 스크롤로 감싼다'],
        ['as', "'div' | 'section' | 'article'", '감싸는 태그. 제목 있는 구역은 section, 혼자 읽히는 글은 article', "'div'"],
        ['ref · …div 속성', 'Ref<HTMLElement> · HTMLAttributes', 'ref 를 바깥 요소로 넘기고 id·aria-*·tabIndex 등 나머지 속성을 그대로 붙인다'],
      ]}
    />
  </>
);
const CardSample: React.FC = () => {
  const [v, setV] = useState<'m' | 'y'>('m');
  return (
    <Card
      name="sales"
      title="판매 현황"
      subtitle="(11월 기준)"
      tools={
        <SegmentedControl
          size="sm"
          options={[
            { value: 'm', label: '월' },
            { value: 'y', label: '연' },
          ]}
          value={v}
          onChange={setV}
        />
      }
    >
      <p style={{ margin: 0 }}>{v === 'm' ? '이번 달 판매 1,240건' : '올해 판매 14,302건'}</p>
    </Card>
  );
};

/* ───────── 창 ───────── */
const ModalDoc: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [lg, setLg] = useState(false);
  const [full, setFull] = useState(false);
  const [ch, setCh] = useState('g');
  return (
    <>
      <Usage
        when={['로그인·계정 설정처럼 창 안에서 입력받을 때', '바탕·닫기 버튼·Esc 로 닫히고, 열려 있는 동안 Tab 포커스가 창 안에만 머물며 닫으면 연 버튼으로 돌아갑니다 (Radix Dialog)']}
        not={['실행 전에 한 번 더 묻기 → ConfirmDialog']}
      />
      <Demo title="버튼으로 여는 창"
        code={`
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>창 열기</Button>
<Modal open={open} onClose={() => setOpen(false)} title="비밀번호 변경">
  <p>새 비밀번호를 입력해 주세요.</p>
  <TextInput type="password" placeholder="새 비밀번호" />
</Modal>`}
      >
        <Button onClick={() => setOpen(true)}>창 열기</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="비밀번호 변경">
          <p>새 비밀번호를 입력해 주세요.</p>
          <TextInput type="password" placeholder="새 비밀번호" style={{ width: '100%' }} />
          <div style={{ marginTop: '1rem' }}>
            <Button variant="primary" onClick={() => setOpen(false)}>
              변경
            </Button>
          </div>
        </Modal>
      </Demo>
      <Demo title="넓은 창 (설명·드롭다운, Esc 는 목록만 닫음)"
        code={`
<Modal
  open={open}
  onClose={() => setOpen(false)}
  size="lg"
  title="작업 정보 편집"
  description="담당자와 판매처를 바꿉니다. 결과에는 영향이 없습니다."
>
  <Dropdown aria-label="판매처" value={ch} onChange={setCh} options={…} />
</Modal>`}
      >
        <Button onClick={() => setLg(true)}>넓은 창 열기</Button>
        <Modal open={lg} onClose={() => setLg(false)} size="lg" title="작업 정보 편집" description="담당자와 판매처를 바꿉니다. 결과에는 영향이 없습니다.">
          <Dropdown
            aria-label="판매처"
            value={ch}
            onChange={setCh}
            options={[
              { group: '고도몰', options: [{ value: 'a', label: '아이티켓' }, { value: 'b', label: '온코어' }] },
              { group: '오픈마켓', options: [{ value: 'g', label: '스마트스토어' }, { value: 'c', label: '쿠팡' }] },
            ]}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1.25rem' }}>
            <Button onClick={() => setLg(false)}>취소</Button>
            <Button variant="primary" onClick={() => setLg(false)}>
              저장
            </Button>
          </div>
        </Modal>
      </Demo>
      <Demo title="화면을 거의 다 덮는 창"
        code={`
<Modal open={open} onClose={() => setOpen(false)} size="full" title="에디터 미리보기">
  <iframe … />
</Modal>`}
      >
        <Button onClick={() => setFull(true)}>꽉 찬 창 열기</Button>
        <Modal open={full} onClose={() => setFull(false)} size="full" title="에디터 미리보기">
          <p>미리보기·편집기처럼 넓은 화면이 필요한 내용을 넣습니다. 사방 여백은 1.25rem(휴대폰 0.5rem)입니다.</p>
        </Modal>
      </Demo>
      <PropsTable
        rows={[
          ['open', 'boolean', '열려 있는지. false 면 그리지 않는다'],
          ['onClose', '() => void', '바탕·닫기 버튼·Esc 로 닫을 때'],
          ['title', 'ReactNode', '창 제목. 맨 위 h2 로 그리고 창 이름으로 잇는다'],
          ['labelledBy', 'string', '제목을 직접 그릴 때 그 요소의 id (title 을 주면 필요 없다)'],
          ['description', 'ReactNode', '제목 아래 흐린 설명. 창 설명(aria-describedby)으로 잇는다'],
          ['size', "'md' | 'lg' | 'full'", 'md 26rem 가운데 정렬 · lg 34rem 왼쪽 정렬 · full 화면 가장자리 1.25rem 만 남기고 덮음', "'md'"],
          ['dismissible', 'boolean', 'false 면 닫기 버튼·Esc·바탕 클릭으로 닫지 않는다', 'true'],
          ['className · backdropClassName', 'string', '카드·바탕에 덧붙일 클래스'],
        ]}
      />
    </>
  );
};

const ConfirmDoc: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [asyncOpen, setAsyncOpen] = useState(false);
  return (
    <>
      <Usage
        when={['삭제처럼 되돌리기 어려운 일을 실행하기 전에', '바탕을 눌러도 닫히지 않아 취소·실행 중 하나를 골라야 합니다']}
        not={['표 줄 안의 가벼운 확인 → ActionMenu 의 confirmLabel (두 번 눌러 실행)']}
      />
      <Demo title="되돌릴 수 없는 작업 확인"
        code={`
<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  danger
  title="회원을 삭제할까요?"
  description="삭제하면 되돌릴 수 없습니다. 접속 기록은 남습니다."
  confirmLabel="삭제"
  onConfirm={() => showToast('삭제했습니다.')}
/>`}
      >
        <Button icon="delete" onClick={() => setOpen(true)}>
          회원 삭제
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          danger
          title="회원을 삭제할까요?"
          description="삭제하면 되돌릴 수 없습니다. 접속 기록은 남습니다."
          confirmLabel="삭제"
          onConfirm={() => showToast('삭제했습니다.')}
        />
      </Demo>
      <Demo
        title="서버 응답을 기다렸다 닫기"
        code={`
<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  title="보고서를 보낼까요?"
  confirmLabel="보내기"
  onConfirm={async () => {
    await sendReport();          // 끝날 때까지 버튼에 돌아가는 고리, 취소·Esc 잠김
    showToast('보냈습니다.');
  }}                              // 실패해 throw 하면 창은 열려 있다
/>`}
      >
        <Button onClick={() => setAsyncOpen(true)}>보고서 보내기</Button>
        <ConfirmDialog
          open={asyncOpen}
          onOpenChange={setAsyncOpen}
          title="보고서를 보낼까요?"
          description="받는 사람 3명에게 메일로 보냅니다."
          confirmLabel="보내기"
          onConfirm={async () => {
            await new Promise((r) => setTimeout(r, 1500));
            showToast('보냈습니다.');
          }}
        />
      </Demo>
      <PropsTable
        rows={[
          ['open · onOpenChange', 'boolean · (open) => void', '열림 상태'],
          ['title', 'ReactNode', '할 일을 묻는 제목'],
          ['description', 'ReactNode', '결과 설명. 되돌릴 수 있는지'],
          ['confirmLabel', 'string', '실행 버튼. 동사로', "'확인'"],
          ['cancelLabel', 'string', '취소 버튼', "'취소'"],
          ['danger', 'boolean', '빨간 실행 버튼 + 경고 아이콘'],
          ['onConfirm', '() => void | Promise', '실행 버튼을 눌렀을 때. Promise 를 돌려주면 끝날 때까지 버튼에 돌아가는 고리를 보이고 기다렸다 닫는다 (실패하면 열어 둔다)'],
        ]}
      />
    </>
  );
};

const PopoverDoc: React.FC = () => {
  const [only, setOnly] = useState(false);
  return (
    <>
      <Usage
        when={['필터·간단한 설정을 화면을 떠나지 않고 고를 때']}
        not={['할 일 목록만 → ActionMenu', '값 하나 고르기 → Dropdown', '설명만 → Tooltip']}
      />
      <Demo title="필터 패널"
        code={`
<Popover trigger={<Button icon="filter">필터</Button>} title="표시 조건" showClose>
  <Checkbox label="신규 회원만" checked={only} onCheckedChange={(v) => setOnly(v === true)} />
</Popover>`}
      >
        <Popover trigger={<Button icon="filter">필터</Button>} title="표시 조건" showClose>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <Checkbox label="신규 회원만" checked={only} onCheckedChange={(v) => setOnly(v === true)} />
            <Checkbox label="휴대폰만" />
          </div>
        </Popover>
      </Demo>
      <PropsTable
        rows={[
          ['trigger', 'ReactElement', '누르면 여닫는 버튼 하나'],
          ['title', 'ReactNode', '패널 제목'],
          ['side · align', "'bottom' … · 'start' …", '펼치는 쪽·맞출 끝 (자리가 없으면 자동으로 반대쪽)', "'bottom' · 'start'"],
          ['showClose', 'boolean', '오른쪽 위 닫기 버튼'],
          ['open · onOpenChange', 'boolean · (open) => void', '열림 상태를 밖에서 다룰 때'],
        ]}
      />
    </>
  );
};

const AccordionDoc: React.FC = () => (
  <>
    <Usage when={['자주 묻는 질문처럼 긴 내용을 접어 둘 때']} not={['표 안의 펼침 줄 → 2단계에서 추가 예정']} />
    <Demo title="하나씩 펼치기"
      code={`
<Accordion
  defaultValue="a"
  items={[
    { value: 'a', title: '데이터는 언제 갱신되나요?', meta: '수집', content: '매일 오전 6시에 전날 데이터를 받습니다.' },
    { value: 'b', title: '권한은 누가 바꾸나요?', content: '소유자와 관리자만 바꿀 수 있습니다.' },
  ]}
/>
{/* 여러 개 동시에: type="multiple" */}`}
    >
      <div style={{ width: '100%' }}>
        <Accordion
          defaultValue="a"
          items={[
            { value: 'a', title: '데이터는 언제 갱신되나요?', meta: '수집', content: '매일 오전 6시에 전날 데이터를 받습니다.' },
            { value: 'b', title: '권한은 누가 바꾸나요?', content: '소유자와 관리자만 바꿀 수 있습니다.' },
            { value: 'c', title: '준비 중인 항목', content: '–', disabled: true },
          ]}
        />
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['items', 'AccordionItem[]', '{ value, title, meta?, content, disabled? }'],
        ['type', "'single' | 'multiple'", '하나만 / 여러 개 동시에 펼침', "'single'"],
        ['defaultValue · value · onValueChange', 'string | string[]', '펼친 항목'],
      ]}
    />
  </>
);

const SeparatorDoc: React.FC = () => (
  <>
    <Demo title="가로·세로 구분선"
      code={`
<Separator />                         {/* 가로 */}
<Button>복사</Button><Separator orientation="vertical" /><Button>삭제</Button>`}
    >
      <div style={{ width: '100%' }}>
        <Muted>위 묶음</Muted>
        <Separator />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Button size="xs">복사</Button>
          <Separator orientation="vertical" />
          <Button size="xs">삭제</Button>
        </div>
      </div>
    </Demo>
  </>
);

/* ───────── 알림 ───────── */
/** 제목 줄 · 실행 버튼 · 닫기 예시 (닫으면 다시 보기 버튼) */
const NoticeExtrasDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <Demo
      title="제목 줄 · 실행 버튼 · 닫기"
      plain
      code={`
<Notice
  tone="warn"
  title="결제 서비스 연결이 끊겼습니다"
  action={<Button size="sm" onClick={relogin}>다시 로그인</Button>}
>
  11월 28일부터 주문 데이터가 들어오지 않습니다. 다시 로그인하면 빠진 날짜를 채웁니다.
</Notice>

const [open, setOpen] = useState(true);
{open && (
  <Notice tone="info" role="note" onDismiss={() => setOpen(false)}>
    새 화면이 생겼습니다. 왼쪽 메뉴의 상품 분석에서 볼 수 있습니다.
  </Notice>
)}`}
    >
      <div style={{ width: '100%' }}>
        <Notice
          tone="warn"
          title="결제 서비스 연결이 끊겼습니다"
          action={
            <Button size="sm" onClick={() => showToast('다시 로그인했습니다.')}>
              다시 로그인
            </Button>
          }
        >
          11월 28일부터 주문 데이터가 들어오지 않습니다. 다시 로그인하면 빠진 날짜를 채웁니다.
        </Notice>
        {open ? (
          <Notice tone="info" role="note" onDismiss={() => setOpen(false)}>
            새 화면이 생겼습니다. 왼쪽 메뉴의 상품 분석에서 볼 수 있습니다.
          </Notice>
        ) : (
          <Button size="sm" style={{ marginTop: '1rem' }} onClick={() => setOpen(true)}>
            안내 다시 보기
          </Button>
        )}
      </div>
    </Demo>
  );
};

const NoticeDoc: React.FC = () => (
  <>
    <Usage
      when={['결과·경고를 화면 안에 계속 보여 줄 때', '설명이 길면 title 로 요점을 먼저, 바로 이어 할 일이 있으면 action', '읽고 나면 필요 없는 안내는 onDismiss 로 닫게']}
      not={['잠깐 알리고 사라질 결과 → Toast']}
    />
    <Demo title="상태별 안내 (성공·주의·오류)"
      plain
      code={`
<Notice tone="ok">연결했습니다. 내일부터 데이터가 쌓입니다.</Notice>
<Notice tone="warn">결제 서비스 연결이 끊겼습니다. 다시 로그인해 주세요.</Notice>
<Notice tone="error">저장하지 못했습니다. 잠시 뒤 다시 시도해 주세요.</Notice>
<Notice tone="info" role="note">매일 오전 6시에 전날 데이터를 받습니다.</Notice>`}
    >
      <div style={{ width: '100%' }}>
        <Notice tone="ok">연결했습니다. 내일부터 데이터가 쌓입니다.</Notice>
        <Notice tone="warn">결제 서비스 연결이 끊겼습니다. 다시 로그인해 주세요.</Notice>
        <Notice tone="error">저장하지 못했습니다. 잠시 뒤 다시 시도해 주세요.</Notice>
        <Notice tone="info" role="note">
          매일 오전 6시에 전날 데이터를 받습니다.
        </Notice>
      </div>
    </Demo>
    <NoticeExtrasDemo />
    <PropsTable
      rows={[
        ['tone', "'ok' | 'warn' | 'error' | 'info'", '성공(초록) · 주의(주황) · 실패(빨강) · 알림(강조색)'],
        ['role', "'alert' | 'status' | 'note' | 'none'", '스크린 리더 역할. 처음부터 있는 안내는 note·none 으로 소리 내 읽지 않게', 'ok·info → status, warn·error → alert'],
        ['title', 'ReactNode', '굵은 제목 줄. 주면 본문은 보통 굵기로 아래 줄'],
        ['action', 'ReactNode', '오른쪽 실행 버튼 자리 (휴대폰 폭에서는 아래 줄)'],
        ['onDismiss · dismissLabel', '() => void · string', '닫기(×) 버튼. 숨기는 것은 쓰는 쪽 상태로', "dismissLabel '안내 닫기'"],
      ]}
    />
  </>
);

const ToastDoc: React.FC = () => (
  <>
    <Usage
      when={['저장·승인 결과를 바로 알릴 때 (어느 함수에서나 부를 수 있음)', '성공은 3초 뒤 닫히고, 주의·실패는 직접 닫을 때까지 남습니다. 마우스를 올리거나 포커스가 들어오면 닫히는 시간이 멈춥니다', '결과에 바로 이어 할 일이 있을 때 실행 버튼(되돌리기 · 다시 시도)']}
      not={['계속 보여야 하는 경고 → Notice']}
    />
    <Demo title="상태별 알림"
      code={`
// 앱에 한 번: <ToastHost />
showToast('저장했습니다.');
showToast('일부 항목은 저장하지 못했습니다.', 'warn');
showToast('저장하지 못했습니다. 다시 시도해 주세요.', 'error');
showToast('내보내기를 시작했습니다.', 'ok', { duration: 6000 }); // 떠 있는 시간 직접 정하기`}
    >
      <Button icon="check" onClick={() => showToast('저장했습니다.')}>
        성공
      </Button>
      <Button onClick={() => showToast('일부 항목은 저장하지 못했습니다.', 'warn')}>주의</Button>
      <Button icon="blocked" onClick={() => showToast('저장하지 못했습니다. 다시 시도해 주세요.', 'error')}>
        실패
      </Button>
    </Demo>
    <Demo title="실행 버튼 (되돌리기 · 다시 시도)"
      code={`
showToast('상품 3개를 삭제했습니다.', 'ok', {
  action: { label: '되돌리기', onClick: () => restore(ids) }, // 누르면 실행하고 닫힌다
}); // 실행 버튼이 있으면 6초 동안 떠 있다

showToast('저장하지 못했습니다.', 'error', {
  action: { label: '다시 시도', onClick: save },
});`}
    >
      <Button
        onClick={() =>
          showToast('상품 3개를 삭제했습니다.', 'ok', {
            action: { label: '되돌리기', onClick: () => showToast('삭제를 되돌렸습니다.') },
          })
        }
      >
        삭제 후 되돌리기
      </Button>
      <Button
        onClick={() =>
          showToast('저장하지 못했습니다.', 'error', {
            action: { label: '다시 시도', onClick: () => showToast('저장했습니다.') },
          })
        }
      >
        실패 후 다시 시도
      </Button>
    </Demo>
    <Muted as="p">
      자리(.its-toast-host)는 헤더 높이 변수 <code>--its-th</code>(기본 4rem) 바로 아래에 뜹니다. 헤더 높이가 다르면 쓰는 쪽에서 <code>--its-th</code> 를
      바꿉니다.
    </Muted>
    <PropsTable
      rows={[
        ['showToast(message, tone?, options?)', '→ id', '알림을 띄우고 id 를 돌려준다 (dismissToast(id) 로 닫기)'],
        ['tone', "'ok' | 'warn' | 'error'", '성공 · 주의 · 실패', "'ok'"],
        ['options.duration', 'number (ms)', '떠 있는 시간. 0 이면 직접 닫을 때까지. 마우스를 올리거나 포커스가 들어오면 멈춘다', 'ok 3000(실행 버튼 있으면 6000) · 나머지 0'],
        ['options.action', '{ label, onClick }', '실행 버튼. 누르면 onClick 을 부르고 토스트를 닫는다'],
      ]}
    />
  </>
);

const TooltipDoc: React.FC = () => (
  <>
    <Usage
      when={[
        'Tooltip: 말줄임(…)으로 잘린 글자를 다 보여 줄 때 (마우스·키보드 포커스)',
        'Tip: 아이콘 버튼·뱃지 설명처럼 위치(side)를 정해 띄울 때. Radix Tooltip 이라 화면 가장자리를 피하고 aria-describedby 로 잇는다',
        'TipHost: 표 머리글 설명·차트 값을 커서 옆에 보여 줄 때 (data-tip="제목|값")',
      ]}
    />
    <Demo
      title="버튼·뱃지 설명 (Tip)"
      code={`
<Tip content="다시 받기. 오늘 데이터를 새로 가져옵니다">
  <Button iconOnly icon="refresh" aria-label="다시 받기" />
</Tip>
<Tip content="이미지 서버 업로드 대기" side="bottom" delay={0}>
  <StatusBadge level="neutral" tabIndex={0}>대기</StatusBadge>
</Tip>`}
    >
      <Tip content="다시 받기. 오늘 데이터를 새로 가져옵니다">
        <Button iconOnly icon="refresh" aria-label="다시 받기" />
      </Tip>
      <Tip content="이미지 서버 업로드 대기" side="bottom" delay={0}>
        <StatusBadge level="neutral" tabIndex={0}>
          대기
        </StatusBadge>
      </Tip>
    </Demo>
    <Demo
      title="잘린 글자 전체 보기"
      code={`
<Tooltip content={longName}>
  <span className="ellipsis">{longName}</span>
</Tooltip>`}
    >
      <Tooltip content="아주 긴 상품 이름. 2026 겨울 시즌 경량 구스다운 롱패딩 (블랙, 남녀공용)">
        <span style={{ display: 'block', maxWidth: '12rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          아주 긴 상품 이름. 2026 겨울 시즌 경량 구스다운 롱패딩 (블랙, 남녀공용)
        </span>
      </Tooltip>
    </Demo>
    <Demo
      title="커서 옆 값 툴팁"
      code={`
// 앱에 한 번: <TipHost />
<span data-tip="매출|1,240,000원">막대에 마우스</span>
<Th tip="구매 전환율|주문 ÷ 방문 × 100">전환율</Th>`}
    >
      <span data-tip="매출|1,240,000원" style={{ padding: '0.5rem 1rem', background: 'var(--its-accbg)', color: 'var(--its-accink)' }}>
        여기에 마우스를 올려 보세요
      </span>
    </Demo>
    <PropsTable
      rows={[
        ['Tooltip content', 'ReactNode', '띄울 내용. 비면 툴팁 없이 그린다'],
        ['Tooltip onlyWhenTruncated', 'boolean', 'true: 글자가 잘렸을 때만 · false: 늘 띄운다', 'true'],
        ['Tooltip delay', 'number', '마우스를 올리고 뜨기까지(ms). 키보드 포커스는 바로', '200'],
        ['Tip content · children', 'ReactNode · ReactElement', '띄울 내용 · 기준 요소 하나 (ref 를 받는 요소: Button · StatusBadge · Chip 등)'],
        ['Tip side · align', "'top' | 'right' | 'bottom' | 'left' · 'start' | 'center' | 'end'", '띄울 쪽 · 맞출 끝 (자리가 모자라면 반대쪽)', "'top' · 'center'"],
        ['Tip delay', 'number', '마우스를 올리고 뜨기까지(ms)', '300'],
        ['Tip open · onOpenChange · className', 'boolean · (open) => void · string', '열림 상태를 밖에서 다룰 때 · 말풍선 클래스'],
        ['data-tip · data-tip-desc · data-tip-pos', '속성', 'TipHost 용. "제목|값" · 설명 모양 · "top" 이면 요소 위'],
      ]}
    />
  </>
);

const EmptyDoc: React.FC = () => (
  <>
    <Demo title="결과 없음"
      plain
      code={`
<EmptyState
  message="조건에 맞는 주문이 없습니다."
  description="기간이나 필터를 바꿔 보세요."
  action={<Button size="sm" onClick={reset}>필터 초기화</Button>}
/>
{/* 표 안 한 줄이면 */}
<EmptyRow colSpan={5} message="데이터가 없습니다." />`}
    >
      <Card name="empty-demo">
        <EmptyState
          message="조건에 맞는 주문이 없습니다."
          description="기간이나 필터를 바꿔 보세요."
          action={<Button size="sm" onClick={() => showToast('필터를 초기화했습니다.')}>필터 초기화</Button>}
        />
      </Card>
    </Demo>
    <PropsTable
      rows={[
        ['message', 'ReactNode', '큰 글자', "'데이터가 없습니다.'"],
        ['description', 'ReactNode', '아래 흐린 설명. 왜 비었는지, 무엇을 하면 되는지'],
        ['action', 'ReactNode', '설명 아래 버튼 자리'],
        ['EmptyRow colSpan', 'number', '표 안 한 줄로 쓸 때 합칠 칸 수 (나머지 props 는 같다)'],
      ]}
    />
  </>
);

const ProgressDoc: React.FC = () => {
  const [v, setV] = useState(40);
  return (
    <>
      <Usage when={['업로드·수집처럼 끝이 있는 작업을 보여 줄 때']} not={['화면 데이터를 받는 동안 → Skeleton']} />
      <Demo title="진행률·완료·계산 중"
        code={`
<Progress label="이미지 올리는 중" value={40} showValue />
<Progress label="완료" value={100} tone="ok" showValue />
<Progress label="남은 시간 계산 중" value={null} />`}
      >
        <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
          <Progress label="이미지 올리는 중" value={v} showValue />
          <Progress label="완료" value={100} tone="ok" showValue />
          <Progress label="남은 시간 계산 중" value={null} />
          <div>
            <Button size="xs" onClick={() => setV((x) => (x >= 100 ? 0 : x + 20))}>
              +20%
            </Button>
          </div>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['value', 'number | null', '진행 값. null 이면 띠가 오가는 상태'],
          ['max', 'number', '최댓값', '100'],
          ['label · showValue', 'ReactNode · boolean', '위 이름 · 오른쪽 퍼센트'],
          ['tone', "'acc' | 'ok'", '막대 색', "'acc'"],
        ]}
      />
    </>
  );
};

const SkelDoc: React.FC = () => (
  <>
    <Usage when={['데이터를 받는 동안 ("불러오는 중" 글자 대신)']} />
    <Demo title="막대·표·목록 자리 표시"
      plain
      code={`
<SkelBar width="40%" height="1rem" />
<SkelTable rows={3} />
<SkelList />
<tbody><SkelRows rows={3} widths={['40%', '20%', '20%']} /></tbody>`}
    >
      <div className="grid" style={{ width: '100%' }}>
        <Card name="skel-a">
          <SkelBar width="40%" height="1rem" />
          <SkelTable rows={3} />
        </Card>
        <Card name="skel-b">
          <SkelList />
        </Card>
      </div>
    </Demo>
  </>
);

/* ───────── 입력 ───────── */
const FieldDoc: React.FC = () => {
  const [email, setEmail] = useState('');
  const [q, setQ] = useState('겨울 니트');
  const [pw, setPw] = useState('');
  const err = email && !email.includes('@') ? '이메일 형식이 아닙니다.' : undefined;
  return (
    <>
      <Usage when={['이름·입력칸·도움말·오류를 한 묶음으로 둘 때 (이름을 누르면 입력칸으로 이동)']} />
      <Demo title="라벨·도움말·오류"
        code={`
<Field label="이메일" required hint="로그인에 씁니다." error={err}>
  <TextInput value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" />
</Field>
<Field label="메모">
  <Textarea placeholder="담당자에게 남길 말" />
</Field>`}
      >
        <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '22rem' }}>
          <Field label="이메일" required hint="로그인에 씁니다." error={err}>
            <TextInput value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" />
          </Field>
          <Field label="메모">
            <Textarea placeholder="담당자에게 남길 말" />
          </Field>
        </div>
      </Demo>
      <Demo
        title="검색 아이콘 · 지우기 · 비밀번호 보기"
        code={`
<TextInput
  type="search"
  icon="search"
  aria-label="상품 검색"
  placeholder="상품명·주문번호"
  value={q}
  onChange={(e) => setQ(e.target.value)}
  onClear={() => setQ('')} // 값이 있을 때만 × 가 보인다
/>
<Field label="비밀번호">
  <TextInput type="password" reveal value={pw} onChange={(e) => setPw(e.target.value)} />
</Field>`}
      >
        <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '22rem' }}>
          <TextInput
            type="search"
            icon="search"
            aria-label="상품 검색"
            placeholder="상품명·주문번호"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onClear={() => setQ('')}
           
          />
          <Field label="비밀번호">
            <TextInput type="password" reveal autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          </Field>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['label', 'ReactNode', '입력칸 위 이름'],
          ['required', 'boolean', '"(필수)" 표시 + aria-required'],
          ['hint', 'ReactNode', '아래 흐린 도움말'],
          ['error', 'ReactNode', '오류 문구. 도움말 대신 빨간 글자, aria-invalid'],
          ['children', 'ReactElement | (p) => ReactNode', '입력칸 하나. id·aria 속성을 자동으로 붙인다'],
          ['TextInput icon', 'IconName', '입력칸 앞 아이콘 (검색칸이면 search)'],
          ['TextInput onClear', '() => void', '값이 있을 때 지우기(×) 버튼. 값 비우기는 쓰는 쪽에서'],
          ['TextInput reveal', 'boolean', 'type="password" 보기·숨기기 버튼'],
          ['TextInput wrapClassName', 'string', '위 셋을 쓸 때 감싸는 틀의 클래스 (폭·여백)'],
        ]}
      />
    </>
  );
};

const SAVE_ROWS = [
  { id: 1, name: '겨울 니트 가디건', stock: 24 },
  { id: 2, name: '울 머플러', stock: 8 },
  { id: 3, name: '기모 조거 팬츠', stock: 51 },
];

const SaveBarDoc: React.FC = () => {
  const [saved, setSaved] = useState<Record<number, number>>(() => Object.fromEntries(SAVE_ROWS.map((r) => [r.id, r.stock])));
  const [draft, setDraft] = useState(saved);
  const [saving, setSaving] = useState(false);
  const changed = SAVE_ROWS.filter((r) => draft[r.id] !== saved[r.id]).length;
  return (
    <>
      <Usage
        when={['표·목록 여러 칸을 고친 뒤 한 번에 저장할 때 (건수 · 수정 취소 · 저장)', '목록이 길어 저장 버튼이 화면 밖으로 나갈 때 (카드가 끝날 때까지 아래에 붙음)']}
        not={['칸마다 바로 저장되는 화면 → 저장 결과만 showToast', '창 안 양식 → Modal 바닥 버튼']}
      />
      <Demo
        title="재고 고치기 (칸을 바꾸면 바가 나타남)"
        code={`
<Card title="재고">
  <table>…<NumberInput value={draft[id]} onChange={…} />…</table>
  <SaveBar
    count={changed}
    saving={saving}
    onReset={() => setDraft(saved)}
    onSave={async () => { await save(draft); showToast('저장했습니다.'); }}
  />
</Card>`}
      >
        <Card name="save-demo" title="재고" style={{ width: '100%' }}>
          <div className="its-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>상품</th>
                  <th className="num">재고</th>
                </tr>
              </thead>
              <tbody>
                {SAVE_ROWS.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td className="num">
                      <NumberInput
                        aria-label={`${r.name} 재고`}
                        value={draft[r.id]}
                        onChange={(v) => setDraft((d) => ({ ...d, [r.id]: v ?? 0 }))}
                        min={0}
                        unit="개"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SaveBar
            count={changed}
            saving={saving}
            onReset={() => setDraft(saved)}
            onSave={() => {
              setSaving(true);
              window.setTimeout(() => {
                setSaved(draft);
                setSaving(false);
                showToast('저장했습니다.');
              }, 900);
            }}
          />
        </Card>
      </Demo>
      <PropsTable
        rows={[
          ['count', 'number', '저장하지 않은 변경 건수. 0 이면 그리지 않는다'],
          ['onSave · onReset', '() => void', '저장 · 모든 변경 버리기 (주지 않으면 버튼 없음)'],
          ['saving', 'boolean', '저장 중 (돌아가는 고리, 버튼 잠금)'],
          ['saveLabel · resetLabel', 'string', '버튼 글자', "'저장' · '수정 취소'"],
          ['countLabel', '(n) => ReactNode', '건수 글자', "'저장하지 않은 변경 n건'"],
          ['children', 'ReactNode', '건수 옆 덧붙일 상태 (Notice 등)'],
        ]}
      />
    </>
  );
};

const CheckboxDoc: React.FC = () => {
  const [a, setA] = useState<boolean | 'indeterminate'>(true);
  return (
    <>
      <Usage
        when={['여러 개를 함께 고를 때', '저장 버튼을 눌러야 적용되는 설정']}
        not={['누르면 바로 적용 → Switch', '여럿 중 하나만 → RadioGroup']}
      />
      <Demo title="선택·일부 선택·설명"
        code={`
<Checkbox label="전체 선택" checked={a} onCheckedChange={setA} />
<Checkbox label="일부 선택 상태" checked="indeterminate" />
<Checkbox label="신규 회원만" description="기존 회원은 빼고 봅니다." />
<Checkbox label="사용할 수 없음" disabled />`}
      >
        <div style={{ display: 'grid', gap: '0.625rem' }}>
          <Checkbox label="전체 선택" checked={a} onCheckedChange={setA} />
          <Checkbox label="일부 선택 상태" checked="indeterminate" />
          <Checkbox label="신규 회원만" description="기존 회원은 빼고 봅니다." />
          <Checkbox label="사용할 수 없음" disabled />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['checked · onCheckedChange', "boolean | 'indeterminate'", "체크 상태. 'indeterminate' 는 일부 선택(가로줄)"],
          ['label', 'ReactNode', '오른쪽 이름 (눌러도 체크됨)'],
          ['description', 'ReactNode', '이름 아래 흐린 설명'],
          ['disabled', 'boolean', '누를 수 없음'],
        ]}
      />
    </>
  );
};

const RadioDoc: React.FC = () => {
  const [plan, setPlan] = useState<'day' | 'week' | 'month'>('week');
  return (
    <>
      <Usage
        when={['여럿 중 하나만 고를 때', '선택지마다 설명이 필요할 때']}
        not={['짧은 선택지 2~4개를 바로 바꿈 → SegmentedControl']}
      />
      <Demo title="하나만 고르기"
        code={`
<RadioGroup
  aria-label="보고 주기"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'day', label: '매일', description: '오전 9시' },
    { value: 'week', label: '매주', description: '월요일 오전 9시' },
    { value: 'month', label: '매월', disabled: true },
  ]}
/>
{/* 가로: inline */}`}
      >
        <RadioGroup
          aria-label="보고 주기"
          value={plan}
          onChange={setPlan}
          options={[
            { value: 'day', label: '매일', description: '오전 9시' },
            { value: 'week', label: '매주', description: '월요일 오전 9시' },
            { value: 'month', label: '매월', disabled: true },
          ]}
        />
      </Demo>
      <PropsTable
        rows={[
          ['options', 'RadioOption[]', '{ value, label, description?, disabled? }'],
          ['value · onChange', 'T · (v: T) => void', '고른 값'],
          ['aria-label · aria-labelledby', 'string', '묶음 이름 (스크린 리더). 화면에 제목이 있으면 그 id 를 aria-labelledby 로'],
          ['name', 'string', 'form 으로 보낼 때 이름'],
          ['inline', 'boolean', '가로로 늘어놓기 (기본 세로)'],
        ]}
      />
    </>
  );
};

const SwitchDoc: React.FC = () => {
  const [notice, setNotice] = useState(true);
  return (
    <>
      <Usage when={['누르는 즉시 적용되는 켜기/끄기']} not={['저장 버튼을 눌러야 적용 → Checkbox']} />
      <Demo title="켜고 끄기·라벨 위치"
        code={`
<Switch label="새 주문 알림" checked={on} onCheckedChange={setOn} />
<Switch label="이름 먼저" labelFirst defaultChecked />`}
      >
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <Switch label="새 주문 알림" checked={notice} onCheckedChange={setNotice} />
          <Switch label="이름 먼저" labelFirst defaultChecked />
          <Switch label="사용할 수 없음" disabled />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['checked · onCheckedChange', 'boolean · (v) => void', '켜짐 상태'],
          ['label', 'ReactNode', '이름 (눌러도 바뀜)'],
          ['description', 'ReactNode', '이름 아래 흐린 설명'],
          ['labelFirst', 'boolean', '이름을 스위치 왼쪽에'],
          ['disabled', 'boolean', '누를 수 없음'],
        ]}
      />
    </>
  );
};

const DropdownDoc: React.FC = () => {
  const [v, setV] = useState('all');
  const [g, setG] = useState('ss');
  return (
    <>
      <Usage when={['목록에서 값 하나를 고를 때 (기본 select 대신)']} not={['짧은 선택지 2~4개 → SegmentedControl']} />
      <Demo title="목록에서 고르기"
        code={`
<Dropdown
  aria-label="카테고리"
  value={v}
  onChange={setV}
  options={[
    { value: 'all', label: '전체 카테고리' },
    { value: 'g', label: '의류', hint: '12' },
    { value: 'n', label: '가전', hint: '8' },
    { value: 'm', label: '식품', disabled: true },
  ]}
/>
{/* 표처럼 스크롤 영역 안에서는 fixedMenu */}`}
      >
        <Dropdown
          aria-label="카테고리"
          value={v}
          onChange={setV}
          options={[
            { value: 'all', label: '전체 카테고리' },
            { value: 'g', label: '의류', hint: '12' },
            { value: 'n', label: '가전', hint: '8' },
            { value: 'm', label: '식품', disabled: true },
          ]}
        />
      </Demo>
      <Demo title="옵션 묶음"
        code={`
<Dropdown
  aria-label="판매처"
  value={v}
  onChange={setV}
  options={[
    { group: '고도몰', options: [{ value: 'itket', label: '아이티켓' }, { value: 'oncore', label: '온코어' }] },
    { group: '오픈마켓', options: [{ value: 'ss', label: '스마트스토어' }, { value: 'cp', label: '쿠팡' }] },
  ]}
/>`}
      >
        <Dropdown
          aria-label="판매처"
          value={g}
          onChange={setG}
          options={[
            { group: '고도몰', options: [{ value: 'itket', label: '아이티켓' }, { value: 'oncore', label: '온코어' }] },
            { group: '오픈마켓', options: [{ value: 'ss', label: '스마트스토어' }, { value: 'cp', label: '쿠팡', hint: '준비 중', disabled: true }] },
          ]}
        />
      </Demo>
      <PropsTable
        rows={[
          ['options', '(DropdownOption | DropdownGroup)[]', '{ value, label, hint?, title?, disabled? }. { group, options } 묶음을 섞으면 묶음 제목·구분선이 생긴다 (키보드는 제목을 건너뜀). Modal 안에서 Esc 는 목록만 닫는다'],
          ['value · onChange', 'T · (v: T) => void', '고른 값'],
          ['aria-label', 'string', '무엇을 고르는 목록인지 (스크린 리더). 꼭 준다'],
          ['placeholder', 'ReactNode', '고른 값이 목록에 없을 때 트리거에 흐리게 보일 글자'],
          ['valueLabel', 'ReactNode', '트리거에 라벨 대신 보일 내용'],
          ['fixedMenu', 'boolean', '스크롤 영역 안에서 잘리지 않게 화면 기준으로 띄운다'],
          ['disabled', 'boolean', '고를 수 없음'],
        ]}
      />
    </>
  );
};

const SegDoc: React.FC = () => {
  const [v, setV] = useState<'d' | 'w' | 'm'>('w');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  return (
    <>
      <Usage
        when={['짧은 선택지 2~4개를 바로 바꿀 때 (기간 단위, 그래프/표)']}
        not={['선택지가 많음 → Dropdown', '내용 묶음 전환 → Tabs']}
      />
      <Demo title="보기 전환"
        code={`
<SegmentedControl
  value={v}
  onChange={setV}
  options={[
    { value: 'd', label: '일' },
    { value: 'w', label: '주' },
    { value: 'm', label: '월' },
  ]}
/>
<SegmentedControl size="sm" … />   {/* 카드 제목 줄용 작은 크기 */}

{/* 아이콘만. 정사각형 버튼. 아이콘에 aria-label 을 단다 */}
<SegmentedControl
  iconOnly
  value={mode}
  onChange={setMode}
  options={[
    { value: 'light', label: <Icon name="light" size="sm" label="라이트" />, title: '라이트' },
    { value: 'dark', label: <Icon name="dark" size="sm" label="다크" />, title: '다크' },
  ]}
/>`}
      >
        <SegmentedControl
          value={v}
          onChange={setV}
          options={[
            { value: 'd', label: '일' },
            { value: 'w', label: '주' },
            { value: 'm', label: '월' },
          ]}
        />
        <SegmentedControl
          size="sm"
          value={v}
          onChange={setV}
          options={[
            { value: 'd', label: '일' },
            { value: 'w', label: '주' },
            { value: 'm', label: '월' },
          ]}
        />
        <SegmentedControl
          iconOnly
          value={mode}
          onChange={setMode}
          options={[
            { value: 'light', label: <Icon name="light" size="sm" label="라이트" />, title: '라이트' },
            { value: 'dark', label: <Icon name="dark" size="sm" label="다크" />, title: '다크' },
          ]}
        />
      </Demo>
      <PropsTable
        rows={[
          ['options', 'SegmentOption[]', '{ value, label, title?, disabled? }'],
          ['value · onChange', 'T · (v: T) => void', '고른 값'],
          ['size', "'md' | 'sm'", 'sm: 카드 제목 줄용 작은 크기', "'md'"],
          ['aria-label', 'string', '무엇을 고르는 묶음인지 (스크린 리더). 고른 버튼에는 aria-pressed 가 붙는다'],
          ['iconOnly', 'boolean', '라벨이 아이콘뿐일 때 정사각형 버튼 (아이콘에 aria-label 필수)'],
        ]}
      />
    </>
  );
};

const TabsDoc: React.FC = () => {
  const [tab, setTab] = useState('all');
  return (
    <>
      <Usage
        when={['같은 화면 안에서 내용 묶음을 바꿀 때', '묶음마다 건수를 보여 줄 때']}
        not={['값 하나를 고름 → SegmentedControl', '탭이 주소·필터 값에 묶여 내용을 직접 바꿈 → TabBar · TabButton']}
      />
      <Demo title="탭 + 내용 패널"
        code={`
<Tabs
  aria-label="주문 상태"
  items={[
    { value: 'all', label: '전체', count: 128, content: <p>전체 주문 128건</p> },
    { value: 'new', label: '신규', count: 12, content: <p>새로 들어온 주문 12건</p> },
    { value: 'done', label: '완료', count: 0, content: <p>완료된 주문이 없습니다.</p>, disabled: true },
  ]}
/>
{/* 탭을 누르거나 ←→ 로 옮긴다. 밖에서 다룰 때: value · onValueChange */}`}
      >
        <div style={{ width: '100%' }}>
          <Tabs
            aria-label="주문 상태"
            items={[
              { value: 'all', label: '전체', count: 128, content: <Text tone="sub">전체 주문 128건</Text> },
              { value: 'new', label: '신규', count: 12, content: <Text tone="sub">새로 들어온 주문 12건</Text> },
              { value: 'done', label: '완료', count: 0, content: <Text tone="sub">완료된 주문이 없습니다.</Text>, disabled: true },
            ]}
          />
        </div>
      </Demo>
      <Demo title="탭만 그리기 (TabBar)"
        code={`
<TabBar>
  <TabButton active={tab === 'all'} label="전체" count={128} onClick={() => setTab('all')} />
  <TabButton active={tab === 'new'} label="신규" count={12} onClick={() => setTab('new')} />
  <TabButton active={tab === 'done'} label="완료" count={0} onClick={() => setTab('done')} />
</TabBar>`}
      >
        <div style={{ width: '100%' }}>
          <TabBar>
            <TabButton active={tab === 'all'} label="전체" count={128} onClick={() => setTab('all')} />
            <TabButton active={tab === 'new'} label="신규" count={12} onClick={() => setTab('new')} />
            <TabButton active={tab === 'done'} label="완료" count={0} onClick={() => setTab('done')} />
          </TabBar>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['Tabs items', 'TabsItem[]', '{ value, label, count?, content, disabled? }'],
          ['Tabs value · defaultValue · onValueChange', 'string', '고른 탭 (없으면 첫 탭)'],
          ['Tabs aria-label', 'string', '무엇을 나누는 탭인지'],
          ['Tabs keepMounted', 'boolean', '숨긴 탭 내용도 남겨 둠 (입력 값 지키기)'],
          ['TabButton active', 'boolean', '선택된 탭'],
          ['TabButton label', 'ReactNode', '탭 이름'],
          ['TabButton count', 'number', '오른쪽 건수 (0 도 표시)'],
          ['TabBar className · ref', 'string · Ref', '탭 바에 덧붙일 클래스 · 가로 스크롤 계산용'],
        ]}
      />
    </>
  );
};

const NumberInputDoc: React.FC = () => {
  const [qty, setQty] = useState<number | null>(3);
  const [rate, setRate] = useState<number | null>(12.5);
  return (
    <>
      <Usage
        when={['수량·한도처럼 정해진 범위 안의 숫자를 넣을 때 (칸을 떠나면 min·max 안으로 맞춤)', '조금씩 늘리고 줄이는 일이 많을 때 (− + 버튼, 위아래 화살표)']}
        not={['범위 안에서 대략 고를 때 → Slider', '전화번호·주문번호처럼 셈하지 않는 숫자 → TextInput inputMode="numeric"']}
      />
      <Demo
        title="수량 · 소수와 단위"
        code={`
<Field label="주문 수량" hint="1~99개">
  <NumberInput value={qty} onChange={setQty} min={1} max={99} unit="개" />
</Field>
<Field label="할인율">
  <NumberInput value={rate} onChange={setRate} min={0} max={100} step={0.5} unit="%" />
</Field>
<NumberInput aria-label="표 칸 수량" defaultValue={10} min={0} hideButtons /> // 좁은 칸`}
      >
        <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
          <Field label="주문 수량" hint="1~99개">
            <NumberInput value={qty} onChange={setQty} min={1} max={99} unit="개" />
          </Field>
          <Field label="할인율">
            <NumberInput value={rate} onChange={setRate} min={0} max={100} step={0.5} unit="%" />
          </Field>
          <NumberInput aria-label="표 칸 수량" defaultValue={10} min={0} hideButtons />
          <Muted as="p">
            지금 값: 수량 {qty ?? '없음'} · 할인율 {rate ?? '없음'}
          </Muted>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['value · defaultValue', 'number | null', '값 (비어 있으면 null). value 를 주면 밖에서 다룬다'],
          ['onChange', '(value: number | null) => void', '입력 중에도 숫자가 되면 바로, 비우면 null'],
          ['min · max', 'number', '칸을 떠날 때와 − + 버튼에서 이 안으로 맞춘다. 끝에 닿으면 버튼이 꺼진다'],
          ['step', 'number', '− + 버튼·위아래 화살표 한 번의 크기. 소수면 그 자릿수로 반올림', '1'],
          ['unit', 'string', '입력칸 뒤 단위 글자'],
          ['hideButtons', 'boolean', '− + 버튼 숨기기 (좁은 표 칸)'],
          ['wrapClassName', 'string', '감싸는 틀의 클래스 (폭·여백)'],
        ]}
      />
    </>
  );
};

const FileDropDoc: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const kb = (n: number) => `${Math.max(1, Math.round(n / 1024)).toLocaleString()}KB`;
  return (
    <>
      <Usage
        when={['첫 화면에서 파일 하나를 받아 시작할 때 (큰 칸)', '카드 안에서 이미지 여러 장을 덧붙일 때 (size="sm", multiple)']}
        not={['파일을 받은 뒤 다른 파일로 바꾸는 버튼 → Button + 숨긴 input', '서버로 보내기·진행률 → 쓰는 쪽에서 (busy 에 Spinner·Progress)']}
      />
      <Demo
        title="큰 칸 (파일 하나)"
        code={`
<FileDrop
  accept=".xlsx,.csv"
  title="주문 엑셀을 여기에 끌어다 놓으세요"
  hint="파일은 이 브라우저에서만 읽고 서버에 올리지 않습니다."
  onFiles={([file]) => read(file)}
  onReject={() => showToast('엑셀(.xlsx)이나 CSV 만 올릴 수 있습니다.', 'warn')}
  busy={reading ? <Spinner label="읽는 중" /> : undefined}
/>`}
      >
        <div style={{ width: '100%' }}>
          <FileDrop
            accept=".xlsx,.csv"
            title="주문 엑셀을 여기에 끌어다 놓으세요"
            hint="파일은 이 브라우저에서만 읽고 서버에 올리지 않습니다."
            onFiles={([f]) => {
              setBusy(true);
              window.setTimeout(() => {
                setBusy(false);
                showToast(`${f.name} (${kb(f.size)}) 를 읽었습니다.`);
              }, 1200);
            }}
            onReject={() => showToast('엑셀(.xlsx)이나 CSV 만 올릴 수 있습니다.', 'warn')}
            busy={busy ? <Spinner label="읽는 중" /> : undefined}
          />
        </div>
      </Demo>
      <Demo
        title="한 줄 칸 (여러 장)"
        code={`
<FileDrop
  size="sm"
  accept="image/*"
  multiple
  title="상품 사진 추가"
  sub="끌어 놓거나 눌러서 고르기"
  hint="JPG · PNG"
  onFiles={(files) => add(files)}
/>`}
      >
        <div style={{ width: '100%' }}>
          <FileDrop
            size="sm"
            accept="image/*"
            multiple
            title="상품 사진 추가"
            sub="끌어 놓거나 눌러서 고르기"
            hint="JPG · PNG"
            onFiles={(fs) => setFiles((cur) => [...cur, ...fs])}
          />
          {files.length > 0 && (
            <Muted as="p">
              고른 파일 {files.length}개: {files.map((f) => f.name).join(', ')}
            </Muted>
          )}
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['onFiles', '(files: File[]) => void', 'accept 에 맞는 파일 (multiple 이 아니면 하나)'],
          ['accept · multiple', 'string · boolean', "받을 파일 ('.psd' · 'image/*' · '.html,text/html') · 여러 개"],
          ['onReject', '(files: File[]) => void', 'accept 에 맞지 않아 뺀 파일'],
          ['title · sub · hint', 'ReactNode', '큰 안내 · 강조색 글자 · 흐린 설명', "'파일을 여기에 끌어다 놓으세요' · '또는 파일 선택'"],
          ['size', "'md' | 'sm'", '첫 화면 큰 칸 · 카드 안 한 줄 칸', "'md'"],
          ['busy', 'ReactNode', '처리 중 내용 (Spinner 등). 주면 받지 않는다'],
          ['disabled', 'boolean', '받지 않는 상태'],
        ]}
      />
    </>
  );
};

const SliderDoc: React.FC = () => {
  const [ratio, setRatio] = useState([60]);
  return (
    <>
      <Usage when={['비율·금액 범위처럼 대략 값을 끌어서 고를 때', '최솟값~최댓값 범위 필터']} not={['정확한 숫자를 넣어야 함 → TextInput']} />
      <Demo title="값 하나·범위"
        code={`
<Slider label="예산 비중" showValue format={(v) => \`\${v}%\`} value={ratio} onValueChange={setRatio} />
<Slider label="할인율 범위" showValue format={(v) => \`\${v}%\`} defaultValue={[2, 8]} min={0} max={10} step={0.5}
  thumbLabels={['최소 할인율', '최대 할인율']} />`}
      >
        <div style={{ display: 'grid', gap: '1.25rem', width: '100%', maxWidth: '22rem' }}>
          <Slider label="예산 비중" showValue format={(v) => `${v}%`} value={ratio} onValueChange={setRatio} />
          <Slider
            label="할인율 범위"
            showValue
            format={(v) => `${v}%`}
            defaultValue={[2, 8]}
            min={0}
            max={10}
            step={0.5}
            thumbLabels={['최소 할인율', '최대 할인율']}
          />
          <Slider label="사용할 수 없음" defaultValue={[30]} disabled />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['value · defaultValue · onValueChange', 'number[]', '[50] 손잡이 하나 · [20, 80] 범위'],
          ['min · max · step', 'number', '범위와 한 칸', '0 · 100 · 1'],
          ['label', 'ReactNode', '막대 위 이름'],
          ['showValue', 'boolean', '오른쪽 위에 지금 값'],
          ['format', '(v) => string', '값 글자 모양 (스크린 리더도 읽음)'],
          ['thumbLabels', 'string[]', '범위의 손잡이마다 이름'],
          ['aria-label', 'string', 'label 이 없을 때 손잡이 이름'],
          ['onValueCommit', '(v) => void', '손을 뗐을 때 한 번 (조회 요청은 여기서)'],
          ['disabled', 'boolean', '움직일 수 없음'],
        ]}
      />
    </>
  );
};

const CollapsibleDoc: React.FC = () => (
  <>
    <Usage when={['"자세히 보기"·고급 설정처럼 한 덩어리를 숨겨 둘 때']} not={['같은 모양 항목이 여럿 → Accordion']} />
    <Demo title="자세히 보기·버튼 바꾸기"
      code={`
<Collapsible label="자세히 보기" openLabel="접기">
  <p>집계 기준: 한국 시간 기준 하루 단위.</p>
</Collapsible>

<Collapsible trigger={<Button size="xs" icon="filter">고급 필터</Button>}>
  …
</Collapsible>`}
    >
      <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
        <Collapsible label="자세히 보기" openLabel="접기">
          <Text tone="sub">집계 기준: 한국 시간 기준 하루 단위. 전날 데이터는 매일 오전 6시에 들어옵니다.</Text>
        </Collapsible>
        <Collapsible trigger={<Button size="xs" icon="filter">고급 필터</Button>}>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <Checkbox label="판매 중지 상품 포함" />
            <Checkbox label="비용 0원 제외" defaultChecked />
          </div>
        </Collapsible>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['label', 'ReactNode', '기본 버튼 글자', "'자세히 보기'"],
        ['openLabel', 'ReactNode', '펼쳤을 때 버튼 글자'],
        ['trigger', 'ReactElement', '기본 버튼 대신 쓸 요소 (Button 등)'],
        ['open · defaultOpen · onOpenChange', 'boolean', '펼친 상태'],
        ['disabled', 'boolean', '펼칠 수 없음'],
        ['children', 'ReactNode', '펼치면 보이는 내용'],
      ]}
    />
  </>
);

const ToggleDoc: React.FC = () => {
  const [total, setTotal] = useState(true);
  return (
    <>
      <Usage
        when={['눌러 둔 상태가 남는 버튼 하나. 합계 줄 보기·필터 켜기']}
        not={['여럿 중 하나 고르기 → SegmentedControl', '설정 켜고 끄기 → Switch', '한 번 실행 → Button']}
      />
      <Demo title="글자·아이콘·작은 크기"
        code={`
<Toggle pressed={total} onPressedChange={setTotal}>합계 줄 보기</Toggle>
<Toggle icon="filter" defaultPressed>필터</Toggle>
<Toggle icon="lock" iconOnly aria-label="열 고정" />
<Toggle size="sm">작게</Toggle>`}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <Toggle pressed={total} onPressedChange={setTotal}>합계 줄 보기</Toggle>
          <Toggle icon="filter" defaultPressed>필터</Toggle>
          <Toggle icon="lock" iconOnly aria-label="열 고정" />
          <Toggle size="sm">작게</Toggle>
          <Toggle disabled>사용할 수 없음</Toggle>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['pressed · defaultPressed · onPressedChange', 'boolean', '켜짐 상태 (aria-pressed)'],
          ['size', "'md' | 'sm'", '높이 2rem · 1.75rem', "'md'"],
          ['icon', 'IconName | LucideIcon', '함께 둘 아이콘'],
          ['iconOnly', 'boolean', '아이콘만 (aria-label 필수)'],
          ['disabled', 'boolean', '누를 수 없음'],
        ]}
      />
    </>
  );
};

const PaginationDoc: React.FC = () => {
  const [p, setP] = useState(6);
  return (
    <>
      <Demo title="페이지 이동"
        code={`
<Pagination page={page} totalPages={20} onChange={setPage} />
{/* [‹] 1 … 5 [6] 7 … 20 [›]. 첫·끝 번호는 늘 보이고 칸 수는 같다 */}`}
      >
        <Pagination page={p} totalPages={20} onChange={setP} />
      </Demo>
      <Demo title="넓은 자리에서 양옆 2개씩"
        code={`<Pagination page={page} totalPages={20} onChange={setPage} delta={2} />
{/* [‹] 1 … 4 5 [6] 7 8 … 20 [›] */}`}
      >
        <Pagination page={p} totalPages={20} onChange={setP} delta={2} />
      </Demo>
      <Demo title="페이지가 적을 때 (모두 보임)" code={`<Pagination page={page} totalPages={5} onChange={setPage} />`}>
        <Pagination page={Math.min(p, 5)} totalPages={5} onChange={setP} />
      </Demo>
      <Demo title="불러오는 동안 막기"
        code={`<Pagination page={page} totalPages={20} onChange={setPage} disabled={loading} aria-label="변환 내역 페이지" />`}
      >
        <Pagination page={p} totalPages={20} onChange={setP} disabled aria-label="변환 내역 페이지" />
      </Demo>
      <PropsTable
        rows={[
          ['page · totalPages', 'number', '현재 페이지(1부터) · 전체 페이지 수'],
          ['onChange', '(page) => void', '페이지를 바꿀 때'],
          ['delta', 'number', '현재 페이지 양옆 번호 수. 첫·끝 번호와 … 를 더해 칸 수는 늘 2×delta+5 개 (휴대폰 폭은 1 권장)', '1'],
          ['hideOnSinglePage', 'boolean', '전체가 1쪽뿐이면 그리지 않는다', 'false'],
          ['aria-label', 'string', '이 페이지 이동의 이름 (스크린 리더). 한 화면에 여럿이면 구분', "'페이지 이동'"],
          ['disabled', 'boolean', '불러오는 중처럼 잠시 모든 버튼을 막는다', 'false'],
        ]}
      />
    </>
  );
};

const ActionMenuDoc: React.FC = () => (
  <>
    <Usage
      when={['표 줄마다 할 일이 여럿일 때 (버튼을 늘어놓지 않음)', '삭제처럼 위험한 항목은 confirmLabel 로 두 번 눌러 실행합니다']}
      not={['설정·필터를 담는 패널 → Popover']}
    />
    <Demo title="줄 메뉴 (수정·삭제)"
      code={`
<ActionMenu
  aria-label="회원 관리"
  items={[
    { key: 'edit', label: '정보 수정', icon: 'edit', onSelect: edit },
    { key: 'del', label: '삭제', icon: 'delete', danger: true, confirmLabel: '한 번 더 누르면 삭제', onSelect: remove },
  ]}
/>`}
    >
      <ActionMenu
        aria-label="회원 관리"
        items={[
          { key: 'edit', label: '정보 수정', icon: 'edit', onSelect: () => showToast('수정 창을 엽니다.') },
          { key: 'del', label: '삭제', icon: 'delete', danger: true, confirmLabel: '한 번 더 누르면 삭제', onSelect: () => showToast('삭제했습니다.') },
        ]}
      />
    </Demo>
    <Demo title="설명 · 링크 · 하위 메뉴 · 구분선 · 트리거 바꾸기"
      code={`
<ActionMenu
  aria-label="작업 더 보기"
  trigger={<Button size="sm" iconOnly icon="more" aria-label="작업 더 보기" />}
  items={[
    { key: 'open', label: '등록한 페이지 열기', icon: 'external', href: 'https://example.com' },
    { key: 'edit', label: '작업 정보 편집…', icon: 'edit', description: '담당 · 메모 · 테스트', onSelect: edit },
    { key: 'copy', label: '다른 판매처용으로 복제', icon: 'copy', items: [
      { type: 'label', key: 'g1', label: '고도몰' },
      { key: 'itket', label: '아이티켓', onSelect: () => copy('itket') },
      { type: 'separator', key: 's1' },
      { type: 'label', key: 'g2', label: '오픈마켓' },
      { key: 'ss', label: '스마트스토어', onSelect: () => copy('ss') },
    ] },
    { type: 'separator', key: 'sep' },
    { key: 'trash', label: '휴지통으로 옮기기', icon: 'delete', danger: true, description: '휴지통에서 복원 가능', onSelect: trash },
  ]}
/>`}
    >
      <ActionMenu
        aria-label="작업 더 보기"
        trigger={<Button size="sm" iconOnly icon="more" aria-label="작업 더 보기" />}
        items={[
          { key: 'open', label: '등록한 페이지 열기', icon: 'external', href: 'https://example.com' },
          { key: 'edit', label: '작업 정보 편집…', icon: 'edit', description: '담당 · 메모 · 테스트', onSelect: () => showToast('편집 창을 엽니다.') },
          {
            key: 'copy',
            label: '다른 판매처용으로 복제',
            icon: 'copy',
            items: [
              { type: 'label', key: 'g1', label: '고도몰' },
              { key: 'itket', label: '아이티켓', onSelect: () => showToast('아이티켓용으로 복제했습니다.') },
              { type: 'separator', key: 's1' },
              { type: 'label', key: 'g2', label: '오픈마켓' },
              { key: 'ss', label: '스마트스토어', onSelect: () => showToast('스마트스토어용으로 복제했습니다.') },
            ],
          },
          { type: 'separator', key: 'sep' },
          { key: 'trash', label: '휴지통으로 옮기기', icon: 'delete', danger: true, description: '휴지통에서 복원 가능', onSelect: () => showToast('휴지통으로 옮겼습니다.') },
        ]}
      />
    </Demo>
    <PropsTable
      rows={[
        ['items', 'ActionMenuEntry[]', "{ key, label, description?, icon?, onSelect?, href?, items?, danger?, confirmLabel?, disabled? } · { type: 'separator', key } · { type: 'label', key, label }. 비면 버튼을 그리지 않는다"],
        ['item.label', 'ReactNode', '항목 이름. 글자 또는 요소'],
        ['item.description', 'ReactNode', '이름 아래 흐린 둘째 줄 설명'],
        ['item.href', 'string', '링크 항목. 다른 사이트 주소면 새 창으로 열고 끝에 새 창 아이콘'],
        ['item.items', 'ActionMenuLeafEntry[]', '하위 메뉴 (한 단계까지). 마우스를 올리거나 → 키로 연다'],
        ['trigger', 'ReactElement', '기본 아이콘 버튼 대신 쓸 트리거 (ref 를 받는 요소: Button 등)'],
        ['disabled', 'boolean', '트리거를 누를 수 없음'],
        ['aria-label', 'string', '버튼 이름 (스크린 리더·툴팁). 아이콘뿐인 버튼이라 꼭 준다', "'더보기'"],
        ['icon', 'IconName | LucideIcon', '버튼 아이콘. 세트 이름 또는 lucide 아이콘', "'settings'"],
        ['align', "'start' | 'end'", '메뉴를 버튼 어느 끝에 맞출지', "'end'"],
      ]}
    />
  </>
);

/* ───────── 뱃지·글자 ───────── */
const BadgeDoc: React.FC = () => (
  <>
    <Usage when={['정상·확인 필요·실패·수동 같은 처리 상태 표시 (색만으로 뜻을 전하지 않게 글자를 꼭 넣는다)']} />
    <Demo title="상태별 뱃지"
      code={`
<StatusBadge level="ok">정상</StatusBadge>
<StatusBadge level="warn">확인 필요</StatusBadge>
<StatusBadge level="error">실패</StatusBadge>
<StatusBadge level="neutral">수동</StatusBadge>
<StatusBadge level="ok" size="sm">작게</StatusBadge>`}
    >
      <StatusBadge level="ok">정상</StatusBadge>
      <StatusBadge level="warn">확인 필요</StatusBadge>
      <StatusBadge level="error">실패</StatusBadge>
      <StatusBadge level="neutral">수동</StatusBadge>
      <StatusBadge level="ok" size="sm">
        작게
      </StatusBadge>
    </Demo>
    <PropsTable
      rows={[
        ['level', "'ok' | 'warn' | 'error' | 'neutral'", '정상(초록) · 주의(주황) · 오류(빨강) · 중립(회색). info 는 neutral 과 같고, 광고 인사이트 이름 chk·err(→ warn) · man(→ neutral) 도 받는다', "'ok'"],
        ['size', "'md' | 'sm'", '높이 24px · 20px', "'md'"],
        ['ref · …span 속성', 'Ref<HTMLSpanElement> · HTMLAttributes', 'tabIndex·aria-*·title 등을 그대로 붙인다. Tip·Radix asChild 기준 요소로 쓸 수 있다'],
      ]}
    />
  </>
);

const ChipDoc: React.FC = () => (
  <>
    <Usage when={['연결·매핑 흐름도에서 항목 이름을 나란히 보여 줄 때']} />
    <Demo title="기본·강조·흐림"
      code={`
<Chip>의류 · 아우터</Chip>
<Chip tone="accent">표준 · 노트북</Chip>
<Chip muted>기타 · 미분류</Chip>`}
    >
      <Chip>의류 · 아우터</Chip>
      <Chip tone="accent">표준 · 노트북</Chip>
      <Chip muted>
        기타 · 미분류
      </Chip>
    </Demo>
    <PropsTable
      rows={[
        ['tone', "'default' | 'accent'", '기본(흰 바탕) · 강조(옅은 파란 바탕, 굵게). 광고 인사이트 이름 n·g·it(→ default) · s(→ accent) 도 받는다', "'default'"],
        ['muted', 'boolean', '흐린 글자'],
        ['ref · …div 속성', 'Ref<HTMLDivElement> · HTMLAttributes', 'tabIndex·aria-*·title 등을 그대로 붙인다. Tip·Radix asChild 기준 요소로 쓸 수 있다'],
      ]}
    />
  </>
);

const AvatarDoc: React.FC = () => (
  <>
    <Usage when={['사용자 프로필을 보여 줄 때 (사진이 없으면 이름 첫 글자)']} />
    <Demo title="크기별"
      code={`
<Avatar name="kwon" />
<Avatar name="kwon" size="lg" />
<Avatar name="kwon" size="xl" />
<Avatar src={photoUrl} size="lg" />`}
    >
      <Avatar name="kwon" />
      <Avatar name="kwon" size="lg" />
      <Avatar name="kwon" size="xl" />
    </Demo>
    <Demo title="사진을 불러오지 못하면 이니셜"
      code={`<Avatar src="https://invalid.example/broken.png" name="kwon" size="lg" />`}
    >
      <Avatar src="data:image/png;base64,broken" name="kwon" size="lg" />
    </Demo>
    <PropsTable
      rows={[
        ['src', 'string', '프로필 사진 주소. 없거나 불러오지 못하면 이니셜'],
        ['name', 'string', '이니셜·마우스 올림 글자·스크린 리더 이름'],
        ['size', "'sm' | 'lg' | 'xl'", '헤더 버튼 · 프로필 메뉴 · 내 계정 설정', "'sm'"],
        ['as', "'span' | 'div'", '감싸는 태그', "'span'"],
      ]}
    />
  </>
);

const MutedDoc: React.FC = () => (
  <>
    <Usage when={['설명을 흐리게 덧붙일 때', '집계 중인 기간 옆에 "(진행 중)"을 붙일 때']} />
    <Demo title="흐린 글자·진행 중 표시"
      code={`
<Muted>흐린 보조 글자</Muted>
<span>11월<PendingTag /></span>`}
    >
      <Muted>흐린 보조 글자</Muted>
      <span>
        11월
        <PendingTag />
      </span>
    </Demo>
  </>
);

/* ───────── 글자 ───────── */
const TextDoc: React.FC = () => (
  <>
    <Usage
      when={['글자 크기·색·굵기를 토큰으로 맞출 때', '긴 이름을 한 줄(또는 n줄)에서 … 로 자를 때', '위아래 숫자를 비교하는 칸 (numeric)']}
      not={['제목 → Heading', '흐린 설명만 덧붙일 때는 Muted 도 됩니다']}
    />
    <Demo
      title="크기 · 색 · 굵기"
      code={`
<Text size="lg" weight="bold">1,284,000원</Text>
<Text tone="sub" size="xs">지난주보다</Text>
<Text tone="ok">정상</Text> <Text tone="warn">확인 필요</Text> <Text tone="err">실패</Text>`}
    >
      <div style={{ display: 'grid', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <Text size="xs">xs 0.75rem</Text>
          <Text size="sm">sm 0.875rem (본문)</Text>
          <Text size="md">md 1rem</Text>
          <Text size="lg" weight="bold">
            lg 1.125rem
          </Text>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Text tone="sub">sub 흐림</Text>
          <Text tone="acc">acc 강조</Text>
          <Text tone="ok">ok 정상</Text>
          <Text tone="warn">warn 확인 필요</Text>
          <Text tone="err">err 실패</Text>
        </div>
      </div>
    </Demo>
    <Demo
      title="말줄임"
      code={`
<Text truncate>한 줄을 넘으면 … 로 자르고, 마우스를 올리면 전체 글자가 보입니다</Text>
<Text as="p" truncate={2}>두 줄까지만 보입니다 …</Text>`}
    >
      <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '16rem' }}>
        <Text truncate>[브랜드] 2026 겨울 시즌 신상품 기획전. 아우터 · 니트 · 액세서리 모음</Text>
        <Text as="p" truncate={2} tone="sub" size="xs">
          두 줄까지만 보이고 나머지는 … 로 자릅니다. 카드 안 설명처럼 길이가 들쭉날쭉한 글을 같은 높이로 맞출 때 씁니다. 이 문장은 일부러 길게
          썼습니다.
        </Text>
      </div>
    </Demo>
    <Demo
      title="숫자 자릿수 맞춤"
      code={`<Text numeric>1,111,111</Text>`}
    >
      <div style={{ display: 'grid', gap: '0.25rem', textAlign: 'right' }}>
        <Text numeric>1,111,111</Text>
        <Text numeric>8,888,888</Text>
        <Text numeric tone="sub" size="xs">
          numeric. 1 과 8 의 너비가 같다
        </Text>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['as', "'span' | 'p' | 'div' | 'label' | 'strong' | 'em' | 'small'", '그릴 태그', "'span'"],
        ['size', "'xs' | 'sm' | 'md' | 'lg'", '글자 크기 (--fs-* 토큰). 없으면 부모를 따른다'],
        ['tone', "'default' | 'sub' | 'acc' | 'ok' | 'warn' | 'err'", '글자 색'],
        ['weight', "'regular' | 'medium' | 'bold'", '굵기 400 · 500 · 600'],
        ['align', "'left' | 'center' | 'right'", '가로 정렬'],
        ['truncate', 'boolean | number', 'true: 한 줄 말줄임 · 숫자: 그 줄 수까지. 글자면 전체를 title 로'],
        ['numeric', 'boolean', '숫자 자릿수 너비 맞춤 (tabular-nums)'],
      ]}
    />
  </>
);

const HeadingDoc: React.FC = () => (
  <>
    <Usage
      when={['화면·구역·카드 밖 묶음의 제목', '제목 아래 설명 한 줄과 오른쪽 도구를 같은 줄 규칙으로 놓을 때']}
      not={['카드 안 제목 → Card 의 title', '문서 구조와 다르게 크기만 키우려고 단계를 건너뛰지 않습니다 → size']}
    />
    <Demo title="단계별 제목"
      code={`
<Heading level={1}>판매 현황</Heading>
<Heading
  level={2}
  description="최근 7일 · 매일 오전 9시 갱신"
  actions={<Button size="sm" icon="download">내려받기</Button>}
>
  카테고리별 요약
</Heading>
<Heading level={3}>상품</Heading>
<Heading level={4}>세부 설정</Heading>`}
    >
      <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
        <Heading level={1}>판매 현황</Heading>
        <Heading
          level={2}
          description="최근 7일 · 매일 오전 9시 갱신"
          actions={
            <Button size="sm" icon="download">
              내려받기
            </Button>
          }
        >
          카테고리별 요약
        </Heading>
        <Heading level={3}>상품</Heading>
        <Heading level={4}>세부 설정</Heading>
      </div>
    </Demo>
    <Demo title="화면 머리말 (accent)"
      code={`
<Heading
  level={1}
  accent
  description="카테고리별 월간 판매 추이와 주문 내역"
  actions={<StatusBadge level="warn">데이터 대기 중</StatusBadge>}
>
  <Text tone="acc">"키보드"</Text> 검색 결과
</Heading>`}
    >
      <div style={{ width: '100%' }}>
        <Heading
          level={1}
          accent
          description="카테고리별 월간 판매 추이와 주문 내역"
          actions={<StatusBadge level="warn">데이터 대기 중</StatusBadge>}
        >
          <Text tone="acc">"키보드"</Text> 검색 결과
        </Heading>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['level', '1 | 2 | 3 | 4', '제목 단계 (h1~h4). h1 1.5rem · h2 1.25rem · h3 1rem · h4 0.875rem', '2'],
        ['size', "'sm' | 'md' | 'lg' | 'xl' | '2xl'", '보이는 크기만 바꾼다'],
        ['description', 'ReactNode', '제목 아래 흐린 설명 한 줄'],
        ['actions', 'ReactNode', '제목 줄 오른쪽 도구 (휴대폰 폭에서는 아래로 내려간다)'],
        ['accent', 'boolean', '화면 머리말 모양. 왼쪽 강조 막대 · 설명 본문 크기 · 아래 여백 1.5rem'],
      ]}
    />
  </>
);

const CodeKbdDoc: React.FC = () => (
  <>
    <Usage
      when={['글 사이에 파일 이름·변수·설정값을 적을 때 (Code)', '단축키를 알려 줄 때 (Kbd)']}
      not={['여러 줄 코드 → pre 블록']}
    />
    <Demo title="코드·단축키 글자"
      code={`
<Code>.env.local</Code> 파일에 <Code>VITE_API_URL</Code> 을 넣습니다.
<Kbd keys={['Ctrl', 'K']} /> 검색 · <Kbd>Esc</Kbd> 닫기`}
    >
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        <span>
          <Code>.env.local</Code> 파일에 <Code>VITE_API_URL</Code> 을 넣습니다.
        </span>
        <span style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span>
            <Kbd keys={['Ctrl', 'K']} /> 검색
          </span>
          <span>
            <Kbd>Esc</Kbd> 닫기
          </span>
        </span>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['Code · children', 'ReactNode', '짧은 코드·값 (고정폭 글꼴, 옅은 바탕)'],
        ['Kbd · children', 'ReactNode', '키 하나'],
        ['Kbd · keys', 'ReactNode[]', "함께 누르는 키. ['Ctrl', 'K'] → Ctrl + K"],
      ]}
    />
  </>
);

const CopyDoc: React.FC = () => (
  <>
    <Usage
      when={['주소·코드·계정 ID 처럼 그대로 옮겨 적어야 하는 값 옆', '누르면 잠깐 체크 표시와 토스트로 복사됐음을 알립니다']}
      not={['값을 바꾸는 동작 → Button']}
    />
    <Demo title="복사 버튼"
      code={`
<Code>https://example.com/report/</Code>
<CopyButton value="https://example.com/report/" />

<CopyButton value="yarn add its-ui" toast="명령어를 복사했습니다.">명령어 복사</CopyButton>`}
    >
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
          <Code>https://example.com/report/</Code>
          <CopyButton value="https://example.com/report/" aria-label="주소 복사" />
        </span>
        <span>
          <CopyButton value="yarn add its-ui" toast="명령어를 복사했습니다.">
            명령어 복사
          </CopyButton>
        </span>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['value', 'string', '복사할 글자'],
        ['children', 'ReactNode', '버튼 글자. 없으면 아이콘 버튼 (aria-label 기본 "복사")'],
        ['toast', 'ReactNode | false', '복사한 뒤 토스트 문구. false 면 체크 표시만', "'복사했습니다.'"],
        ['onCopied', '(ok: boolean) => void', '복사한 뒤 호출'],
        ['size · variant …', 'ButtonProps', 'Button 과 같다', "size 'xs'"],
      ]}
    />
  </>
);

/* ───────── 범용 컴포넌트 (2차) ───────── */
const LiveStatusDoc: React.FC = () => (
  <>
    <Usage
      when={['끝을 모르는 진행 중 상태를 글자와 함께 알릴 때 (동기화 중 · 승인 여부 자동 확인 중)']}
      not={['끝이 정해진 작업 → Progress', '버튼·칸 안에서 잠깐 기다림 → Spinner']}
    />
    <Demo
      title="글자만 · 둥근 바탕"
      code={`
<LiveStatus>동기화 중…</LiveStatus>
<LiveStatus pill>승인 여부를 자동으로 확인하고 있습니다 · 14:20 확인</LiveStatus>`}
    >
      <LiveStatus>동기화 중…</LiveStatus>
      <LiveStatus pill>승인 여부를 자동으로 확인하고 있습니다 · 14:20 확인</LiveStatus>
    </Demo>
    <PropsTable
      rows={[
        ['children', 'ReactNode', '지금 하고 있는 일'],
        ['pill', 'boolean', '흐린 둥근 바탕 (화면 가운데 홀로 놓일 때)'],
        ['role', "'status' | 'none'", '바뀌면 조용히 읽을지', "'status'"],
      ]}
    />
  </>
);

const SpinnerDoc: React.FC = () => {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1500);
  };
  return (
    <>
      <Usage
        when={['저장·전송처럼 잠깐 기다리는 버튼 → Button loading', '작은 영역 하나를 불러오는 동안']}
        not={['화면 전체 데이터를 받는 동안 → Skeleton', '끝이 있는 작업(업로드) → Progress', '새로 고침 아이콘만 돌릴 때 → Button className="is-spinning"']}
      />
      <Demo title="단독·버튼 안"
        code={`
<Spinner />
<Button variant="primary" loading={saving} onClick={save}>저장</Button>
<Button icon="download" loading>내려받기</Button>`}
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
          <Button variant="primary" loading={saving} onClick={save}>
            저장
          </Button>
          <Button icon="download" loading>
            내려받기
          </Button>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['size', "'sm' | 'md' | 'lg'", '크기 0.875 · 1 · 1.5rem', "'md'"],
          ['label', 'string | null', '스크린 리더가 읽는 글자. 옆에 글자가 있으면 null', "'불러오는 중'"],
          ['Button · loading', 'boolean', '아이콘 자리에 고리 + 누를 수 없음 + aria-busy'],
        ]}
      />
    </>
  );
};

const DeltaDoc: React.FC = () => (
  <>
    <Usage
      when={['지난 기간 대비 증감을 숫자 옆에 붙일 때', '표 안에서 증감 칸을 만들 때 (sign 으로 좁게)']}
      not={['좋고 나쁨을 색으로 알려야 할 때 → StatusBadge (Delta 의 색은 방향만 뜻합니다)']}
    />
    <Demo title="증가·감소·변화 없음"
      code={`
<Delta value={12.34} />          {/* ▲ 12.3% */}
<Delta value={-4} />             {/* ▼ 4.0% */}
<Delta value={0} />              {/* 0.0% 흐리게 */}
<Delta value={null} />           {/* – 비교 값 없음 */}
<Delta value={320} unit="건" digits={0} sign />`}
    >
      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
        <Delta value={12.34} />
        <Delta value={-4} />
        <Delta value={0} />
        <Delta value={null} />
        <Delta value={320} unit="건" digits={0} sign />
        <span>
          <Text size="lg" weight="bold" numeric>
            1,284,000원
          </Text>{' '}
          <Delta value={8.2} size="xs" title="전월 대비" />
        </span>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['value', 'number | null', '증감 값. 없으면 –'],
        ['unit', 'string', '뒤 단위', "'%'"],
        ['digits', 'number', '소수 자릿수', '1'],
        ['size', "'xs' | 'sm'", '글자 크기 (없으면 부모를 따른다)'],
        ['sign', 'boolean', '▲▼ 대신 + / − 부호'],
        ['title', 'string', '마우스를 올리면 보이는 설명 (예: 전월 대비)'],
      ]}
    />
  </>
);

const MoreDoc: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const items = Array.from({ length: 14 }, (_, i) => `항목 ${i + 1}`);
  return (
    <>
      <Usage when={['목록·표 아래에서 나머지를 펼치고 접을 때', '처음엔 상위 N개만 보이고 한 번에 펼칠 때 → ShowMoreButton']} not={['페이지를 넘길 때 → Pagination']} />
      <Demo title="더보기·나머지 펼치기"
        code={`
<MoreButton label={open ? '접기' : '더보기'} open={open} onClick={() => setOpen(!open)} />

<ShowMoreButton total={14} limit={10} noun="항목" expanded={all} onToggle={() => setAll(!all)} />`}
      >
        <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '20rem' }}>
          <div>
            <MoreButton label={open ? '접기' : '더보기'} open={open} onClick={() => setOpen(!open)} />
            {open && <Muted as="p">펼친 내용입니다.</Muted>}
          </div>
          <div>
            <Muted small>{(all ? items : items.slice(0, 10)).join(' · ')}</Muted>
            <ShowMoreButton total={items.length} limit={10} noun="항목" expanded={all} onToggle={() => setAll(!all)} />
          </div>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['MoreButton · label · open', 'string · boolean', '버튼 이름 · 펼친 상태(화살표가 위로)'],
          ['ShowMoreButton · total · limit', 'number', '전체 개수 · 처음 보이는 개수 (전체가 limit 이하면 그리지 않음)', 'limit 10'],
          ['ShowMoreButton · noun', 'string', "버튼 이름 앞 낱말. '카테고리' 면 '카테고리 더보기 (+4개 · 전체 14개)'", "없음"],
          ['expanded · onToggle', 'boolean · () => void', '펼친 상태와 바꾸는 함수'],
        ]}
      />
    </>
  );
};

const LegendDoc: React.FC = () => (
  <>
    <Usage when={['차트 아래 시리즈 색과 이름', '기준 기간 / 비교 기간 두 칸 → CompareLegend']} />
    <Demo title="범례·단위"
      code={`
<Legend unit="만원">
  <LegendItem color="--its-chart-1">검색</LegendItem>
  <LegendItem color="--its-chart-2">쇼핑</LegendItem>
  <LegendItem color="--its-chart-3">디스플레이</LegendItem>
</Legend>
<CompareLegend curLabel="11월" prevLabel="10월" unit="건" />`}
    >
      <div style={{ display: 'grid', gap: '0.5rem', width: '100%' }}>
        <Legend unit="만원">
          <LegendItem color="--its-chart-1">검색</LegendItem>
          <LegendItem color="--its-chart-2">쇼핑</LegendItem>
          <LegendItem color="--its-chart-3">디스플레이</LegendItem>
        </Legend>
        <CompareLegend curLabel="11월" prevLabel="10월" unit="건" />
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['Legend · unit', 'string', '오른쪽 끝 "단위: …"'],
        ['LegendItem · color', 'string', "CSS 변수 이름('--its-chart-1') 또는 색 값('#2d5fd1')"],
        ['LegendItem · kind', "'cur' | 'prev'", '기준 / 비교 기간 색 (color 보다 우선)'],
        ['CompareLegend · curLabel · prevLabel', 'ReactNode', '두 칸 이름. prevLabel 이 없으면 한 칸'],
      ]}
    />
  </>
);

const PickerDoc: React.FC = () => {
  const [month, setMonth] = useState('2026-11');
  const [range, setRange] = useState<DayRange | null>(null);
  return (
    <>
      <Usage
        when={['화면 전체의 기준월을 고를 때 (화살표로 한 달씩, 가운데에서 연·월 바로)', '월 대신 하루·기간으로 볼 때 → DatePicker (MonthPicker 의 trailing 에 붙이면 한 덩어리)']}
        not={['입력 양식의 생년월일처럼 글자로 받는 날짜 → TextInput type="date"']}
      />
      <Demo title="기준월 + 일·기간 선택"
        code={`
const [month, setMonth] = useState('2026-11');
const [range, setRange] = useState<DayRange | null>(null);

<MonthPicker
  value={month} min="2025-01" max="2026-11" onChange={setMonth}
  trailing={<DatePicker value={range} min="2025-01-01" max="2026-11-30" onChange={setRange} />}
/>`}
      >
        <div style={{ display: 'grid', gap: '0.5rem', minHeight: '24rem', alignContent: 'start' }}>
          <MonthPicker
            value={month}
            min="2025-01"
            max="2026-11"
            onChange={setMonth}
            trailing={<DatePicker value={range} min="2025-01-01" max="2026-11-30" onChange={setRange} />}
          />
          <Muted small>
            {range ? `기간: ${rangeLabel(range)} (${rangeDays(range)}일)` : `기준월: ${month}`}
          </Muted>
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['MonthPicker · value · min · max', "string ('YYYY-MM')", '고른 달 · 고를 수 있는 처음·끝 달'],
          ['MonthPicker · onChange', '(month: string) => void', '달을 바꿀 때'],
          ['MonthPicker · onSelectAll · allPeriod', '() => void · boolean', "연도 목록 맨 위 '전체' 와 그 상태 (화살표·월 잠금)"],
          ['MonthPicker · onSelectYearTotal · yearTotal', '(month) => void · boolean', "월 목록 맨 위 '전체'(연도 합계) 와 그 상태"],
          ['MonthPicker · trailing', 'ReactNode', '다음 달 화살표 뒤에 붙일 조작 (DatePicker 등)'],
          ['DatePicker · value', 'DayRange | null', '고른 하루·기간. 없으면 월 단위'],
          ['DatePicker · min · max', "string ('YYYY-MM-DD')", '고를 수 있는 처음·끝 날'],
          ['DatePicker · onChange', '(range: DayRange | null) => void', "[적용] 을 누르면 범위, '전체 기간' 을 적용하면 null"],
          ['DatePicker · presets', 'DatePreset[]', "왼쪽 빠른 기간 목록. 기본 전체 기간·오늘·최근 7일·최근 30일, [] 이면 숨김. { label, range: (today) => DayRange | null }, min~max 밖은 잘림"],
        ]}
      />
    </>
  );
};

/* ───────── 표 ───────── */
type Row = { name: string; imp: number; clk: number; cost: number | null };
const ROWS: Row[] = [
  { name: '무선 키보드', imp: 18240, clk: 621, cost: 30429000 },
  { name: '블루투스 스피커', imp: 9630, clk: 211, cost: 18779000 },
  { name: '데스크 램프', imp: 5410, clk: 98, cost: null },
];

const GROUPS: { name: string; tone?: 'ok' | 'err'; items: { name: string; sales: number }[] }[] = [
  { name: '디지털', items: [{ name: '무선 키보드', sales: 30429000 }, { name: '블루투스 스피커', sales: 18779000 }] },
  { name: '리빙', tone: 'ok', items: [{ name: '데스크 램프', sales: 5410000 }] },
  { name: '반품', tone: 'err', items: [] },
];

const TableDoc: React.FC = () => {
  const { sortKey, sortOrder, toggleSort } = useSort<'imp' | 'clk' | 'cost'>('imp');
  const [empty, setEmpty] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>(['디지털']);
  const toggleGroup = (name: string) => setOpenGroups((xs) => (xs.includes(name) ? xs.filter((x) => x !== name) : [...xs, name]));
  const sorted = useMemo(() => {
    const k = sortKey;
    return [...ROWS].sort((a, b) => ((a[k] ?? -1) - (b[k] ?? -1)) * (sortOrder === 'desc' ? -1 : 1));
  }, [sortKey, sortOrder]);
  return (
    <>
      <Usage
        when={['Th: 정렬 없는 머리칸 (tip 으로 설명)', 'SortableTh + useSort: 눌러서 정렬하는 머리칸', 'NumTd: 숫자 칸 (쉼표·단위, 빈 값은 –)', 'TotalRow · EmptyRow: 합계 줄 · 빈 표', 'TableFootnote: 표·차트 아래 기준·출처·단위 한 줄', 'GroupAccordionRow · GroupChildRow: 표 안에서 눌러 하위 줄을 펼치는 묶음']}
      />
      <Demo title="정렬되는 표"
        plain
        code={`
const { sortKey, sortOrder, toggleSort } = useSort<'imp' | 'clk' | 'cost'>('imp');

<Card name="kw" title="상품" tableWrap>
  <table className="its-table-hover">
    <thead>
      <tr>
        <Th>상품</Th>
        <SortableTh className="its-num" sortKey="imp" activeKey={sortKey} order={sortOrder} onSort={toggleSort}>방문</SortableTh>
        <SortableTh className="its-num" sortKey="clk" activeKey={sortKey} order={sortOrder} onSort={toggleSort}
          tip="주문|결제까지 마친 수">주문</SortableTh>
        <SortableTh className="its-num" sortKey="cost" activeKey={sortKey} order={sortOrder} onSort={toggleSort}>매출</SortableTh>
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.name}>
          <td>{r.name}</td>
          <NumTd value={r.imp} />
          <NumTd value={r.clk} />
          <NumTd value={r.cost} unit="원" />
        </tr>
      ))}
      <TotalRow>
        <NumTd value={total.imp} /> …
      </TotalRow>
    </tbody>
  </table>
</Card>`}
      >
        <Card
          name="kw"
          title="상품"
          tableWrap
          tools={
            <Button size="xs" onClick={() => setEmpty((x) => !x)}>
              {empty ? '데이터 보기' : '빈 표 보기'}
            </Button>
          }
        >
          <table className="its-table-hover" style={{ minWidth: '32rem' }}>
            <thead>
              <tr>
                <Th>상품</Th>
                <SortableTh className="its-num" sortKey="imp" activeKey={sortKey} order={sortOrder} onSort={toggleSort}>
                  방문
                </SortableTh>
                <SortableTh
                  className="its-num"
                  sortKey="clk"
                  activeKey={sortKey}
                  order={sortOrder}
                  onSort={toggleSort}
                  tip="주문|결제까지 마친 수"
                >
                  주문
                </SortableTh>
                <SortableTh className="its-num" sortKey="cost" activeKey={sortKey} order={sortOrder} onSort={toggleSort}>
                  매출
                </SortableTh>
              </tr>
            </thead>
            <tbody>
              {empty ? (
                <EmptyRow colSpan={4} message="기간 안에 팔린 상품이 없습니다." />
              ) : (
                <>
                  {sorted.map((r) => (
                    <tr key={r.name}>
                      <td>{r.name}</td>
                      <NumTd value={r.imp} />
                      <NumTd value={r.clk} />
                      <NumTd value={r.cost} unit="원" />
                    </tr>
                  ))}
                  <TotalRow>
                    <NumTd value={ROWS.reduce((s, r) => s + r.imp, 0)} />
                    <NumTd value={ROWS.reduce((s, r) => s + r.clk, 0)} />
                    <NumTd value={ROWS.reduce((s, r) => s + (r.cost ?? 0), 0)} unit="원" />
                  </TotalRow>
                </>
              )}
            </tbody>
          </table>
        </Card>
      </Demo>
      <Demo
        title="펼치는 묶음 줄"
        plain
        code={`
const [open, setOpen] = useState<string[]>(['디지털']);

<tbody>
  {groups.map((g) => (
    <React.Fragment key={g.name}>
      <GroupAccordionRow
        title={g.name}
        count={<>({g.items.length}개 상품)</>}
        open={open.includes(g.name)}
        canOpen={g.items.length > 0}
        onToggle={() => toggle(g.name)}
        toggleLabel="상품"
        tone={g.tone}            // 없으면 강조색 · 'ok' · 'warn' · 'err'
      >
        <NumTd value={sum(g.items)} unit="원" />
      </GroupAccordionRow>
      {open.includes(g.name) &&
        g.items.map((it) => (
          <GroupChildRow key={it.name} label={it.name}>
            <NumTd value={it.sales} unit="원" />
          </GroupChildRow>
        ))}
    </React.Fragment>
  ))}
</tbody>`}
      >
        <Card name="group-rows">
          <div className="its-table-wrap">
            <table className="its-table-hover" style={{ minWidth: '24rem' }}>
              <thead>
                <tr>
                  <Th>카테고리 · 상품</Th>
                  <Th className="its-num">매출</Th>
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((g) => (
                  <React.Fragment key={g.name}>
                    <GroupAccordionRow
                      title={g.name}
                      count={<>({g.items.length}개 상품)</>}
                      open={openGroups.includes(g.name)}
                      canOpen={g.items.length > 0}
                      onToggle={() => toggleGroup(g.name)}
                      toggleLabel="상품"
                      tone={g.tone}
                    >
                      <NumTd value={g.items.reduce((sum, it) => sum + it.sales, 0)} unit="원" />
                    </GroupAccordionRow>
                    {openGroups.includes(g.name) &&
                      g.items.map((it) => (
                        <GroupChildRow key={it.name} label={it.name}>
                          <NumTd value={it.sales} unit="원" />
                        </GroupChildRow>
                      ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Demo>
      <Demo
        title="표 아래 기준·출처 줄"
        plain
        code={`
{/* 가로로 넘치는 표만 스크롤 상자에 넣고, 기준·출처 줄은 그 바깥(카드 안)에 둔다 */}
<Card name="kw-src" title="상품">
  <div className="its-table-wrap">
    <table>…</table>
  </div>
  <TableFootnote
    basis="11월 1일~30일 기준"
    sources={['주문 DB', { label: '반품', text: '고객센터 반품 목록', href: 'https://example.com' }]}
    action={{ text: '원본 보기', href: 'https://example.com' }}
    unit="원"
  />
</Card>`}
      >
        <Card name="kw-src" title="상품">
          <div className="its-table-wrap">
            <table style={{ minWidth: '24rem' }}>
              <thead>
                <tr>
                  <Th>상품</Th>
                  <Th className="its-num">매출</Th>
                </tr>
              </thead>
              <tbody>
                {ROWS.slice(0, 2).map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td>
                    <NumTd value={r.cost} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TableFootnote
            basis="11월 1일~30일 기준"
            sources={['주문 DB', { label: '반품', text: '고객센터 반품 목록', href: 'https://example.com' }]}
            action={{ text: '원본 보기', href: 'https://example.com' }}
            unit="원"
          />
        </Card>
      </Demo>
      <Demo
        title="불러오는 동안"
        plain
        code={`
<tbody>
  <SkelRows rows={3} widths={['50%', '30%', '30%', '40%']} />
</tbody>`}
      >
        <Card name="kw-skel" tableWrap>
          <table>
            <tbody>
              <SkelRows rows={3} widths={['50%', '30%', '30%', '40%']} />
            </tbody>
          </table>
        </Card>
      </Demo>
      <PropsTable
        rows={[
          ['NumTd value · unit', 'number | null · string', '천 단위 쉼표 + 단위, 값 없으면 fallback(–)'],
          ['NumTd bold · children', 'boolean · ReactNode', '굵게 · 직접 만든 글자(비율 등)'],
          ['SortableTh sortKey · activeKey · order · onSort', 'useSort 반환값', '정렬 상태 연결. aria-sort 자동. 칸 안 버튼(.its-th-sort-btn)으로 Tab → Enter·Space 정렬'],
          ['Th · SortableTh tip', 'string', '"제목|설명". 앱에 TipHost 가 있어야 보인다'],
          ['useSort(initialKey, initialOrder?)', "→ { sortKey, sortOrder, toggleSort }", '같은 열 다시 누르면 방향 뒤집기, 새 열은 내림차순부터'],
          ['GroupAccordionRow title · icon · count', 'ReactNode', '첫 칸 이름 · 앞 아이콘 · 뒤 흐린 보조 글자 ("(3개 상품)")'],
          ['GroupAccordionRow open · onToggle · canOpen', 'boolean · () => void · boolean', '펼침 상태. canOpen=false 면 화살표 자리만 남기고 펼치지 않는다', 'canOpen true'],
          ['GroupAccordionRow tone · plain', "'ok' | 'warn' | 'err' · boolean", '줄 색 (없으면 강조색) · 강조 바탕 없이 이름만 굵게'],
          ['GroupAccordionRow toggleLabel', 'string', '마우스를 올리면 "클릭하여 ○○ 펼치기"', "'목록'"],
          ['GroupChildRow label', 'ReactNode', '들여 쓴 첫 칸. 나머지 칸은 children'],
          ['IconLabel · AccordionChevron', '', '첫 칸 모양만 따로 쓸 때 (아이콘 + 이름 + 보조 글자 · 펼침 화살표 variant group/tree)'],
          ['TableFootnote basis', 'string', '맨 앞 기준 문구 (진한 글자)'],
          ['TableFootnote sources', '(string | { label?, text?, href? } | ReactElement)[]', '출처 목록. 항목 사이에 · 를 넣고, href 가 있으면 새 창 링크 ("label: text")'],
          ['TableFootnote action · unit', '{ text, href } · string', '오른쪽 바로가기 링크(↗) · "단위: …"'],
          ['TableFootnote children', 'ReactNode', '출처 뒤에 덧붙일 내용. 가로 스크롤 상자(.its-table-wrap) 바깥에 두면 좁은 화면에서도 같이 밀리지 않는다'],
        ]}
      />
    </>
  );
};

export const componentEntries: DocEntry[] = [
  { id: 'app-shell', group: 'App Shell', title: 'AppShell', api: ['AppShell', 'useAppShell'], summary: '헤더·사이드바·본문으로 된 서비스 화면의 바깥 틀입니다.', Body: AppShellDoc },
  { id: 'app-header', group: 'App Shell', title: 'AppHeader', api: ['AppHeader', 'AppBrand', 'HeaderNav'], summary: '로고·화면 제목·메뉴·도구를 둔 화면 맨 위 줄입니다.', Body: AppHeaderDoc },
  { id: 'app-sidebar', group: 'App Shell', title: 'AppSidebar', api: ['AppSidebar', 'NavSection', 'NavItem'], summary: '묶음으로 나눈 왼쪽 메뉴입니다. 휴대폰에서는 서랍이 됩니다.', Body: AppSidebarDoc },
  { id: 'anchor-nav', group: 'Navigation', title: 'AnchorNav', api: ['AnchorNav'], summary: '긴 페이지 옆에 두는 "이 페이지" 목차. 지금 보는 구역을 강조합니다.', Body: AnchorNavDoc },
  { id: 'card', group: 'Layout', title: 'Card', api: ['Card'], summary: '화면의 기본 박스. 제목과 도구를 함께 둡니다.', Body: CardDoc },
  { id: 'modal', group: 'Overlay', title: 'Modal', api: ['Modal'], summary: '흐린 바탕 위 가운데에 뜨는 창입니다.', Body: ModalDoc },
  { id: 'confirm', group: 'Overlay', title: 'ConfirmDialog', api: ['ConfirmDialog'], summary: '실행하기 전에 한 번 더 묻습니다.', Body: ConfirmDoc },
  { id: 'popover', group: 'Overlay', title: 'Popover', api: ['Popover'], summary: '버튼 옆에 뜨는 작은 패널입니다.', Body: PopoverDoc },
  {
    id: 'search-dialog',
    group: 'Overlay',
    title: 'SearchDialog',
    api: ['SearchDialog', 'SearchGroup', 'SearchItem', 'useSearchHotkey', 'useRecentSearches'],
    summary: 'Ctrl+K 로 여는 빠른 검색 창. 입력하면 결과를 묶음별로 미리 보여 주고 최근 검색어를 남깁니다.',
    Body: SearchDialogDoc,
  },
  { id: 'accordion', group: 'Layout', title: 'Accordion', api: ['Accordion'], summary: '긴 내용을 접고 펼칩니다.', Body: AccordionDoc },
  { id: 'collapsible', group: 'Layout', title: 'Collapsible', api: ['Collapsible'], summary: '한 덩어리를 "자세히 보기"로 접어 둡니다.', Body: CollapsibleDoc },
  { id: 'separator', group: 'Layout', title: 'Separator', api: ['Separator'], summary: '묶음 사이를 가로·세로 줄로 나눕니다.', Body: SeparatorDoc },
  { id: 'notice', group: 'Feedback', title: 'Notice', api: ['Notice'], summary: '화면 안에 계속 보이는 결과·경고입니다.', Body: NoticeDoc },
  { id: 'toast', group: 'Feedback', title: 'Toast', api: ['showToast', 'ToastHost'], summary: '잠깐 떴다 사라지는 결과 알림입니다.', Body: ToastDoc },
  { id: 'tooltip', group: 'Overlay', title: 'Tooltip', api: ['Tooltip', 'Tip', 'TipHost'], summary: '마우스를 올리거나 포커스하면 뜨는 설명입니다.', Body: TooltipDoc },
  { id: 'empty', group: 'Feedback', title: 'EmptyState', api: ['EmptyState'], summary: '보여 줄 데이터가 없을 때 안내합니다.', Body: EmptyDoc },
  { id: 'progress', group: 'Feedback', title: 'Progress', api: ['Progress'], summary: '끝이 있는 작업의 진행 정도입니다.', Body: ProgressDoc },
  { id: 'live-status', group: 'Feedback', title: 'LiveStatus', api: ['LiveStatus'], summary: '끝을 모르는 진행 중 상태를 깜빡이는 점으로 알립니다.', Body: LiveStatusDoc },
  { id: 'spinner', group: 'Feedback', title: 'Spinner', api: ['Spinner', 'Button loading'], summary: '잠깐 기다리는 동안 돌아가는 고리입니다.', Body: SpinnerDoc },
  { id: 'skeleton', group: 'Feedback', title: 'Skeleton', api: ['SkelBar', 'SkelTable', 'SkelList', 'SkelRows', 'SkelChartCard'], summary: '불러오는 동안 실제 모양대로 보이는 회색 자리표시입니다.', Body: SkelDoc },
  { id: 'button', group: 'Buttons', title: 'Button', api: ['Button', 'ButtonLink', 'ExtLink'], summary: '동작을 실행하거나 다른 곳으로 이동합니다.', Body: ButtonDoc },
  { id: 'login-form', group: 'Forms', title: 'LoginForm', api: ['LoginForm', 'LoginError', 'LoginIcon'], summary: '아이디·비밀번호로 들어가는 로그인 폼입니다. 로그인 처리는 쓰는 쪽이 하고, 돌려준 오류를 칸 아래에 보입니다.', Body: LoginFormDoc },
  { id: 'field', group: 'Forms', title: 'Field', api: ['Field', 'TextInput', 'Textarea'], summary: '이름·도움말·오류를 한 묶음으로 보여 줍니다.', Body: FieldDoc },
  { id: 'save-bar', group: 'Forms', title: 'SaveBar', api: ['SaveBar'], summary: '고친 내용을 모아 화면 아래에서 저장합니다.', Body: SaveBarDoc },
  { id: 'checkbox', group: 'Forms', title: 'Checkbox', api: ['Checkbox'], summary: '여러 개를 함께 고릅니다.', Body: CheckboxDoc },
  { id: 'radio', group: 'Forms', title: 'RadioGroup', api: ['RadioGroup'], summary: '여럿 중 하나만 고릅니다.', Body: RadioDoc },
  { id: 'switch', group: 'Forms', title: 'Switch', api: ['Switch'], summary: '누르는 즉시 켜고 끕니다.', Body: SwitchDoc },
  { id: 'dropdown', group: 'Forms', title: 'Dropdown', api: ['Dropdown'], summary: '목록에서 값 하나를 고릅니다.', Body: DropdownDoc },
  { id: 'segmented', group: 'Forms', title: 'SegmentedControl', api: ['SegmentedControl'], summary: '짧은 선택지를 바로 바꿉니다.', Body: SegDoc },
  { id: 'tabs', group: 'Navigation', title: 'Tabs', api: ['Tabs', 'TabBar', 'TabButton'], summary: '같은 화면 안에서 내용 묶음을 바꿉니다.', Body: TabsDoc },
  { id: 'number-input', group: 'Forms', title: 'NumberInput', api: ['NumberInput'], summary: '숫자를 넣거나 − + 로 조금씩 바꿉니다.', Body: NumberInputDoc },
  { id: 'file-drop', group: 'Forms', title: 'FileDrop', api: ['FileDrop'], summary: '파일을 끌어 놓거나 눌러서 고릅니다.', Body: FileDropDoc },
  { id: 'slider', group: 'Forms', title: 'Slider', api: ['Slider'], summary: '막대를 끌어 값이나 범위를 고릅니다.', Body: SliderDoc },
  { id: 'toggle', group: 'Buttons', title: 'Toggle', api: ['Toggle'], summary: '눌러 둔 상태가 남는 켜고 끄는 버튼입니다.', Body: ToggleDoc },
  { id: 'pagination', group: 'Navigation', title: 'Pagination', api: ['Pagination'], summary: '긴 목록을 페이지로 나눠 이동합니다.', Body: PaginationDoc },
  { id: 'more', group: 'Buttons', title: 'MoreButton', api: ['MoreButton', 'ShowMoreButton'], summary: '목록 아래에서 나머지를 펼치고 접습니다.', Body: MoreDoc },
  { id: 'date-pickers', group: 'Forms', title: 'Date Pickers', api: ['MonthPicker', 'DatePicker'], summary: '기준월과 하루·기간을 고릅니다.', Body: PickerDoc },
  { id: 'action-menu', group: 'Overlay', title: 'ActionMenu', api: ['ActionMenu'], summary: '줄 끝 설정 버튼 하나에 할 일을 모읍니다.', Body: ActionMenuDoc },
  { id: 'badge', group: 'Data Display', title: 'StatusBadge', api: ['StatusBadge'], summary: '상태를 색으로 보여 줍니다.', Body: BadgeDoc },
  { id: 'chip', group: 'Data Display', title: 'Chip', api: ['Chip'], summary: '흐름도에서 항목 이름을 보여 줍니다.', Body: ChipDoc },
  { id: 'avatar', group: 'Data Display', title: 'Avatar', api: ['Avatar'], summary: '프로필 사진 동그라미입니다.', Body: AvatarDoc },
  { id: 'icon', group: 'Typography & Icons', title: 'Icon', api: ['Icon', 'icons'], summary: 'lucide 아이콘을 토큰 크기로 그리고, 자주 쓰는 아이콘은 뜻 이름 세트로 씁니다.', Body: IconDoc },
  { id: 'muted', group: 'Typography & Icons', title: 'Muted', api: ['Muted', 'PendingTag'], summary: '흐리게 덧붙이는 글자입니다.', Body: MutedDoc },
  { id: 'delta', group: 'Data Display', title: 'Delta', api: ['Delta'], summary: '증감을 ▲▼ 와 색으로 보여 줍니다.', Body: DeltaDoc },
  { id: 'legend', group: 'Charts', title: 'Legend', api: ['Legend', 'LegendItem', 'CompareLegend'], summary: '차트 아래 시리즈 색과 이름입니다.', Body: LegendDoc },
  { id: 'multi-chart', group: 'Charts', title: 'MultiChart', api: ['MultiChart'], summary: '기간별 추이를 꺾은선·그룹형 막대·원형으로 바꿔 봅니다.', Body: MultiChartDoc },
  { id: 'bar-series-chart', group: 'Charts', title: 'BarSeriesChart', api: ['BarSeriesChart', 'FINE_STEPS'], summary: '카드 안에서 한 지표의 일별·월별 추이를 막대로 보여 줍니다. 평균·최고·최저와 주말·진행 중 기간을 짚어 줍니다.', Body: BarSeriesChartDoc },
  { id: 'row-bars-chart', group: 'Charts', title: 'RowBarsChart', api: ['RowBarsChart'], summary: '표의 줄마다 계열 비중이나 크기를 막대로 비교합니다.', Body: RowBarsChartDoc },
  { id: 'rank-bars', group: 'Charts', title: 'RankBars', api: ['RankBars'], summary: '항목을 순위형 가로 막대로 늘어놓고 값·점유율·비교 기간 증감을 함께 봅니다.', Body: RankBarsDoc },
  { id: 'kpi-card', group: 'Charts', title: 'KpiCard', api: ['KpiCard', 'KpiSection', 'KpiSubValue', 'KpiDetailItems', 'KpiPlaceholder'], summary: '핵심 지표 숫자와 비교 대비 증감을 카드로 보여 줍니다.', Body: KpiCardDoc },
  { id: 'text', group: 'Typography & Icons', title: 'Text', api: ['Text'], summary: '글자 크기·색·굵기·말줄임을 토큰으로 맞춥니다.', Body: TextDoc },
  { id: 'heading', group: 'Typography & Icons', title: 'Heading', api: ['Heading'], summary: '화면·구역 제목과 설명·오른쪽 도구를 놓습니다.', Body: HeadingDoc },
  { id: 'code-kbd', group: 'Typography & Icons', title: 'Code · Kbd', api: ['Code', 'Kbd'], summary: '글 사이의 짧은 코드와 단축키 안내입니다.', Body: CodeKbdDoc },
  { id: 'copy', group: 'Buttons', title: 'CopyButton', api: ['CopyButton'], summary: '값을 클립보드에 복사합니다.', Body: CopyDoc },
  { id: 'table', group: 'Data Display', title: 'Table', api: ['Th', 'SortableTh', 'NumTd', 'TotalRow', 'EmptyRow', 'GroupAccordionRow', 'GroupChildRow', 'IconLabel', 'AccordionChevron', 'TableFootnote', 'useSort'], summary: '머리칸·정렬·숫자 칸·합계 줄·빈 표, 펼치는 묶음 줄과 표 아래 기준·출처 줄을 만듭니다.', Body: TableDoc },
];
