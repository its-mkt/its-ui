import React from 'react';
import { cx } from '../utils/cx';
import { fmt } from '../utils/format';
import { icons } from './Icon';
import { Muted } from './Muted';

type Direction = 'up' | 'down' | 'flat';

export interface KpiCardProps {
  /** 지표 이름 */
  label: React.ReactNode;
  /** 큰 값 — 글자, 또는 보조 값을 흐리게 덧붙일 때는 KpiSubValue */
  value: React.ReactNode;
  /** 증감을 낼 지금 값 — prev 와 함께 주면 cmpLabel 줄에 ▲▼ 증감이 붙는다 */
  cur?: number | null;
  /** 증감을 낼 비교 값 */
  prev?: number | null;
  /** 비교 대상 이름 ("전월 대비") — 주면 증감 줄을 그린다. 증감을 낼 수 없으면 "– {cmpLabel} 값 없음" */
  cmpLabel?: string;
  /** 증감 줄 대신 쓰는 보조 줄 (cmpLabel 이 없을 때) */
  sub?: React.ReactNode;
  /** 카드 아래 보조 줄 (cmpLabel·sub 와 별개로 항상 표시) — 여러 값은 KpiDetailItems */
  detail?: React.ReactNode;
  /** 증감 표시 방식 — 'pct'(기본): 비율 변화 ▲12.3% · 'pp': 점유율처럼 이미 % 인 값의 차이 ▲4.5% */
  deltaUnit?: 'pct' | 'pp';
  /** 주면 카드 전체가 이 주소로 가는 링크가 된다 (오른쪽 위 ↗) */
  href?: string;
  /** 링크 카드를 눌렀을 때 — 화면 안 이동은 여기서 preventDefault 후 처리 */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /** 링크 카드에 마우스를 올리면 보일 설명 — "제목|설명" (TipHost) */
  tip?: string;
  className?: string;
}

/** 증감 — 색은 지표의 좋고 나쁨이 아니라 방향만 따른다 (▲ 빨강 · ▼ 파랑). 비용 지표도 반전하지 않는다 */
const kpiDelta = (a: number, b: number, unit: 'pct' | 'pp'): { dir: Direction; txt: string } | null => {
  let d: number;
  if (unit === 'pp') d = Math.round((a - b) * 10) / 10;
  else {
    if (!b) return null;
    d = Math.round(((a - b) / b) * 1000) / 10;
  }
  const dir: Direction = d === 0 ? 'flat' : d > 0 ? 'up' : 'down';
  return { dir, txt: `${d === 0 ? '–' : d > 0 ? '▲' : '▼'} ${Math.abs(d)}%` };
};

/**
 * 지표 카드 — 이름 · 큰 값 · 비교 대비 증감(또는 보조 줄) · 아래 보조 줄.
 * 증감 방향에 따라 카드 바탕·테두리가 옅은 빨강(▲)·파랑(▼)·회색(변화 없음·값 없음)으로 물든다. 여러 장은 KpiSection 으로 묶는다
 */
export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  cur,
  prev,
  cmpLabel,
  sub,
  detail,
  deltaUnit = 'pct',
  href,
  onClick,
  tip,
  className,
}) => {
  const p = cur != null && prev != null ? kpiDelta(cur, prev, deltaUnit) : null;
  const dir: Direction | null = cmpLabel ? (p ? p.dir : 'flat') : null;

  const body = (
    <>
      <div className="its-kpi-card-label">{label}</div>
      <div className="its-kpi-card-value">{value}</div>
      {cmpLabel ? (
        p ? (
          <div className={`its-kpi-card-delta ${p.dir}`}>
            {p.txt} <small>{cmpLabel}</small>
          </div>
        ) : (
          <div className="its-kpi-card-delta flat">
            – <small>{cmpLabel} 값 없음</small>
          </div>
        )
      ) : sub ? (
        <div className="its-kpi-card-sub">{sub}</div>
      ) : null}
      {detail && <div className="its-kpi-card-detail">{detail}</div>}
    </>
  );

  if (href == null && !onClick) return <div className={cx('its-kpi-card', dir, className)}>{body}</div>;
  return (
    <a className={cx('its-kpi-card', 'link', dir, className)} href={href ?? '#'} onClick={onClick} data-tip={tip} data-tip-desc={tip ? '' : undefined}>
      <icons.goTo className="its-kpi-card-link-icon" aria-hidden="true" />
      {body}
    </a>
  );
};

/** 큰 값 뒤에 작고 흐린 보조 값을 붙인다 — KpiCard 의 value 로 쓴다 ("48건/3건") */
export const KpiSubValue: React.FC<{
  /** 큰 값 */
  main: React.ReactNode;
  /** 뒤에 붙는 작고 흐린 값 */
  sub: React.ReactNode;
}> = ({ main, sub }) => (
  <>
    {main}
    <Muted small>{sub}</Muted>
  </>
);

/** 카드 아래 보조 줄의 항목 목록 — "이름 값 | 이름 값". 숫자는 천 단위 쉼표 */
export const KpiDetailItems: React.FC<{
  /** [이름, 값] 목록 */
  items: [string, number | string][];
}> = ({ items }) => (
  <>
    {items.map(([label, value], i) => (
      <React.Fragment key={label}>
        {i > 0 && <i>|</i>}
        <p>
          {label} <b>{typeof value === 'number' ? fmt(value) : value}</b>
        </p>
      </React.Fragment>
    ))}
  </>
);

/** 데이터가 없을 때 KPI 자리에 두는 안내 카드 */
export const KpiPlaceholder: React.FC<{
  /** 지표 이름 */
  label: React.ReactNode;
  /** 큰 값 자리 글자 */
  value?: string;
  /** 안내 문구 */
  message: React.ReactNode;
}> = ({ label, value = '–', message }) => (
  <div className="its-kpi-card">
    <div className="its-kpi-card-label">{label}</div>
    <div className="its-kpi-card-value">{value}</div>
    <div className="its-kpi-card-delta flat">{message}</div>
  </div>
);

/** KPI 카드 묶음 — 폭에 맞춰 여러 열로 놓고, 4장이면 4열·2열로만 나눈다 */
export const KpiSection: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className, children }) => (
  <div className={cx('its-kpi-section', className)} id={id}>
    {children}
  </div>
);
