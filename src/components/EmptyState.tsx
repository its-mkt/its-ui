import React from 'react';

export interface EmptyStateProps {
  /** 큰 글자 (기본 "데이터가 없습니다.") */
  message?: React.ReactNode;
  /** 아래 흐린 설명 — 왜 비었는지, 무엇을 하면 되는지 */
  description?: React.ReactNode;
  /** @deprecated description 을 쓴다 (광고 인사이트 호환) */
  subMessage?: React.ReactNode;
  /** 설명 아래 버튼 자리 (예: [필터 초기화] [새로 만들기]) */
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/** 목록·표·차트가 비었을 때 가운데 안내 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  message = '데이터가 없습니다.',
  description,
  subMessage,
  action,
  className = '',
  style,
}) => {
  const desc = description ?? subMessage;
  return (
    <div className={`its-empty ${className}`.trim()} style={style}>
      {message}
      {desc != null && <small className="its-muted">{desc}</small>}
      {action != null && <div className="its-empty-action">{action}</div>}
    </div>
  );
};
