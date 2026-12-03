import React, { useDeferredValue, useMemo, useState } from 'react';
import {
  Button,
  Icon,
  SearchDialog,
  SearchGroup,
  SearchGroupAction,
  SearchHint,
  SearchItem,
  SearchItemAction,
  SearchResults,
  useRecentSearches,
  useSearchHotkey,
} from '../src';
import type { DocEntry } from './lib';

/** ReactNode 에서 글자만 뽑는다 (summary 검색용) */
const textOf = (node: React.ReactNode): string => {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(' ');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return '';
};

/** 공백·대소문자를 무시하고 비교한다 ("action menu" → ActionMenu) */
const norm = (s: string) => s.toLowerCase().replace(/[\s_-]+/g, '');

/** 한국어로 찾는 말. 페이지 id → 흔히 부르는 이름·쓰임새 (제목이 영어라 한국어로 찾을 때 쓴다) */
const KEYWORDS: Record<string, string> = {
  'app-shell': '앱 틀 레이아웃 화면 뼈대',
  'app-header': '헤더 상단 로고 메뉴 GNB',
  'app-sidebar': '사이드바 왼쪽 메뉴 서랍 LNB',
  'anchor-nav': '목차 이 페이지 앵커',
  card: '카드 박스 상자',
  modal: '모달 창 팝업 다이얼로그 레이어',
  confirm: '확인 창 삭제 확인 경고',
  popover: '팝오버 패널 말풍선',
  accordion: '아코디언 접기 펼치기',
  separator: '구분선 줄 나누기',
  notice: '안내 알림 경고 배너 공지',
  toast: '토스트 알림 메시지 스낵바',
  tooltip: '툴팁 말풍선 설명 도움말',
  empty: '빈 화면 데이터 없음',
  progress: '진행 막대 퍼센트 로딩',
  spinner: '로딩 스피너 기다림',
  skeleton: '스켈레톤 로딩 자리표시',
  button: '버튼 링크 누르기',
  field: '입력 필드 폼 라벨 텍스트 인풋',
  checkbox: '체크박스 선택',
  radio: '라디오 하나 고르기',
  switch: '스위치 토글 켜기 끄기',
  dropdown: '드롭다운 셀렉트 선택 목록',
  segmented: '세그먼트 탭 버튼 묶음',
  tabs: '탭',
  pagination: '페이지 쪽 번호 페이지네이션',
  more: '더보기',
  'date-pickers': '날짜 달력 기간 월 선택 캘린더',
  'action-menu': '메뉴 더보기 점 세 개 컨텍스트',
  badge: '뱃지 배지 상태 태그',
  chip: '칩 태그 필터',
  avatar: '아바타 프로필 사진',
  icon: '아이콘',
  muted: '흐린 글자 보조',
  delta: '증감 변화 화살표 퍼센트',
  legend: '범례',
  'multi-chart': '차트 그래프 꺾은선 막대 원형 추이',
  'row-bars-chart': '막대 차트 비중',
  'save-bar': '저장 바 미저장 변경 되돌리기 수정 취소',
  'live-status': '진행 중 동기화 확인 중 깜빡이는 점 상태',
  'number-input': '숫자 입력 수량 스테퍼 단위 증감 플러스 마이너스',
  'file-drop': '파일 업로드 올리기 끌어다 놓기 드래그 드롭 첨부',
  'rank-bars': '순위 막대 목록 점유율 유입 경로 카테고리',
  'kpi-card': '지표 카드 숫자 KPI',
  text: '글자 텍스트 본문',
  heading: '제목 헤딩',
  'code-kbd': '코드 키보드 단축키',
  copy: '복사',
  table: '표 테이블 정렬 출처 각주 단위',
  'search-dialog': '검색 찾기 최근 검색어 단축키',
  start: '시작 설치 사용법',
  rules: '규칙 토큰 색 디자인 원칙',
  changelog: '변경 기록 버전 릴리즈',
};

