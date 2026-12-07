import { TZDate } from "@date-fns/tz";

import { CALENDAR_TIME_ZONE } from "@/constants/calendar";

export function convertToCalendarTimeZone(date: Date) {
  return new TZDate(date, CALENDAR_TIME_ZONE);
}
