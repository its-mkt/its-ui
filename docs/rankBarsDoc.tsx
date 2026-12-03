import React, { useState } from 'react';
import { Card, RankBars, SegmentedControl, showToast, type RankBarsItem } from '../src';
import { Demo, PropsTable, Usage } from './lib';

// 예시 데이터 (실제 서비스 데이터 아님)
const SHARE: RankBarsItem[] = [
  { key: '검색', value: 42.6, prev: 39.1, color: 'var(--its-chart-1)', sub: '(1,204건)', prevSub: '(1,050건)' },
  { key: 'SNS', value: 24.3, prev: 27.8, color: 'var(--its-chart-2)', sub: '(687건)', prevSub: '(746건)' },
  { key: '직접 방문', value: 18.9, prev: 18.2, color: 'var(--its-chart-3)', sub: '(534건)', prevSub: '(489건)' },
  { key: '이메일', value: 9.1, prev: 10.4, color: 'var(--its-chart-4)', sub: '(257건)', prevSub: '(279건)' },
  { key: '기타', value: 5.1, prev: 4.5, color: 'var(--its-chart-5)', sub: '(144건)', prevSub: '(121건)' },
];

const SALES: (RankBarsItem & { orders: number })[] = [
  { key: '디지털', value: 4920, prev: 4310, orders: 312 },
  { key: '리빙', value: 2140, prev: 2380, orders: 158 },
  { key: '패션', value: 1870, prev: 1520, orders: 201 },
  { key: '식품', value: 960, prev: 0, orders: 87 },
];

const pct = (v: number) => `${v.toFixed(1)}%`;
const share = (v: number | null | undefined, cur: number) => (v == null ? null : Math.round((cur - v) * 10) / 10);

export const RankBarsDoc: React.FC = () => {
  const [mode, setMode] = useState<'one' | 'cmp'>('one');
  return (
    <>
      <Usage
        when={['항목이 많아 도넛·누적 막대보다 순위와 값이 잘 읽혀야 할 때 (유입 경로·카테고리 매출)', '이번 기간과 비교 기간을 길이로 바로 견줄 때 (compare)']}
        not={['한 줄 안의 계열 비중·크기 비교 → RowBarsChart', '기간별 추이 → MultiChart · BarSeriesChart']}
      />
      <Demo
        title="점유율 (색 점 · 이름 누르기)"
        code={`
<RankBars
  items={[{ key: '검색', value: 42.6, prev: 39.1, color: 'var(--its-chart-1)', sub: '(1,204건)' }, …]}
  compare={mode === 'cmp'}
  curLabel="11월"
  prevLabel="10월"
  nameLabel="유입 경로"
  barLabel="점유율"
  format={(v) => \`\${v.toFixed(1)}%\`}
  max={100}
  delta={(it) => it.value - (it.prev ?? 0)}
  deltaUnit="%p"
  // 비교 모드는 증감 열만, 아니면 건수 · 점유율 열
  columns={mode === 'cmp' ? [] : [
    { label: '건수', width: '3.5rem', render: (it) => it.sub?.slice(1, -1) },
    { label: '점유율', render: (it) => pct(it.value), strong: true },
  ]}
  dots
  onSelect={(key) => openSearch(key)}
/>`}
      >
        <Card name="rank-share" title="유입 경로" tools={
          <SegmentedControl
            size="sm"
            aria-label="보기"
            value={mode}
            onChange={(v) => setMode(v as 'one' | 'cmp')}
            options={[{ value: 'one', label: '이번 달' }, { value: 'cmp', label: '전월 비교' }]}
          />
        } style={{ width: '100%' }}>
          <RankBars
            items={SHARE}
            compare={mode === 'cmp'}
            curLabel="11월"
            prevLabel="10월"
            nameLabel="유입 경로"
            barLabel="점유율"
            format={pct}
            max={100}
            delta={(it) => share(it.prev, it.value)}
            deltaUnit="%p"
            columns={
              mode === 'cmp'
                ? []
                : [
                    { label: '건수', width: '3.5rem', render: (it) => it.sub?.slice(1, -1) },
                    { label: '점유율', render: (it) => pct(it.value), strong: true },
                  ]
            }
            dots
            onSelect={(key) => showToast(`${key} 선택`)}
          />
        </Card>
      </Demo>
      <Demo
        title="비교 막대 색 따로 · 오른쪽 열 덧붙이기"
        code={`
<RankBars
  items={[{ key: '디지털', value: 4920, prev: 4310 }, …]}
  compare
  curLabel="11월"
  prevLabel="10월"
  nameLabel="카테고리"
  barLabel="매출(만원)"
  prevColor="var(--its-bar2)"
  columns={[{ label: '주문', width: '3rem', render: (it) => \`\${orders[it.key]}건\` }]}
/>`}
      >
        <Card name="rank-sales" title="카테고리별 매출" style={{ width: '100%' }}>
          <RankBars
            items={SALES}
            compare
            curLabel="11월"
            prevLabel="10월"
            nameLabel="카테고리"
            barLabel="매출(만원)"
            prevColor="var(--its-bar2)"
            columns={[{ label: '주문', width: '3rem', render: (it) => `${SALES.find((s) => s.key === it.key)?.orders ?? 0}건` }]}
          />
        </Card>
      </Demo>
      <PropsTable
        rows={[
          ['items', 'RankBarsItem[]', '{ key, value, prev?, color?, sub?, prevSub? }. 보일 순서대로. 값이 0 인 줄은 숨긴다'],
          ['compare', 'boolean', '굵은 막대(기준) 아래 얇은 막대(비교) + 증감 열. 막대 끝에 값 글자'],
          ['curLabel · prevLabel', 'string', '툴팁 제목에 붙는 기간 이름', "prevLabel '비교 기간'"],
          ['nameLabel · barLabel', 'string', '이름 열 · 막대 열 머리글', "'이름' · '값'"],
          ['format', '(v: number) => string', '값 글자', '천 단위 쉼표'],
          ['max', 'number', '비교 모드가 아닐 때 막대 100% 가 되는 값 (점유율이면 100)', '가장 큰 값'],
          ['delta · deltaUnit', '(item) => number | null · string', '증감 계산 · 단위 (점유율 차이면 %p)', '증감률 · %'],
          ['columns', '{ label, width?, render, strong? }[]', '오른쪽 값 열. 비교 모드가 아니면 기본으로 값 한 칸'],
          ['prevColor', 'string', '비교 막대 색. 없으면 기준 막대 색을 옅게'],
          ['dots · colorTop', 'boolean · number', '이름 앞 색 점 · 이 순위까지만 색, 나머지 회색'],
          ['onSelect · selectTitle', '(key) => void · (key) => string', '이름을 버튼으로 (검색 결과로 이동 등)'],
          ['emptyMessage', 'ReactNode', '줄이 없을 때', "'표시할 데이터가 없습니다.'"],
        ]}
      />
    </>
  );
};
