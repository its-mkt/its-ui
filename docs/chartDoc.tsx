import React from 'react';
import {
  KpiCard,
  KpiDetailItems,
  KpiPlaceholder,
  KpiSection,
  KpiSubValue,
  MultiChart,
  RowBarsChart,
  type ChartSeries,
  type RowBarsRow,
  type RowBarsSeries,
} from '../src';
import { Demo, PropsTable, Usage } from './lib';

const MONTHS = ['6월', '7월', '8월', '9월', '10월', '11월'];
const SERIES: ChartSeries[] = [
  { k: '검색', c: '--its-chart-1', v: [420, 465, 510, 488, 530, 312] },
  { k: '쇼핑', c: '--its-chart-2', v: [260, 240, 298, 320, 355, 201] },
  { k: '디스플레이', c: '--its-chart-3', v: [120, 150, 132, 160, 148, 95] },
];

export const MultiChartDoc: React.FC = () => (
  <>
    <Usage
      when={['기간별 추이를 계열 여러 개로 비교할 때 (꺾은선 · 그룹형 막대 · 기간 합계 구성비를 버튼으로 바꿈)', '계열마다 평균 점선과 기간별 툴팁이 필요할 때']}
      not={['줄마다 단위가 다른 지표를 나란히 비교 → RowBarsChart', '숫자 하나와 증감만 → KpiCard']}
    />
    <Demo
      title="월별 추이 (마지막 달 진행 중)"
      plain
      code={`
const series: ChartSeries[] = [
  { k: '검색', c: '--its-chart-1', v: [420, 465, 510, 488, 530, 312] },
  { k: '쇼핑', c: '--its-chart-2', v: [260, 240, 298, 320, 355, 201] },
  { k: '디스플레이', c: '--its-chart-3', v: [120, 150, 132, 160, 148, 95] },
];

<MultiChart
  id="trend" title="월별 광고비" unit="만원"
  labels={['6월', '7월', '8월', '9월', '10월', '11월']}
  series={series}
  partialLast   // 11월은 진행 중 — 평균 점선 계산에서 뺀다
/>
<TipHost />    // 기간 칸 툴팁이 이 자리를 쓴다 (앱에 한 번)`}
    >
      <MultiChart id="doc-trend" title="월별 광고비" unit="만원" labels={MONTHS} series={SERIES} partialLast />
    </Demo>
    <Demo title="데이터 없음" plain code={`<MultiChart id="empty" title="월별 광고비" unit="만원" labels={[]} series={[]} />`}>
      <MultiChart id="doc-empty" title="월별 광고비" unit="만원" labels={[]} series={[]} />
    </Demo>
    <PropsTable
      rows={[
        ['id', 'string', '카드 클래스 its-card-chart-{id} · 차트 칸 id'],
        ['title', 'ReactNode', '카드 제목'],
        ['labels', 'string[]', '가로축 이름 (기간 등)'],
        ['series', 'ChartSeries[]', '계열 — { k: 이름, c: 색 토큰 이름, v: labels 순서의 값 }'],
        ['unit', 'string', '툴팁 값 뒤 · 범례 오른쪽 "단위: …"'],
        ['defaultType', "'line' | 'grouped' | 'donut'", '처음 보여 줄 종류', "'line'"],
        ['tools', 'ReactNode', '제목 오른쪽, 종류 버튼 앞 도구 (구분선으로 나뉜다)'],
        ['partialLast', 'boolean', '마지막 기간이 진행 중이면 평균 점선 계산에서 뺀다', 'false'],
        ['emptyMessage', 'string', '데이터가 없을 때 문구', "'표시할 데이터가 없습니다.'"],
      ]}
    />
  </>
);

const DEVICE_SERIES: RowBarsSeries[] = [
  { key: 'pc', label: 'PC', color: '--its-chart-1' },
  { key: 'mo', label: '모바일', color: '--its-chart-2' },
];
const DEVICE_ROWS: RowBarsRow[] = [
  { key: 'visit', label: '방문', values: { pc: 3820, mo: 9140 }, sub: '합계 12,960' },
  { key: 'click', label: '클릭', values: { pc: 1210, mo: 2675 }, sub: '합계 3,885' },
  { key: 'cost', label: '광고비', values: { pc: 4_200_000, mo: 6_150_000 }, format: (v) => `${Math.round(v / 10000).toLocaleString('ko-KR')}만원` },
  { key: 'ctr', label: '클릭률', values: { pc: 3.2, mo: 2.9 }, format: (v) => `${v.toFixed(1)}%` },
];

