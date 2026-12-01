// 아이콘 대응표 docs/iconMap.ts 를 다시 만든다 — `yarn icon-map`
// 공용 세트(src/components/Icon.tsx)와, 옆 폴더의 사내 프로젝트가 lucide-react 에서 가져오는 아이콘을 맞춰 본다.
// 프로젝트 폴더가 없으면(다른 PC 등) 그 프로젝트는 건너뛴다.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROJECTS = [
  ['ad-insight', '광고 인사이트'],
  ['analytics', 'analytics'],
  ['pagefy', 'pagefy'],
];
// lucide 가 이름을 바꾼 아이콘 — 옛 이름 → 지금 이름
const ALIASES = { AlertTriangle: 'TriangleAlert' };
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git', 'docs-dist']);

// 세트: import 이름 → icons 이름
const iconSrc = fs.readFileSync(path.join(root, 'src/components/Icon.tsx'), 'utf8');
const imports = Object.fromEntries(
  [...iconSrc.matchAll(/^\s+(\w+) as (\w+),$/gm)].map(([, name, local]) => [local, name])
);
const setBody = iconSrc.slice(iconSrc.indexOf('export const icons'), iconSrc.indexOf('} satisfies'));
const toIcons = {};
for (const [, key, local] of setBody.matchAll(/^\s+(\w+): (\w+),/gm)) toIcons[imports[local] ?? local] = key;

const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) !SKIP_DIRS.has(e.name) && walk(path.join(dir, e.name), out);
    else if (/\.(tsx?|jsx?)$/.test(e.name)) out.push(path.join(dir, e.name));
  }
  return out;
};

const used = new Map(); // lucide 이름 → Set(프로젝트)
for (const [folder, label] of PROJECTS) {
  const dir = path.join(root, '..', folder);
  if (!fs.existsSync(dir)) {
    console.warn(`건너뜀: ${dir} 없음`);
    continue;
  }
  for (const file of walk(dir)) {
    const src = fs.readFileSync(file, 'utf8');
    for (const [, list] of src.matchAll(/import \{([^}]+)\} from ['"]lucide-react['"]/g)) {
      for (let name of list.split(',').map((s) => s.trim())) {
        if (!name || name.startsWith('type ')) continue;
        name = name.split(/\s+as\s+/)[0];
        if (!used.has(name)) used.set(name, new Set());
        used.get(name).add(label);
      }
    }
  }
}

const rows = [...used].map(([lucide, set]) => ({
  lucide,
  to: toIcons[ALIASES[lucide] ?? lucide] ?? null,
  usedIn: PROJECTS.map(([, l]) => l).filter((l) => set.has(l)),
}));
rows.sort((a, b) => (a.to ? 0 : 1) - (b.to ? 0 : 1) || a.lucide.localeCompare(b.lucide));

const today = new Date().toISOString().slice(0, 10);
let out = `/**
 * 아이콘 대응표 — 사내 프로젝트(광고 인사이트 · analytics · pagefy)가 lucide-react 에서 바로 가져오던 아이콘 → its-ui 공용 세트 icons.
 * 옮겨 올 때 to 가 있으면 import { icons } from 'its-ui' 의 icons.이름 으로 바꾸고, null 이면 lucide-react 에서 그대로 가져온다 (화면마다 뜻이 다른 메뉴 아이콘 등).
 * ${today} 에 \`yarn icon-map\`(build/iconMap.mjs)으로 만들었다 — 손으로 고치지 말고 세트를 바꾼 뒤 다시 돌린다
 */
export const ICON_MAP: { lucide: string; to: string | null; usedIn: string[] }[] = [
`;
for (const r of rows) out += `  { lucide: ${JSON.stringify(r.lucide)}, to: ${r.to ? JSON.stringify(r.to) : 'null'}, usedIn: ${JSON.stringify(r.usedIn)} },\n`;
out += '];\n';
fs.writeFileSync(path.join(root, 'docs/iconMap.ts'), out);
console.log(`docs/iconMap.ts — ${rows.length}개 중 ${rows.filter((r) => r.to).length}개가 세트에 있음`);
