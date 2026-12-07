import { formatIsoDate } from "@/lib/formatters";
import { convertToCalendarTimeZone } from "@/lib/time-zone";

export function getTodayIsoDate() {
  return formatIsoDate(convertToCalendarTimeZone(new Date()));
}
