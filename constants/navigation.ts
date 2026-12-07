import {
  CalendarDays,
  History,
  Images,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { href: '/', label: 'Calendar', icon: CalendarDays },
  { href: '/free-days', label: 'Free days', icon: LayoutGrid },
  { href: '/activity', label: 'Activity', icon: History },
  { href: '/scrapbook', label: 'Scrapbook', icon: Images },
];

export const CALENDAR_PATH_PREFIXES = ['/calendar', '/plans'];
