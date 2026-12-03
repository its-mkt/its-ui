import React, { useState } from 'react';
import { BarSeriesChart, Card, showToast } from '../src';
import { Demo, PropsTable, Usage } from './lib';

// 2026-11-03(월) ~ 11-16(일) 14일. 마지막 날이 오늘(집계 중)
const DAYS = Array.from({ length: 14 }, (_, i) => 3 + i);
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const dow = (d: number) => new Date(2026, 10, d).getDay();
const DAILY = [182, 205, 198, 221, 240, 96, 88, 214, 236, 229, 251, 262, 110, 41];
const MONTHLY: (number | null)[] = [5120, 4870, 5630, 6120, 5980, 6410, 7020, 6880, 6340, 7210, 3150, null];

export const BarSeriesChartDoc: React.FC = () => {
  const [month, setMonth] = useState<number | null>(null);
  return (
    <>
      <Usage
        when={['카드 안에서 한 지표의 일별·월별 추이를 막대로 보여 줄 때', '평균·최고·최저와 주말·진행 중 기간을 함께 짚어 줄 때']}
        not={['계열 여러 개를 견주거나 차트 종류를 바꿈 → MultiChart', '줄마다 비중·크기 비교 → RowBarsChart']}
      />
      <Demo
        title="일별 (통계 줄 · 주말 · 오늘 집계 중)"
        code={`
<Card title="일별 방문">
  <BarSeriesChart
    labels={days.map((d) => String(d))}
    subLabels={days.map((d) => WD[dow(d)])}
    titles={days.map((d) => \`11월 \${d}일 (\${WD[dow(d)]})\`)}
    values={daily}
    unit="회"
    averageLabel="일평균"
    weekend={days.flatMap((d, i) => ([0, 6].includes(dow(d)) ? [i] : []))}
    partial={[days.length - 1]}  // 오늘: 빗금, 평균·최고·최저에서 뺌
    stats
    seriesName="평일"
    aria-label="일별 방문 추이"
  />
</Card>`}
      >
        <Card title="일별 방문" style={{ width: '100%' }}>
          <BarSeriesChart
            labels={DAYS.map((d) => String(d))}
            subLabels={DAYS.map((d) => WD[dow(d)])}
            titles={DAYS.map((d) => `11월 ${d}일 (${WD[dow(d)]})`)}
            values={DAILY}
            unit="회"
            averageLabel="일평균"
            weekend={DAYS.flatMap((d, i) => ([0, 6].includes(dow(d)) ? [i] : []))}
            partial={[DAYS.length - 1]}
            stats
            seriesName="평일"
            aria-label="일별 방문 추이"
          />
        </Card>
      </Demo>
      <Demo
        title="월별 (값 없는 달 · 막대를 눌러 이동)"
        code={`
<BarSeriesChart
  labels={months}          // '1월' … '12월'
  values={monthly}         // 12월은 null (막대 없음)
  unit="회"
  averageLabel="월평균"
  partial={[10]}           // 진행 중인 11월
  stats={['sum', 'avg', 'max', 'min']}
  sumLabel="누계"
  seriesName="월 합계"
  onSelect={(i) => goToMonth(i)}  // 키보드 Enter·Space 도 됨
/>`}
      >
        <div style={{ width: '100%' }}>
          <BarSeriesChart
            labels={MONTHLY.map((_, i) => `${i + 1}월`)}
            values={MONTHLY}
            unit="회"
            averageLabel="월평균"
            partial={[10]}
            stats={['sum', 'avg', 'max', 'min']}
            sumLabel="누계"
            seriesName="월 합계"
            onSelect={(i) => {
              setMonth(i);
              showToast(`${i + 1}월로 이동합니다.`);
            }}
            aria-label="월별 방문 추이"
          />
          {month != null && <p style={{ margin: '0.5rem 0 0', fontSize: '0.75rem' }}>고른 달: {month + 1}월</p>}
        </div>
      </Demo>
      <Demo title="값이 모두 0일 때" code={`<BarSeriesChart labels={['1', '2', '3']} values={[0, 0, null]} unit="회" emptyMessage="이 기간에 방문이 없습니다." />`}>
        <div style={{ width: '100%' }}>
          <BarSeriesChart labels={['1', '2', '3']} values={[0, 0, null]} unit="회" emptyMessage="이 기간에 방문이 없습니다." />
        </div>
      </Demo>
      <PropsTable
        rows={[
          ['labels', 'string[]', '가로축 글자 (짧게)'],
          ['subLabels', 'string[]', '가로축 둘째 줄 (요일 등)'],
          ['titles', 'string[]', '툴팁·통계 줄에 쓸 긴 이름 (없으면 labels)'],
          ['values', '(number | null)[]', 'null = 값 없는 기간 (막대 없음, 평균·통계 제외)'],
          ['unit', 'string', '값 단위'],
          ['average · averageLabel', "boolean · string", '평균 점선과 그 이름', "true · '평균'"],
          ['partial', 'number[]', '진행 중 기간 (빗금, 평균·최고·최저 제외)'],
          ['weekend', 'number[]', '주말 (축 글자 --its-weekend, 막대 옅게)'],
          ['highlightMax', 'boolean', '최고값 막대·글자 강조', 'true'],
          ['stats · sumLabel', "boolean | ('sum'|'avg'|'max'|'min')[] · string", '차트 위 통계 줄 · 합계 이름', "false · '합계'"],
          ['seriesName', 'string', '범례 첫 칸 이름 (없으면 범례 없음)'],
          ['onSelect', '(index) => void', '막대 누르기 (키보드 포함, 터치는 두 번째 탭)'],
          ['emptyMessage', 'ReactNode', '값이 모두 없거나 0 일 때'],
          ['aria-label', 'string', '차트 이름 (스크린 리더)'],
        ]}
      />
    </>
  );
};
