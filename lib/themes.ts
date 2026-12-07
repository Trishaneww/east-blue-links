import type { CSSProperties } from "react";

import { DAY_THEMES, type DayTheme } from "@/constants/themes";
import { isDateWithin } from "@/lib/calendar-grid";

export function findDayTheme(isoDate: string) {
  return DAY_THEMES.find((theme) => isDateWithin(isoDate, theme.startDate, theme.endDate));
}

export function buildDayThemeStyle(theme: DayTheme): CSSProperties {
  return {
    background: theme.background,
    color: theme.textColor,
    border: theme.borderColor ? `1px solid ${theme.borderColor}` : "1px solid transparent",
    textShadow: theme.textShadow ?? undefined,
  };
}
