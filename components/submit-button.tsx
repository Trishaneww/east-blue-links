"use client";

import { Loader2Icon } from "lucide-react";
import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function SubmitButton({ children, disabled, ...buttonProps }: ComponentProps<typeof Button>) {
  const { pending: isPending } = useFormStatus();

  return (
    <Button type="submit" disabled={disabled || isPending} {...buttonProps}>
      {isPending && <Loader2Icon className="animate-spin" />}
      {children}
    </Button>
  );
}
