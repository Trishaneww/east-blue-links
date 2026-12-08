import Image from "next/image";

import { cn } from "@/lib/utils";

interface ChartRoseProps {
  type: "phone" | "laptop";
}

export function ChartRose({ type }: ChartRoseProps) {
  if (type === "phone") {
    return (
      <Image
        src="/chart-rose-phone.svg"
        alt=""
        width={400}
        height={330}
        unoptimized
        priority
        className={cn(
          "pointer-events-none absolute top-0 right-0 -z-10 select-none lg:hidden",
          "[mask-image:radial-gradient(circle_at_85%_15%,#000_25%,transparent_72%)]",
        )}
      />
    );
  }

  return (
    <Image
      src="/chart-rose-laptop.svg"
      alt=""
      width={660}
      height={340}
      unoptimized
      priority
      className={cn(
        "pointer-events-none absolute -top-12 -right-10 -z-10 hidden max-w-none select-none lg:block",
        "[mask-image:radial-gradient(circle_at_88%_20%,#000_25%,transparent_72%)]",
      )}
    />
  );
}
