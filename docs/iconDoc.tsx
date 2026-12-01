import React from 'react';
import { Rocket } from 'lucide-react';
import { Button, Icon, icons, Muted, Text, type IconName, type IconSize } from '../src';
import { Demo, PropsTable, Usage } from './lib';
import { ICON_MAP } from './iconMap';

// 문서 목록 묶음 — Icon.tsx 의 세트 순서와 같다. 묶음에 빠진 이름은 '기타'로 모은다
const GROUPS: [string, IconName[]][] = [
  ['닫기·선택·이동', ['close', 'check', 'minus', 'chevronDown', 'chevronUp', 'chevronLeft', 'chevronRight', 'sort', 'arrowUp', 'arrowDown', 'arrowLeft', 'arrowRight', 'goTo', 'external', 'menu', 'more']],
  ['편집', ['add', 'edit', 'delete', 'save', 'copy', 'undo', 'redo', 'reset', 'retry', 'refresh', 'filter', 'search']],
  ['상태', ['success', 'warning', 'error', 'info', 'blocked', 'time', 'verified', 'lock', 'unlock', 'ai']],
  ['파일', ['upload', 'download', 'file', 'spreadsheet', 'folder', 'image']],
  ['보기·표시', ['show', 'hide', 'favorite', 'calendar', 'trendUp', 'trendDown']],
  ['사람·설정', ['user', 'users', 'settings', 'logout', 'light', 'dark']],
];
const grouped = new Set(GROUPS.flatMap(([, n]) => n));
const rest = (Object.keys(icons) as IconName[]).filter((n) => !grouped.has(n));
if (rest.length) GROUPS.push(['기타', rest]);
const SIZES: IconSize[] = ['xs', 'sm', 'md', 'lg'];
// lucide 내부 이름(displayName)이 import 이름과 다른 것 — import 이름으로 보여 준다
const IMPORT_NAME: Partial<Record<IconName, string>> = { warning: 'TriangleAlert', delete: 'Trash2', filter: 'Filter' };

/** 공용 세트 한 칸 — 누르면 이름을 복사한다 */
const IconCell: React.FC<{ name: IconName }> = ({ name }) => {
  const lucideName = IMPORT_NAME[name] ?? icons[name].displayName ?? '';
  const copy = () => void navigator.clipboard?.writeText(name);
  return (
    <button type="button" className="doc-icon-cell" onClick={copy} title={`${name} 복사 (lucide: ${lucideName})`}>
      <Icon name={name} size="lg" />
      <span className="doc-icon-name">{name}</span>
      <span className="doc-icon-lucide">{lucideName}</span>
    </button>
  );
};

