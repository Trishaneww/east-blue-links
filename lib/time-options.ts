import { TIME_OPTION_STEP_MINUTES } from "@/constants/events";
import { formatDuration, formatTimeOfDay } from "@/lib/formatters";

const MINUTES_PER_DAY = 24 * 60;

export interface TimeOption {
  value: string;
  label: string;
  hint: string | null;
}

/** Lists start times in fixed steps, keeping an off-step time a plan already has so editing it never loses the value. */
export function listStartTimeOptions(currentTime: string) {
  return listTimesOfDay(currentTime).map((time) => ({ value: time, label: formatTimeOfDay(time), hint: null }));
}

/** Lists end times later the same day than the start, each with how long the plan would run. */
export function listEndTimeOptions(startTime: string, currentTime: string): TimeOption[] {
  if (!startTime) return [];
  const startMinutes = countMinutesIntoDay(startTime);
  return listTimesOfDay(currentTime)
    .filter((time) => countMinutesIntoDay(time) > startMinutes)
    .map((time) => ({ value: time, label: formatTimeOfDay(time), hint: formatDuration(countMinutesIntoDay(time) - startMinutes) }));
}

function listTimesOfDay(currentTime: string) {
  const times = new Set<string>();
  for (let minutes = 0; minutes < MINUTES_PER_DAY; minutes += TIME_OPTION_STEP_MINUTES) times.add(formatMinutesAsTime(minutes));
  if (currentTime) times.add(currentTime);
  return [...times].sort();
}

function countMinutesIntoDay(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatMinutesAsTime(minutesIntoDay: number) {
  const hours = String(Math.floor(minutesIntoDay / 60)).padStart(2, "0");
  const minutes = String(minutesIntoDay % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}
