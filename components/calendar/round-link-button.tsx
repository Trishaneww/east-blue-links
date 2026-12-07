import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface RoundLinkButtonProps {
  href: string | null;
  label: string;
  icon: LucideIcon;
}

export function RoundLinkButton({ href, label, icon: Icon }: RoundLinkButtonProps) {
  const icon = <Icon className="size-[18px]" strokeWidth={2} />;
  if (!href) {
    return (
      <Button variant="outline" size="icon" aria-label={label} disabled className="size-9 rounded-full">
        {icon}
      </Button>
    );
  }
  return (
    <Button variant="outline" size="icon" aria-label={label} asChild className="size-9 rounded-full">
      <Link href={href} scroll={false}>
        {icon}
      </Link>
    </Button>
  );
}
