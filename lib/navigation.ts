export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" || pathname.startsWith("/calendar") : pathname.startsWith(href);
}
