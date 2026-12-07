"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CALENDAR_MONTHS, WEEKDAY_INITIALS } from "@/constants/calendar";
import { buildMonthCells, isDateWithin } from "@/lib/calendar-grid";
import { formatDayOfMonth } from "@/lib/formatters";
import { buildDayThemeStyle, findDayTheme } from "@/lib/themes";
import { cn } from "@/lib/utils";

interface BusyDaysCalendarProps {
  homeFrom: string;
  homeTo: string;
  busyDates: Set<string>;
  onToggleDate: (isoDate: string) => void;
}

export function BusyDaysCalendar({ homeFrom, homeTo, busyDates, onToggleDate }: BusyDaysCalendarProps) {
  return (
    <Tabs defaultValue={CALENDAR_MONTHS[0].startDate} className="gap-0 rounded-xl border border-border p-3">
      <div className="flex items-center justify-between">
        <TabsList>
          {CALENDAR_MONTHS.map((month) => (
            <TabsTrigger key={month.startDate} value={month.startDate}>
              {month.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <span className="text-caption font-medium text-ink-muted tabular-nums">{busyDates.size} busy</span>
      </div>

      {CALENDAR_MONTHS.map((month) => (
        <BusyDaysMonth
          key={month.startDate}
          monthStartDate={month.startDate}
          homeFrom={homeFrom}
          homeTo={homeTo}
          busyDates={busyDates}
          onToggleDate={onToggleDate}
        />
      ))}

      <div className="mt-3 flex flex-wrap gap-3 border-t border-border pt-2.5 text-caption text-ink-secondary">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded bg-busy" />
          Busy
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded border border-border" />
          Free
        </span>
        <span className="text-ink-muted">Grey = not home yet</span>
      </div>
    </Tabs>
  );
}

interface BusyDaysMonthProps extends BusyDaysCalendarProps {
  monthStartDate: string;
}

function BusyDaysMonth({ monthStartDate, homeFrom, homeTo, busyDates, onToggleDate }: BusyDaysMonthProps) {
  return (
    <TabsContent value={monthStartDate}>
      <div className="mt-2.5 mb-1.5 grid grid-cols-7 text-center text-[11px] font-medium text-ink-muted">
        {WEEKDAY_INITIALS.map((initial, index) => (
          <span key={index}>{initial}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {buildMonthCells(monthStartDate).map((isoDate, index) =>
          isoDate ? (
            <BusyDayCell
              key={isoDate}
              isoDate={isoDate}
              isHome={isDateWithin(isoDate, homeFrom, homeTo)}
              isBusy={busyDates.has(isoDate)}
              onToggle={onToggleDate}
            />
          ) : (
            <span key={`blank-${index}`} />
          ),
        )}
      </div>
    </TabsContent>
  );
}

interface BusyDayCellProps {
  isoDate: string;
  isHome: boolean;
  isBusy: boolean;
  onToggle: (isoDate: string) => void;
}

function BusyDayCell({ isoDate, isHome, isBusy, onToggle }: BusyDayCellProps) {
  if (!isHome) {
    return (
      <span className="flex h-10 items-center justify-center text-label text-not-home">{formatDayOfMonth(isoDate)}</span>
    );
  }

  const theme = isBusy ? undefined : findDayTheme(isoDate);
  return (
    <button
      type="button"
      aria-pressed={isBusy}
      onClick={() => onToggle(isoDate)}
      style={theme ? buildDayThemeStyle(theme) : undefined}
      className={cn(
        "h-10 w-full rounded-[10px] border text-sm font-medium",
        isBusy ? "border-control-off bg-busy text-ink-muted" : "border-border bg-background text-ink",
      )}
    >
      {formatDayOfMonth(isoDate)}
    </button>
  );
}
