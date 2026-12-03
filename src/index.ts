/**
 * its-ui - 아이티스 디자인 시스템 (사내 React 컴포넌트 라이브러리)
 * 스타일은 이 파일을 import 하면 같이 들어온다 (빌드한 dist/index.js 첫 줄이 import './style.css')
 */
import './styles/index.scss';

// ── 아이콘
export { Icon, icons, type IconProps, type IconName, type IconRef, type IconSize } from './components/Icon';

// ── 검색
export {
  SearchDialog,
  SearchHint,
  SearchSummary,
  SearchResults,
  SearchGroup,
  SearchGroupAction,
  SearchItem,
  SearchItemAction,
  SearchMore,
  useSearchHotkey,
  type SearchDialogProps,
  type SearchGroupProps,
  type SearchItemProps,
  type SearchItemActionProps,
} from './components/SearchDialog';
export { useRecentSearches, type RecentSearches } from './hooks/useRecentSearches';

// ── 버튼·링크
export { Button, ButtonLink, type ButtonProps, type ButtonLinkProps, type ButtonStyleProps } from './components/Button';
export { ExtLink, type ExtLinkProps } from './components/ExtLink';

// ── 앱 셸 (헤더·사이드바 틀)
export {
  AppShell,
  AppHeader,
  AppBrand,
  AppSidebar,
  NavSection,
  NavItem,
  HeaderNav,
  useAppShell,
  type AppShellLayout,
  type AppShellProps,
  type AppHeaderProps,
  type AppBrandProps,
  type AppSidebarProps,
  type NavSectionProps,
  type NavItemProps,
  type HeaderNavProps,
  type HeaderNavItem,
} from './components/AppShell';
export { AnchorNav, type AnchorNavProps, type AnchorNavItem } from './components/AnchorNav';

// ── 틀·박스
export { Card, type CardProps } from './components/Card';
export { Modal, type ModalProps, type ModalSize } from './components/Modal';
export { ConfirmDialog, type ConfirmDialogProps } from './components/ConfirmDialog';
export { Popover, type PopoverProps } from './components/Popover';
export { Accordion, type AccordionProps, type AccordionItem } from './components/Accordion';
export { Separator, type SeparatorProps } from './components/Separator';
export { Collapsible, type CollapsibleProps } from './components/Collapsible';

// ── 알림·피드백
export { Notice, type NoticeProps } from './components/Notice';
export { showToast, dismissToast, ToastHost, type ToastTone, type ToastOptions, type ToastAction } from './components/Toast';
export { Tooltip, type TooltipProps } from './components/Tooltip';
export { Tip, type TipProps } from './components/Tip';
export { TipHost } from './components/TipHost';
export { EmptyState, type EmptyStateProps } from './components/EmptyState';
export { Progress, type ProgressProps } from './components/Progress';
export { Spinner, type SpinnerProps } from './components/Spinner';
export { LiveStatus, type LiveStatusProps } from './components/LiveStatus';
export {
  SkelBar,
  SkelRows,
  SkelTable,
  SkelChartCard,
  SkelList,
  type SkelBarProps,
  type SkelRowsProps,
} from './components/SkeletonView';