export const IconDoc: React.FC = () => (
  <>
    <Usage
      when={[
        '버튼·메뉴·안내 글 옆에 아이콘을 둘 때 — 크기는 토큰으로, 색은 글자색을 따른다',
        '같은 뜻에는 같은 아이콘 — 닫기는 "close", 경고는 "warning", 실패는 "error" 처럼 공용 세트를 먼저 찾는다',
      ]}
      not={[
        '세트에 없는 아이콘은 lucide-react 에서 바로 가져와 icon prop 에 넣는다 (세트에 억지로 넣지 않는다)',
        '아이콘만으로 뜻을 전하는 버튼은 Button iconOnly + aria-label 을 쓴다',
      ]}
    />
    <Demo title="공용 세트" plain code={`import { Icon, Button } from '@its-mkt/its-ui';\n\n<Icon name="warning" />\n<Button icon="add">추가</Button>  // icon prop 을 받는 컴포넌트(Button · ActionMenu · NavItem · AppBrand)에도 이름 그대로`}>
      <Muted>{Object.keys(icons).length}개 — 누르면 이름을 복사합니다. 따옴표 안에서 편집기가 자동완성합니다. 회색 글자는 원래 lucide 이름입니다.</Muted>
      {GROUPS.map(([title, names]) => (
        <section key={title} className="doc-icon-group">
          <div className="doc-icon-group-title">{title}</div>
          <div className="doc-icon-grid">
            {names.map((n) => (
              <IconCell key={n} name={n} />
            ))}
          </div>
        </section>
      ))}
    </Demo>
    <Demo
      title="크기"
      code={`
<Icon name="search" size="xs" />  // 12px — 작은 글자(--its-fs-xs) 옆
<Icon name="search" size="sm" />  // 14px — 본문(--its-fs-sm) 옆
<Icon name="search" />            // 16px (기본)
<Icon name="search" size="lg" />  // 20px — 창 제목·빈 화면`}
    >
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {SIZES.map((s) => (
          <span key={s} style={{ display: 'inline-flex', gap: '0.375rem', alignItems: 'center' }}>
            <Icon name="search" size={s} />
            <Text size="xs" tone="sub">
              {s}
            </Text>
          </span>
        ))}
      </div>
    </Demo>
    <Demo
      title="이름 · 색 · 세트 밖 아이콘"
      code={`
<Icon name="lock" label="잠김" />                     // 아이콘만 있으면 이름을 준다
<span style={{ color: 'var(--its-ok)' }}><Icon name="success" /> 연결됨</span>  // 색은 글자색
<Icon icon={Rocket} />                                      // 세트에 없으면 lucide 에서 바로
<Button icon="refresh">새로 고침</Button>               // 컴포넌트 icon prop 에도 이름 그대로`}
    >
      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Icon name="lock" label="잠김" />
        <span style={{ color: 'var(--its-ok)', display: 'inline-flex', gap: '0.375rem', alignItems: 'center' }}>
          <Icon name="success" /> 연결됨
        </span>
        <Icon icon={Rocket} />
        <Button icon="refresh">새로 고침</Button>
      </div>
    </Demo>
    <Demo
      title="다른 프로젝트에서 옮겨 올 때"
      plain
      code={`
// 전: lucide-react 에서 바로
import { Trash2, ExternalLink, LayoutGrid } from 'lucide-react';
<Button icon={Trash2}>삭제</Button>

// 후: 세트에 있으면 이름 글자로, 없으면(LayoutGrid 같은 메뉴 아이콘) lucide 그대로
import { Button } from '@its-mkt/its-ui';
import { LayoutGrid } from 'lucide-react';
<Button icon="delete">삭제</Button>`}
    >
      <div className="doc-icon-group">
        <Muted>
          광고 인사이트 · analytics · pagefy 가 쓰던 lucide 아이콘 {ICON_MAP.length}개 중 {ICON_MAP.filter((r) => r.to).length}개가 세트에
          있습니다. "그대로" 는 lucide-react 에서 계속 가져옵니다.
        </Muted>
        <details className="doc-class-map">
          <summary>대응표 펼치기 ({ICON_MAP.length}개)</summary>
          <table>
            <thead>
              <tr>
                <th>lucide</th>
                <th>its-ui</th>
                <th>쓰던 곳</th>
              </tr>
            </thead>
            <tbody>
              {ICON_MAP.map((r) => (
                <tr key={r.lucide}>
                  <td>
                    <code>{r.lucide}</code>
                  </td>
                  <td>{r.to ? <code>"{r.to}"</code> : <Muted>그대로</Muted>}</td>
                  <td>
                    <Muted>{r.usedIn.join(' · ')}</Muted>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </Demo>
    <PropsTable
      rows={[
        ['name', 'IconName', '세트 이름 — 따옴표 안 자동완성'],
        ['icon', 'IconName | LucideIcon', '세트 이름 또는 lucide-react 아이콘(세트 밖) — name 과 둘 중 하나'],
        ['size', "'xs' | 'sm' | 'md' | 'lg'", '12 · 14 · 16 · 20px (토큰 --its-icon-*)', "'md'"],
        ['label', 'string', '스크린 리더가 읽을 이름 — 없으면 장식으로 숨김'],
        ['나머지', 'LucideProps', 'className · strokeWidth · style 등은 svg 에 그대로'],
      ]}
    />
  </>
);
