import { z } from "zod";

import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import { isDateWithin } from "@/lib/calendar-grid";
import { formatMonthDay } from "@/lib/formatters";

const CALENDAR_RANGE_MESSAGE = `Pick a date between ${formatMonthDay(CALENDAR_START_DATE)} and ${formatMonthDay(CALENDAR_END_DATE)}`;

export const calendarDateSchema = z.iso
  .date()
  .refine((isoDate) => isDateWithin(isoDate, CALENDAR_START_DATE, CALENDAR_END_DATE), CALENDAR_RANGE_MESSAGE);
