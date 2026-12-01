import React from 'react';
import { icons } from './Icon';

export interface SortIconProps {
  active: boolean;
  order: 'asc' | 'desc';
}

export const SortIcon: React.FC<SortIconProps> = ({ active, order }) => {
  const Icon = !active ? icons.sort : order === 'asc' ? icons.chevronUp : icons.chevronDown;

  return <Icon className={`its-th-sort-icon ${active ? 'active' : 'inactive'}`} aria-hidden="true" />;
};
