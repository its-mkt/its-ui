import React from 'react';

export type ExtLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

/** 새 탭으로 여는 외부 링크 — target·rel 을 한 곳에서 관리한다 */
export const ExtLink: React.FC<ExtLinkProps> = ({ target = '_blank', rel = 'noopener', children, ...rest }) => (
  <a {...rest} target={target} rel={rel}>
    {children}
  </a>
);