export const RowBarsChartDoc: React.FC = () => (
  <>
    <Usage
      when={['표 한 줄 한 줄을 막대로 옮겨 계열 비중(share)이나 크기(compare)를 비교할 때', '건수·원·% 처럼 단위가 다른 지표를 한 그림에 둘 때 — 줄마다 따로 비교한다']}
      not={['기간 흐름 → MultiChart']}
    />
    <Demo
      title="비중 (share)"
      code={`
<RowBarsChart
  mode="share"
  series={[{ key: 'pc', label: 'PC', color: '--its-chart-1' }, { key: 'mo', label: '모바일', color: '--its-chart-2' }]}
  rows={[
    { key: 'visit', label: '방문', values: { pc: 3820, mo: 9140 }, sub: '합계 12,960' },
    { key: 'click', label: '클릭', values: { pc: 1210, mo: 2675 }, sub: '합계 3,885' },
  ]}
/>`}
    >
      <div style={{ width: '100%' }}>
        <RowBarsChart mode="share" series={DEVICE_SERIES} rows={DEVICE_ROWS.slice(0, 2)} />
      </div>
    </Demo>
    <Demo
      title="크기 비교 (compare) — 단위가 다른 줄"
      code={`
<RowBarsChart
  mode="compare"
  series={series}
  rows={[
    { key: 'cost', label: '광고비', values: { pc: 4200000, mo: 6150000 }, format: (v) => \`\${Math.round(v / 10000)}만원\` },
    { key: 'ctr', label: '클릭률', values: { pc: 3.2, mo: 2.9 }, format: (v) => \`\${v.toFixed(1)}%\` },
  ]}
/>`}
    >
      <div style={{ width: '100%' }}>
        <RowBarsChart mode="compare" series={DEVICE_SERIES} rows={DEVICE_ROWS} />
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['mode', "'share' | 'compare'", 'share: 줄마다 100% 누적 막대 · compare: 계열별 막대를 그 줄의 가장 큰 값에 맞춰'],
        ['series', 'RowBarsSeries[]', '{ key, label, color(색 토큰 이름) } — 범례·막대 순서'],
        ['rows', 'RowBarsRow[]', '{ key, label, values: { 계열 key: 값 | null }, format?, sub? }'],
        ['unit', 'string', '범례 오른쪽 "단위: …"'],
        ['valuesHidden', 'boolean', '값은 숨기고 비중만 (미리보기 등)', 'false'],
        ['emptyMessage', 'string', '그릴 값이 없을 때 문구', "'표시할 데이터가 없습니다.'"],
      ]}
    />
  </>
);

export const KpiCardDoc: React.FC = () => (
  <>
    <Usage
      when={['화면 맨 위 핵심 지표 몇 개를 숫자와 비교 대비 증감으로 보여 줄 때', '누르면 자세한 화면으로 가는 요약 카드 → href']}
      not={['표 안 칸의 증감 → Delta', '설명 글이 긴 상자 → Card']}
    />
    <Demo
      title="증감 · 보조 줄 · 링크"
      code={`
<KpiSection>
  <KpiCard label="광고비" value="1,035만원" cur={1035} prev={958} cmpLabel="전월 대비" />
  <KpiCard label="클릭" value="3,885" cur={3885} prev={4120} cmpLabel="전월 대비"
    detail={<KpiDetailItems items={[['PC', 1210], ['모바일', 2675]]} />} />
  <KpiCard label="클릭률" value="3.0%" cur={3.0} prev={3.0} cmpLabel="전월 대비" deltaUnit="pp" />
  <KpiCard label="견적" value={<KpiSubValue main="48건" sub="/3건" />} sub="판매 전환 6.3%"
    href="#/table" tip="견적 화면에서 자세히 보기|월별 견적을 담당자별로 봅니다." />
</KpiSection>`}
    >
      <div style={{ width: '100%' }}>
        <KpiSection>
          <KpiCard label="광고비" value="1,035만원" cur={1035} prev={958} cmpLabel="전월 대비" />
          <KpiCard
            label="클릭"
            value="3,885"
            cur={3885}
            prev={4120}
            cmpLabel="전월 대비"
            detail={<KpiDetailItems items={[['PC', 1210], ['모바일', 2675]]} />}
          />
          <KpiCard label="클릭률" value="3.0%" cur={3.0} prev={3.0} cmpLabel="전월 대비" deltaUnit="pp" />
          <KpiCard
            label="견적"
            value={<KpiSubValue main="48건" sub="/3건" />}
            sub="판매 전환 6.3%"
            href="#/table"
            tip="견적 화면에서 자세히 보기|월별 견적을 담당자별로 봅니다."
          />
        </KpiSection>
      </div>
    </Demo>
    <Demo title="비교 값 없음 · 데이터 없음" code={`<KpiCard label="전환" value="12건" cur={12} prev={null} cmpLabel="전월 대비" />\n<KpiPlaceholder label="매출" message="연동 전입니다." />`}>
      <div style={{ width: '100%' }}>
        <KpiSection>
          <KpiCard label="전환" value="12건" cur={12} prev={null} cmpLabel="전월 대비" />
          <KpiPlaceholder label="매출" message="연동 전입니다." />
        </KpiSection>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['label · value', 'ReactNode', '지표 이름 · 큰 값 (보조 값은 KpiSubValue)'],
        ['cur · prev', 'number | null', '증감을 낼 지금 값 · 비교 값'],
        ['cmpLabel', 'string', '비교 대상 이름 — 주면 증감 줄, 낼 수 없으면 "– … 값 없음"'],
        ['deltaUnit', "'pct' | 'pp'", 'pct: 비율 변화 · pp: 이미 % 인 값의 차이', "'pct'"],
        ['sub', 'ReactNode', '증감 줄 대신 쓰는 보조 줄 (cmpLabel 이 없을 때)'],
        ['detail', 'ReactNode', '카드 아래 보조 줄 — 여러 값은 KpiDetailItems'],
        ['href · onClick', 'string · handler', '주면 카드 전체가 링크 (오른쪽 위 ↗)'],
        ['tip', 'string', '링크 카드 설명 "제목|설명" (TipHost)'],
        ['KpiSection', '—', '카드 묶음 — 폭에 맞춰 여러 열, 4장이면 4열·2열'],
        ['KpiPlaceholder · label · value · message', 'ReactNode', '데이터가 없을 때 자리 카드'],
      ]}
    />
  </>
);