/** 점수. 제목이 앞에서 맞으면 가장 위, 그다음 제목 · 컴포넌트 이름 · 한국어 이름 · 묶음 · 설명 순 */
const score = (e: DocEntry, q: string): number => {
  const title = norm(e.title);
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  if (e.api?.some((a) => norm(a).includes(q))) return 50;
  if (KEYWORDS[e.id] && norm(KEYWORDS[e.id]).includes(q)) return 40;
  if (norm(e.group).includes(q)) return 30;
  if (norm(textOf(e.summary)).includes(q)) return 20;
  return 0;
};

/** 문서 사이트 검색. 헤더 검색 버튼·Ctrl+K 로 열고, 페이지 제목·컴포넌트 이름·설명에서 찾는다 */
export const DocSearch: React.FC<{ entries: DocEntry[] }> = ({ entries }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const recents = useRecentSearches('its-ui-doc-search', 6);
  useSearchHotkey(() => setOpen(true));

  const q = norm(useDeferredValue(query.trim()));
  // 묶음별로 모은다. 묶음 순서는 가장 잘 맞은 항목 순
  const groups = useMemo(() => {
    if (!q) return [];
    const hits = entries
      .map((e) => ({ e, s: score(e, q) }))
      .filter((h) => h.s > 0)
      .sort((a, b) => b.s - a.s || a.e.title.localeCompare(b.e.title));
    const m = new Map<string, DocEntry[]>();
    hits.forEach(({ e }) => m.set(e.group, [...(m.get(e.group) ?? []), e]));
    return [...m];
  }, [entries, q]);
  const first = groups[0]?.[1][0];

  const close = () => {
    setOpen(false);
    setQuery('');
  };
  const go = (e: DocEntry) => {
    recents.add(query.trim() || e.title);
    close();
    window.location.hash = `#/${e.id}`;
  };

  return (
    <>
      <Button iconOnly icon="search" aria-label="검색" title="검색 (Ctrl+K)" onClick={() => setOpen(true)} />
      <SearchDialog
        open={open}
        onClose={close}
        query={query}
        onQueryChange={setQuery}
        onSubmit={() => first && go(first)}
        placeholder="컴포넌트 · 안내 문서 검색 (예: 버튼, Modal, 날짜)"
        aside={
          recents.items.length > 0 && (
            <SearchGroup title="최근 검색어" action={<SearchGroupAction onClick={recents.clear}>전체 삭제</SearchGroupAction>}>
              {recents.items.map((r) => (
                <SearchItem
                  key={r}
                  name={r}
                  icon={<Icon name="time" size="sm" />}
                  onSelect={() => setQuery(r)}
                  actions={
                    <SearchItemAction
                      aria-label={`최근 검색어 ${r} 삭제`}
                      title="삭제"
                      icon={<Icon name="close" size="sm" />}
                      onClick={() => recents.remove(r)}
                    />
                  }
                />
              ))}
            </SearchGroup>
          )
        }
      >
        {!q ? (
          <SearchHint>페이지 제목 · 컴포넌트 이름 · 설명에서 찾습니다. ↓ ↑ 로 고르고 Enter 로 이동합니다. 어디서든 Ctrl+K 로 열 수 있습니다.</SearchHint>
        ) : !groups.length ? (
          <SearchHint>&quot;{query.trim()}&quot; 검색 결과가 없습니다. 영어 이름(Button)이나 쓰임새(날짜, 알림)로 찾아 보세요.</SearchHint>
        ) : (
          <SearchResults>
            {groups.map(([g, list]) => (
              <SearchGroup key={g} title={g} count={list.length}>
                {list.map((e) => (
                  <SearchItem key={e.id} name={e.title} meta={textOf(e.summary)} onSelect={() => go(e)} />
                ))}
              </SearchGroup>
            ))}
          </SearchResults>
        )}
      </SearchDialog>
    </>
  );
};
