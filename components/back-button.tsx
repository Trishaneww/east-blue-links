"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }

  return (
    <Button variant="outline" size="icon-lg" aria-label="Back" onClick={goBack} className="size-10 rounded-full bg-background">
      <ChevronLeft className="size-[18px]" strokeWidth={2} />
    </Button>
  );
}
