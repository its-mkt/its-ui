import React from 'react';
import { Button } from './Button';
import { cx } from '../utils/cx';
import { fmt } from '../utils/format';

export interface SaveBarProps {
  /** 저장하지 않은 변경 건수. 0 이면 바를 그리지 않는다 */
  count: number;
  /** 저장 버튼을 누를 때 (결과는 showToast 로 알린다) */
  onSave?: () => void;
  /** 되돌리기 버튼을 누를 때 (모든 변경을 버린다) */
  onReset?: () => void;
  /** 저장 중 (저장 버튼에 돌아가는 고리, 두 버튼 모두 잠금) */
  saving?: boolean;
  /** 저장 버튼 글자 */
  saveLabel?: string;
  /** 되돌리기 버튼 글자 */
  resetLabel?: string;
  /** 건수 글자 (기본 "저장하지 않은 변경 n건") */
  countLabel?: (count: number) => React.ReactNode;
  /** 건수 옆에 덧붙일 상태 (Notice 등) */
  children?: React.ReactNode;
  className?: string;
}

/**
 * 표·목록을 고치는 동안 화면 아래에 붙는 저장 바. 건수 · 되돌리기 · 저장.
 * 카드(.its-card) 안에 두면 카드 좌우 끝까지 닿고, 목록을 내려도 카드가 끝날 때까지 아래에 붙어 있다
 */
export const SaveBar: React.FC<SaveBarProps> = ({
  count,
  onSave,
  onReset,
  saving,
  saveLabel = '저장',
  resetLabel = '수정 취소',
  countLabel = (n) => `저장하지 않은 변경 ${fmt(n)}건`,
  children,
  className,
}) => {
  if (count <= 0) return null;
  return (
    <div className={cx('its-save-bar', className)} role="region" aria-label="저장하지 않은 변경">
      <div className="its-save-bar-status">
        {/* 건수가 바뀔 때 조용히 읽어 준다 */}
        <span className="its-save-bar-unsaved" role="status">
          <i className="its-save-bar-dot" aria-hidden="true" />
          {countLabel(count)}
        </span>
        {children}
      </div>
      <div className="its-save-bar-actions">
        {onReset && (
          <Button size="sm" onClick={onReset} disabled={saving}>
            {resetLabel}
          </Button>
        )}
        {onSave && (
          <Button variant="primary" size="sm" icon="save" onClick={onSave} loading={saving} disabled={saving}>
            {saveLabel}
          </Button>
        )}
      </div>
    </div>
  );
};
