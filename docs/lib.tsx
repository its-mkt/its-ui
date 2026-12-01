import React from 'react';
import { Card, CopyButton, Muted } from '../src';

/** 문서 한 항목 (사이드바 한 줄 = 화면 한 구역) */
export interface DocEntry {
  id: string;
  group: string;
  /** 메뉴·페이지 제목 — 짧은 한국어 이름 */
  title: string;
  /** 이 페이지에서 다루는 컴포넌트·함수 이름 (제목 아래에 보인다) */
  api?: string[];
  /** 제목 아래 한두 줄 설명 */
  summary: React.ReactNode;
  /** 구역 본문 */
  Body: React.FC;
}

/** 코드 블록 + 복사 버튼 */
export const CodeBlock: React.FC<{ code: string; lang?: string }> = ({ code }) => (
  <div className="doc-code">
    <pre>
      <code>{code.trim()}</code>
    </pre>
    <CopyButton value={code.trim()} toast="코드를 복사했습니다." className="doc-copy" aria-label="코드 복사">
      Copy
    </CopyButton>
  </div>
);

/** 미리보기 + 코드 */
export const Demo: React.FC<{ /** 예시 제목 — 오른쪽 목차에도 쓰인다 */ title: string; code: string; children: React.ReactNode; plain?: boolean }> = ({
  title,
  code,
  children,
  plain,
}) => (
  <div className="doc-demo">
    <h4 className="doc-demo-title">{title}</h4>
    <div className={`doc-preview${plain ? ' plain' : ''}`}>{children}</div>
    <CodeBlock code={code} />
  </div>
);

/** props 표 — [이름, 타입, 설명, 기본값] */
export const PropsTable: React.FC<{ rows: [string, string, React.ReactNode, string?][] }> = ({ rows }) => (
  <Card name="doc-props" title="Props" tableWrap>
    <table className="doc-props-tbl">
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Description</th>
          <th>Default</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, type, desc, def]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>
              <code className="doc-type">{type}</code>
            </td>
            <td>{desc}</td>
            <td>{def ? <code>{def}</code> : <Muted>–</Muted>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);

/** 쓰는 때 / 쓰지 않는 때 안내 */
export const Usage: React.FC<{ when: React.ReactNode[]; not?: React.ReactNode[] }> = ({ when, not }) => (
  <div className="doc-usage">
    <div>
      <b>When to use</b>
      <ul>
        {when.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
    </div>
    {not && not.length > 0 && (
      <div>
        <b>When not to use</b>
        <ul>
          {not.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);
