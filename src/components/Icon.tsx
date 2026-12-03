import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Ban,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  CircleCheck,
  CircleX,
  Clock,
  Copy,
  Download,
  Ellipsis,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Filter,
  FolderOpen,
  Image as ImageGlyph,
  Info,
  Lock,
  LockOpen,
  LogOut,
  Menu,
  Minus,
  Moon,
  Pencil,
  Plus,
  Redo2,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trash2,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  Undo2,
  Upload,
  User,
  Users,
  X,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

/**
 * 공용 아이콘 세트 — 뜻 이름 → lucide 아이콘. 같은 뜻에는 늘 같은 아이콘을 쓰려고 둔다.
 * 사내 프로젝트(광고 인사이트 · analytics · pagefy)에서 쓰던 아이콘과 어느 서비스에나 있는 동작을 담았다.
 * 메뉴 아이콘처럼 화면마다 뜻이 다른 것은 넣지 않는다 — lucide-react 에서 바로 가져와 icon prop 에 넣는다
 */
export const icons = {
  // 닫기·선택·이동
  close: X,
  check: Check,
  minus: Minus,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronsLeft: ChevronsLeft, // 처음으로 (페이지 이동)
  chevronsRight: ChevronsRight, // 끝으로 (페이지 이동)
  sort: ChevronsUpDown,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  goTo: ArrowUpRight, // 자세히 보기로 이동 (KPI 카드·각주 링크)
  external: ExternalLink, // 새 창 · 외부 사이트
  menu: Menu,
  more: Ellipsis,
  // 편집
  add: Plus,
  edit: Pencil,
  delete: Trash2,
  save: Save,
  copy: Copy,
  undo: Undo2,
  redo: Redo2,
  reset: RotateCcw, // 필터 초기화 · 처음부터 다시
  retry: RotateCw, // 같은 작업 다시 실행 (AI 다시 생성 등)
  refresh: RefreshCw, // 데이터 새로 받기
  filter: Filter,
  search: Search,
  // 상태 — 경고는 warning(삼각형), 실패·오류 결과는 error(원)
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleX,
  info: Info,
  blocked: Ban,
  time: Clock,
  verified: ShieldCheck,
  lock: Lock,
  unlock: LockOpen,
  ai: Sparkles,
  // 파일
  upload: Upload,
  download: Download,
  file: FileText,
  spreadsheet: FileSpreadsheet,
  folder: FolderOpen,
  image: ImageGlyph,
  // 보기·표시
  show: Eye,
  hide: EyeOff,
  favorite: Star,
  calendar: CalendarDays,
  trendUp: TrendingUp,
  trendDown: TrendingDown,
  // 사람·설정
  user: User,
  users: Users,
  settings: Settings,
  logout: LogOut,
  light: Sun,
  dark: Moon,
} satisfies Record<string, LucideIcon>;

/** 공용 세트 이름 */
export type IconName = keyof typeof icons;

/** 아이콘을 받는 prop 의 값 — 세트 이름('delete') 또는 lucide-react 아이콘(Trash2 · icons.delete) */
export type IconRef = IconName | LucideIcon;

/** 세트 이름인지 */
export const isIconName = (v: unknown): v is IconName => typeof v === 'string' && Object.prototype.hasOwnProperty.call(icons, v);

/** 세트 이름이면 lucide 아이콘으로 바꾼다 */
export const resolveIcon = (ref: IconRef): LucideIcon => (isIconName(ref) ? icons[ref] : ref);

/** 아이콘 크기 — xs 12px · sm 14px · md 16px · lg 20px (토큰 --its-icon-*) */
export type IconSize = 'xs' | 'sm' | 'md' | 'lg';

export interface IconProps extends Omit<LucideProps, 'ref' | 'size' | 'name'> {
  /** 세트 이름 — <Icon name="delete" /> (편집기 자동완성) */
  name?: IconName;
  /** 그릴 아이콘 — 세트 이름 · icons.delete · lucide-react 아이콘. name 과 둘 중 하나 */
  icon?: IconRef;
  /** 크기 */
  size?: IconSize;
  /** 스크린 리더가 읽을 이름 — 없으면 장식으로 보고 숨긴다 (옆에 글자가 있으면 비워 둔다) */
  label?: string;
}

/** 아이콘 — 크기를 토큰으로 맞추고, 색은 글자색을 따른다. 이름이 없으면 스크린 리더에서 숨긴다 */
export const Icon: React.FC<IconProps> = ({ name, icon, size = 'md', label, className, ...rest }) => {
  const ref = icon ?? name;
  if (ref == null) return null;
  const Glyph = resolveIcon(ref);
  return (
    <Glyph
      className={`its-icon its-icon-${size}${className ? ` ${className}` : ''}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      {...rest}
    />
  );
};
