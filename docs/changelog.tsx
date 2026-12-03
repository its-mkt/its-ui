import React from 'react';
import raw from '../CHANGELOG.md?raw';
import { Accordion, Card, ExtLink, Muted } from '../src';

/** CHANGELOG.md 의 버전 하나 */
interface Release {
  version: string;
  date?: string;
  /** 버전 바로 아래 한 줄 설명 */
  note: string[];
  sections: { name: string; items: string[] }[];
}

/**
 * CHANGELOG.md 를 버전 목록으로 읽는다: `## 버전 - 날짜`(옛 형식 `—` 도 읽는다), `### 섹션`, `- 항목` 만 알아본다.
 * 첫 `##` 앞(제목·작성 규칙)은 문서 사이트에 보이지 않는다
 */
const parse = (md: string): Release[] => {
  const releases: Release[] = [];
  for (const line of md.split(/\r?\n/)) {
    const ver = line.match(/^## (.+?)(?:\s+[-—]\s+(.+))?$/);
    if (ver) {
      releases.push({ version: ver[1].trim(), date: ver[2]?.trim(), note: [], sections: [] });
      continue;
    }
    const cur = releases[releases.length - 1];
    if (!cur) continue;
    const sec = line.match(/^### (.+)$/);
    if (sec) {
      cur.sections.push({ name: sec[1].trim(), items: [] });
      continue;
    }
    const item = line.match(/^- (.+)$/);
    const last = cur.sections[cur.sections.length - 1];
    if (item && last) last.items.push(item[1]);
    else if (line.trim() && !last) cur.note.push(line.trim());
  }
  return releases;
};

/** 한 줄 안의 `코드` · **굵게** · [링크](주소) */
const Inline: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
        if (p.startsWith('**')) return <b key={i}>{p.slice(2, -2)}</b>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <ExtLink key={i} href={link[2]}>{link[1]}</ExtLink>;
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
};

const RELEASES = parse(raw);

/** 버전 하나의 설명 · 섹션 목록 */
const ReleaseBody: React.FC<{ release: Release }> = ({ release: r }) => (
  <>
    {r.note.map((n, i) => (
      <p key={i} className="doc-release-note">
        <Inline text={n} />
      </p>
    ))}
    {r.sections.map((s) => (
      <section key={s.name} className="doc-release-sec">
        <h4 className={`doc-release-tag ${s.name.toLowerCase()}`}>{s.name}</h4>
        <ul>
          {s.items.map((it, i) => (
            <li key={i}>
              <Inline text={it} />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </>
);

/** 배포된 가장 최근 버전 (Unreleased 는 아직 배포 전이라 빼고 센다) */
const LATEST = RELEASES.find((r) => r.version !== 'Unreleased')?.version;

/** 버전마다 접는다 — 배포된 가장 최근 버전만 펼쳐 두고, 접힌 줄에는 섹션별 건수를 보인다 */
export const Changelog: React.FC = () => (
  <>
    <Muted as="p" className="doc-release-links">
      커밋 단위 변경은 <ExtLink href="https://github.com/its-mkt/its-ui/commits/main">GitHub 커밋 기록</ExtLink>, 버전 태그는{' '}
      <ExtLink href="https://github.com/its-mkt/its-ui/tags">GitHub 태그</ExtLink>, 올라간 패키지는{' '}
      <ExtLink href="https://www.npmjs.com/package/@its-mkt/its-ui?activeTab=versions">npm 버전 목록</ExtLink> 에서 봅니다.
    </Muted>
    <Card name="doc-release">
      <Accordion
        type="multiple"
        className="doc-release-list"
        defaultValue={LATEST ? [LATEST] : []}
        items={RELEASES.map((r) => ({
          value: r.version,
          title: (
            <>
              <span className="doc-release-ver">{r.version === 'Unreleased' ? 'Unreleased' : `v${r.version}`}</span>
              {r.version === LATEST && <span className="doc-release-latest">최신</span>}
              {r.version === 'Unreleased' && <span className="doc-release-pending">배포 전</span>}
              <span className="doc-release-sum">{r.sections.map((s) => `${s.name} ${s.items.length}`).join(' · ')}</span>
            </>
          ),
          meta: r.date,
          content: <ReleaseBody release={r} />,
        }))}
      />
    </Card>
  </>
);
