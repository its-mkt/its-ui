import React, { useMemo, useState } from 'react';
import {
  Button,
  Dropdown,
  Icon,
  SearchDialog,
  SearchGroup,
  SearchGroupAction,
  SearchHint,
  SearchItem,
  SearchItemAction,
  SearchMore,
  SearchResults,
  SearchSummary,
  SegmentedControl,
  showToast,
  useRecentSearches,
} from '../src';
import { Demo, PropsTable, Usage } from './lib';

// 예시 데이터 — 화면에서 찾는 것들 (실제 서비스 데이터 아님)
const PRODUCTS = [
  { name: '무선 키보드', cat: '컴퓨터', price: 49000 },
  { name: '무선 마우스', cat: '컴퓨터', price: 29000 },
  { name: '모니터 받침대', cat: '컴퓨터', price: 35000 },
  { name: '블루투스 스피커', cat: '음향', price: 89000 },
  { name: '노이즈 캔슬링 헤드폰', cat: '음향', price: 259000 },
  { name: '데스크 램프', cat: '생활', price: 42000 },
  { name: '무선 충전기', cat: '생활', price: 31000 },
];
const ORDERS = [
  { id: 'A-1024', name: '무선 키보드 외 1건', date: '2026-11-28' },
  { id: 'A-1031', name: '블루투스 스피커', date: '2026-11-30' },
  { id: 'A-1040', name: '무선 충전기', date: '2026-12-01' },
];
const PREVIEW = 3;
const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 미리보기 — 입력하면 묶음별로 3개까지 보여 주고, Enter 로 결과 화면에 간다 */
const SearchDemo: React.FC<{ full?: boolean }> = ({ full }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const recents = useRecentSearches(full ? 'its-ui-demo-search' : 'its-ui-demo-search-basic');
  const favorites = useRecentSearches('its-ui-demo-search-fav');
  const [scopeKind, setScopeKind] = useState<'cat' | 'price'>('cat');
  const [cat, setCat] = useState('');

  const q = query.trim().toLowerCase();
  const products = useMemo(() => (q ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.cat.includes(q)) : []), [q]);
  const orders = useMemo(() => (q ? ORDERS.filter((o) => o.name.toLowerCase().includes(q) || o.id.toLowerCase().includes(q)) : []), [q]);
  const empty = !!q && !products.length && !orders.length;

  const submit = (text: string) => {
    recents.add(text);
    setOpen(false);
    setQuery('');
    showToast(`"${text}" 결과 화면으로 이동`);
  };
  const isFav = (r: string) => favorites.items.some((f) => f.toLowerCase() === r.toLowerCase());
  const star = (r: string) => (
    <SearchItemAction
      on={isFav(r)}
      aria-label={isFav(r) ? `즐겨찾기에서 ${r} 빼기` : `즐겨찾기에 ${r} 추가`}
      title={isFav(r) ? '즐겨찾기 해제' : '즐겨찾기'}
      icon={<Icon name="favorite" size="sm" />}
      onClick={() => (isFav(r) ? favorites.remove(r) : favorites.add(r))}
    />
  );
  const shownRecents = full ? recents.items.filter((r) => !isFav(r)) : recents.items;
  const hasHistory = (full && favorites.items.length > 0) || shownRecents.length > 0;

  return (
    <>
      <Button icon="search" onClick={() => setOpen(true)}>
        {full ? '검색 (전체 기능)' : '검색 열기'}
      </Button>
      <SearchDialog
        open={open}
        onClose={() => setOpen(false)}
        query={query}
        onQueryChange={setQuery}
        onSubmit={submit}
        placeholder="제품, 분류, 주문번호 검색"
        scope={
          full && (
            <>
              <SegmentedControl
                size="sm"
                value={scopeKind}
                onChange={setScopeKind}
                options={[
                  { value: 'cat', label: '분류' },
                  { value: 'price', label: '가격대' },
                ]}
              />
              <Dropdown
                aria-label={scopeKind === 'cat' ? '분류' : '가격대'}
                value={cat}
                onChange={setCat}
                options={
                  scopeKind === 'cat'
                    ? [{ value: '', label: '분류 전체' }, { value: '컴퓨터', label: '컴퓨터' }, { value: '음향', label: '음향' }, { value: '생활', label: '생활' }]
                    : [{ value: '', label: '가격 전체' }, { value: '~5만', label: '5만원 이하' }, { value: '5만~', label: '5만원 초과' }]
                }
              />
              <Button size="sm" variant="primary" disabled={!cat} onClick={() => submit(cat)}>
                검색
              </Button>
            </>
          )
        }
        aside={
          hasHistory && (
            <>
              {full && favorites.items.length > 0 && (
                <SearchGroup title="즐겨찾기">
                  {favorites.items.map((r) => (
                    <SearchItem key={r} name={r} icon={<Icon name="search" size="sm" />} onSelect={() => submit(r)} actions={star(r)} />
                  ))}
                </SearchGroup>
              )}
              {shownRecents.length > 0 && (
                <SearchGroup title="최근 검색어" action={<SearchGroupAction onClick={recents.clear}>전체 삭제</SearchGroupAction>}>
                  {shownRecents.map((r) => (
                    <SearchItem
                      key={r}
                      name={r}
                      icon={<Icon name="time" size="sm" />}
                      onSelect={() => submit(r)}
                      actions={
                        <>
                          {full && star(r)}
                          <SearchItemAction
                            aria-label={`최근 검색어 ${r} 삭제`}
                            title="삭제"
                            icon={<Icon name="close" size="sm" />}
                            onClick={() => recents.remove(r)}
                          />
                        </>
                      }
                    />
                  ))}
                </SearchGroup>
              )}
            </>
          )
        }
        footer={q && !empty && <SearchMore onClick={() => submit(query.trim())}>Enter로 전체 결과 보기</SearchMore>}
      >
        {!q ? (
          <SearchHint>제품 이름·분류·주문번호로 찾습니다. 예: 무선, 음향, A-1031</SearchHint>
        ) : empty ? (
          <SearchHint>&quot;{query.trim()}&quot; 검색 결과가 없습니다.</SearchHint>
        ) : (
          <>
            {full && (
              <SearchSummary>
                제품 <b>{products.length}개</b> · 주문 <b>{orders.length}건</b>
              </SearchSummary>
            )}
            <SearchResults>
              {products.length > 0 && (
                <SearchGroup title="제품" count={products.length}>
                  {products.slice(0, PREVIEW).map((p) => (
                    <SearchItem key={p.name} name={p.name} meta={won(p.price)} onSelect={() => submit(p.name)} />
                  ))}
                </SearchGroup>
              )}
              {orders.length > 0 && (
                <SearchGroup title="주문" count={orders.length}>
                  {orders.slice(0, PREVIEW).map((o) => (
                    <SearchItem key={o.id} name={`${o.id} · ${o.name}`} meta={o.date} onSelect={() => submit(o.id)} />
                  ))}
                </SearchGroup>
              )}
            </SearchResults>
          </>
        )}
      </SearchDialog>
    </>
  );
};

