"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAVIGATION_ITEMS } from "@/constants/navigation";
import { isActivePath } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-border bg-background pl-[max(env(safe-area-inset-left),8px)] pr-[max(env(safe-area-inset-right),8px)] pt-2.5 pb-[max(env(safe-area-inset-bottom),12px)] lg:hidden">
      {NAVIGATION_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = isActivePath(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-w-16 flex-col items-center gap-1 text-[11px]",
              isActive ? "font-medium text-brand" : "text-tab-idle",
            )}
          >
            <Icon className="size-[22px]" strokeWidth={1.5} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
