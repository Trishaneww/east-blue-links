import type { DayTheme } from '@/constants/themes';
import { buildDayThemeStyle } from '@/lib/themes';

export function ThemeCard({ theme }: { theme: DayTheme }) {
  const Icon = theme.icon;

  return (
    <div
      style={{
        ...buildDayThemeStyle(theme),
        background: theme.agendaCardBackground ?? theme.background,
      }}
      className="flex grow items-center gap-3 rounded-xl px-3.5 py-3"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-current/20 bg-white/20">
        <Icon className="size-[22px]" strokeWidth={1.6} />
      </span>
      <div>
        <p className="text-body font-medium">{theme.label}</p>
        <p className="mt-px text-caption opacity-85">{theme.agendaNote}</p>
      </div>
    </div>
  );
}