export const SearchDialogDoc: React.FC = () => (
  <>
    <Usage
      when={[
        '화면 어디서든 빠르게 찾아 들어가는 검색 — 헤더 검색 버튼과 Ctrl+K 로 연다',
        '입력하는 동안 결과를 묶음별로 몇 개씩 미리 보여 주고, Enter 로 결과 화면에 갈 때',
      ]}
      not={[
        '표·목록 안에서 거르는 칸은 TextInput(type="search")을 화면에 바로 둔다',
        '정해진 값 중 하나를 고르는 것은 Dropdown',
      ]}
    />
    <Demo
      title="기본"
      code={`
const [open, setOpen] = useState(false);
const [query, setQuery] = useState('');
const recents = useRecentSearches('my-app-search');   // 최근 검색어 (localStorage)
useSearchHotkey(() => setOpen(true));                  // Ctrl·⌘ + K

<Button iconOnly icon="search" aria-label="검색" title="검색 (Ctrl+K)" onClick={() => setOpen(true)} />
<SearchDialog
  open={open}
  onClose={() => setOpen(false)}
  query={query}
  onQueryChange={setQuery}
  onSubmit={(q) => { recents.add(q); goToResults(q); }}
  placeholder="제품, 분류, 주문번호 검색"
  aside={recents.items.length > 0 && (
    <SearchGroup title="최근 검색어" action={<SearchGroupAction onClick={recents.clear}>전체 삭제</SearchGroupAction>}>
      {recents.items.map((r) => (
        <SearchItem key={r} name={r} icon={<Icon name="time" size="sm" />} onSelect={() => goToResults(r)}
          actions={<SearchItemAction aria-label={\`최근 검색어 \${r} 삭제\`} icon={<Icon name="close" size="sm" />} onClick={() => recents.remove(r)} />} />
      ))}
    </SearchGroup>
  )}
>
  {!query ? <SearchHint>제품 이름·분류·주문번호로 찾습니다.</SearchHint> : (
    <SearchResults>
      <SearchGroup title="제품" count={products.length}>
        {products.slice(0, 3).map((p) => <SearchItem key={p.id} name={p.name} meta={won(p.price)} onSelect={() => open(p)} />)}
      </SearchGroup>
    </SearchResults>
  )}
</SearchDialog>`}
    >
      <SearchDemo />
    </Demo>
    <Demo
      title="단계 선택 · 요약 · 즐겨찾기"
      code={`
<SearchDialog
  …
  scope={<>                                  // 글자 대신 목록에서 골라 찾기
    <SegmentedControl size="sm" … />
    <Dropdown … />
    <Button size="sm" variant="primary">검색</Button>
  </>}
  footer={query && <SearchMore onClick={submit}>Enter로 전체 결과 보기</SearchMore>}
>
  <SearchSummary>제품 <b>3개</b> · 주문 <b>1건</b></SearchSummary>
  <SearchResults>…</SearchResults>
</SearchDialog>

// 즐겨찾기 별 — on 이면 채워지고 aria-pressed 로 알린다
<SearchItemAction on={isFav} aria-label="즐겨찾기" icon={<Icon name="favorite" size="sm" />} onClick={toggle} />`}
    >
      <SearchDemo full />
    </Demo>
    <PropsTable
      rows={[
        ['open', 'boolean', '열려 있는지'],
        ['onClose', '() => void', '바탕·닫기 버튼·Esc 로 닫을 때'],
        ['query / onQueryChange', 'string / (q) => void', '입력한 검색어'],
        ['onSubmit', '(q: string) => void', 'Enter — 앞뒤 공백을 뺀 검색어 (비어 있으면 부르지 않음)'],
        ['placeholder', 'string', '입력칸 안내 글', "'검색'"],
        ['scope', 'ReactNode', '입력칸 아래 단계 선택 줄 (SegmentedControl · Dropdown · Button)'],
        ['aside', 'ReactNode', '오른쪽 칸 — 즐겨찾기·최근 검색어. 있으면 창이 56rem 으로 넓어진다 (휴대폰은 아래로)'],
        ['footer', 'ReactNode', '맨 아래 줄 — SearchMore'],
        ['label', 'string', '창 이름 (스크린 리더)', "'검색'"],
        ['SearchGroup', 'title · count · action', '결과·최근 검색어 묶음. action 은 SearchGroupAction("전체 삭제")'],
        ['SearchItem', 'name · meta · icon · onSelect · actions', '결과 한 줄. ↓ ↑ 로 오가고 Enter 로 고른다. actions 는 SearchItemAction'],
        ['SearchItemAction', 'icon · aria-label · on', '줄 오른쪽 작은 버튼 — 즐겨찾기 별(on)·삭제'],
        ['useSearchHotkey', '(open, enabled?) => void', 'Ctrl·⌘ + K — 한글 입력 상태에서도 된다 (키 위치 KeyK)'],
        ['useRecentSearches', '(key, max = 8) => { items, add, remove, clear }', '최근 검색어 — localStorage. 대소문자만 다른 검색어는 하나로'],
      ]}
    />
  </>
);
