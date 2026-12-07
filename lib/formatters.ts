import { format, parseISO } from "date-fns";

export function formatMonthDay(isoDate: string) {
  return format(parseISO(isoDate), "MMM d");
}

export function formatInitial(name: string) {
  return name.charAt(0).toUpperCase();
}

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export function formatCount(count: number) {
  return COUNT_WORDS[count] ?? String(count);
}
