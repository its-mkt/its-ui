import React from 'react';

export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** 감싸는 태그 — div(기본) · section(제목 있는 구역) · article(혼자 읽히는 글) */
  as?: 'div' | 'section' | 'article';
  /** its-card-{name} 클래스와 data-card 값 — 화면별로 카드 모양을 덧입히거나 찾을 때 */
  name?: string;
  /** 카드 제목 (h3) */
  title?: React.ReactNode;
  /** 제목(h3)의 id — aria-labelledby 로 이을 때 */
  titleId?: string;
  /** 제목 옆 흐린 보조 글자 — "(10월 기준)" 처럼 괄호까지 넣어 준다 */
  subtitle?: React.ReactNode;
  /** 넓은 표를 가로 스크롤로 감싼다 (tw) */
  tableWrap?: boolean;
  /** 제목 줄 오른쪽 끝에 놓을 도구 (구분 전환 등) — 차트 카드의 .its-card-tools 와 같은 자리 */
  tools?: React.ReactNode;
}

/** 화면의 기본 박스. 제목이 있으면 맨 위에 h3 로 둔다. ref 를 바깥 요소로 넘긴다 */
export const Card = React.forwardRef<HTMLElement, CardProps>(
  ({ as: Tag = 'div', name, title, titleId, subtitle, tableWrap, tools, className, children, ...rest }, ref) => (
    <Tag
      {...rest}
      ref={ref as React.Ref<HTMLDivElement>}
      className={`its-card${name ? ` its-card-${name}` : ''}${tableWrap ? ' its-table-wrap' : ''}${className ? ` ${className}` : ''}`}
      data-card={name}
    >
      {title != null && (
        <h3 id={titleId}>
          {title}
          {subtitle != null && <span className="its-muted">{subtitle}</span>}
          {tools != null && <div className="its-card-tools">{tools}</div>}
        </h3>
      )}
      {children}
    </Tag>
  )
);
Card.displayName = 'Card';
