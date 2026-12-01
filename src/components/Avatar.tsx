import React, { useState } from 'react';

export interface AvatarProps {
  /** 프로필 사진 주소 — 없거나 불러오지 못하면 이니셜을 그린다 */
  src?: string;
  /** 이니셜을 뽑을 이름(또는 이메일) — 첫 글자를 대문자로 쓴다. 마우스를 올리면 전체 이름이 보인다 */
  name?: string;
  /** 크기 — sm: 헤더 버튼 · lg: 프로필 메뉴 · xl: 내 계정 설정 */
  size?: 'sm' | 'lg' | 'xl';
  /** 감싸는 태그 (줄 안에 둘 때 span) */
  as?: 'span' | 'div';
  className?: string;
}

/**
 * 사용자 프로필 사진 동그라미 — 사진이 없거나 깨지면(불러오기 실패) 이름 첫 글자. 옆에 이름 글자가 없으면 name 이 스크린 리더 이름이 된다
 */
export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'sm', as: Tag = 'span', className }) => {
  // 불러오지 못한 주소 — src 가 바뀌면 새 주소로 다시 시도한다
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImg = !!src && failedSrc !== src;
  return (
  <Tag
    className={`its-avatar${size !== 'sm' ? ` ${size}` : ''}${className ? ` ${className}` : ''}`}
    title={name || undefined}
    role={name ? 'img' : undefined}
    aria-label={name || undefined}
  >
    {showImg ? (
      <img src={src} alt="" onError={() => setFailedSrc(src)} />
    ) : (
      <span aria-hidden="true">{(name?.trim() || 'A')[0].toUpperCase()}</span>
    )}
  </Tag>
  );
};