// ── 입력·선택
export { TextInput, type TextInputProps } from './components/TextInput';
export { NumberInput, type NumberInputProps } from './components/NumberInput';
export { SaveBar, type SaveBarProps } from './components/SaveBar';
export { LoginForm, LoginError, LoginIcon, type LoginFormProps, type LoginFormValues, type LoginButtonProps } from './components/LoginForm';
export { Field, Textarea, type FieldProps, type FieldControlProps, type TextareaProps } from './components/Field';
export { Checkbox, type CheckboxProps } from './components/Checkbox';
export { RadioGroup, type RadioGroupProps, type RadioOption } from './components/RadioGroup';
export { Switch, type SwitchProps } from './components/Switch';
export { Slider, type SliderProps } from './components/Slider';
export { Toggle, type ToggleProps } from './components/Toggle';
export { Dropdown, type DropdownProps, type DropdownOption, type DropdownGroup, type DropdownItem } from './components/Dropdown';
export { SegmentedControl, type SegmentedControlProps, type SegmentOption } from './components/SegmentedControl';
export { TabBar, TabButton, type TabBarProps, type TabButtonProps } from './components/TabButton';
export { Tabs, type TabsProps, type TabsItem } from './components/Tabs';
export { Pagination, type PaginationProps } from './components/Pagination';
export {
  ActionMenu,
  type ActionMenuProps,
  type ActionMenuItem,
  type ActionMenuEntry,
  type ActionMenuLeafEntry,
  type ActionMenuSeparator,
  type ActionMenuLabel,
} from './components/ActionMenu';
export { MoreButton, ShowMoreButton, LIST_LIMIT, type MoreButtonProps, type ShowMoreButtonProps } from './components/MoreButton';
export { MonthPicker, type MonthPickerProps } from './components/MonthPicker';
export { FileDrop, type FileDropProps } from './components/FileDrop';
export { DatePicker, DEFAULT_DATE_PRESETS, type DatePickerProps, type DatePreset } from './components/DatePicker';

// ── 뱃지·글자
export { StatusBadge, type StatusBadgeProps, type StatusLevel } from './components/StatusBadge';
export { Chip, type ChipProps, type ChipTone } from './components/Chip';
export { Avatar, type AvatarProps } from './components/Avatar';
export { Muted, PendingTag, type MutedProps } from './components/Muted';
export {
  Text,
  Heading,
  Code,
  Kbd,
  CopyButton,
  type TextProps,
  type TextSize,
  type TextTone,
  type HeadingProps,
  type CodeProps,
  type KbdProps,
  type CopyButtonProps,
} from './components/Typography';
export { Delta, type DeltaProps } from './components/Delta';
export { Legend, LegendItem, CompareLegend, type LegendProps, type LegendItemProps, type CompareLegendProps } from './components/Legend';
export { badgeSizeClass, type BadgeSize } from './components/badgeSize';

// ── 표
export { Th, ThLabel, thTipProps, type ThProps } from './components/Th';
export { SortableTh, type SortableThProps } from './components/SortableTh';
export { SortIcon, type SortIconProps } from './components/SortIcon';
export {
  GroupAccordionRow,
  GroupChildRow,
  AccordionChevron,
  IconLabel,
  type GroupAccordionRowProps,
  type AccordionChevronProps,
  type IconLabelProps,
} from './components/GroupAccordionRow';
export {
  NumTd,
  TotalRow,
  EmptyRow,
  TableFootnote,
  type NumTdProps,
  type TotalRowProps,
  type TableFootnoteProps,
  type FootnoteSourceItem,
} from './components/TableRows';

// ── 차트
export { MultiChart, type MultiChartProps, type ChartSeries, type ChartType } from './components/MultiChart';
export { BarSeriesChart, type BarSeriesChartProps, type BarSeriesStat } from './components/BarSeriesChart';
export { RowBarsChart, type RowBarsChartProps, type RowBarsSeries, type RowBarsRow } from './components/RowBarsChart';
export { RankBars, type RankBarsProps, type RankBarsItem, type RankBarsColumn } from './components/RankBars';
export { KpiCard, KpiSection, KpiSubValue, KpiDetailItems, KpiPlaceholder, type KpiCardProps } from './components/KpiCard';

// ── 훅·유틸
export { useDismiss } from './hooks/useDismiss';
export { useSort, type SortOrder } from './hooks/useSort';
export { useElementWidth } from './hooks/useElementWidth';
export { fmt } from './utils/format';
export { niceMax, FINE_STEPS, axisLabel, measureSvgText } from './utils/chart';
export { BREAKPOINTS, PHONE_LANDSCAPE_HEIGHT, MOBILE_LAYOUT_QUERY } from './utils/constants';
export { ym, prevM, nextM, clampMonth, toDayKey, fromDayKey, addDays, dayLabel, rangeLabel, rangeDays, type DayRange } from './utils/date';
