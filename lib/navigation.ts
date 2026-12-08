import { CALENDAR_PATH_PREFIXES } from '@/constants/navigation';

export function isActivePath(pathname: string, href: string) {
  if (href !== '/') return pathname.startsWith(href);
  return (
    pathname === '/' ||
    CALENDAR_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  );
}
