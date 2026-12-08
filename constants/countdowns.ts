import type { ComponentType, SVGProps } from 'react';

import {
  CalendarEndIcon,
  CheersIcon,
  SpadeIcon,
} from '@/components/countdown-icons';
import { CALENDAR_END_DATE } from '@/constants/calendar';
import { DAY_THEMES } from '@/constants/themes';

export type CountdownType = 'new-year' | 'vegas' | 'calendar-end';

export interface Countdown {
  type: CountdownType;
  label: string;
  headingLabel: string;
  startDate: string;
  endDate: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconColor: string;
}

const VEGAS_THEME = DAY_THEMES.find((theme) => theme.type === 'vegas')!;

export const UPCOMING_COUNTDOWNS: Countdown[] = [
  {
    type: 'new-year',
    label: 'New Year’s',
    headingLabel: 'Until New Year’s',
    startDate: '2027-01-01',
    endDate: '2027-01-01',
    icon: CheersIcon,
    iconColor: '#8A6A12',
  },
  {
    type: 'vegas',
    label: 'Vegas',
    headingLabel: 'Until Vegas',
    startDate: VEGAS_THEME.startDate,
    endDate: VEGAS_THEME.endDate,
    icon: SpadeIcon,
    iconColor: VEGAS_THEME.pillIconColor,
  },
];

export const CALENDAR_END_COUNTDOWN: Countdown = {
  type: 'calendar-end',
  label: 'Calendar ends',
  headingLabel: 'Until the calendar ends',
  startDate: CALENDAR_END_DATE,
  endDate: CALENDAR_END_DATE,
  icon: CalendarEndIcon,
  iconColor: 'var(--color-brand)',
};
