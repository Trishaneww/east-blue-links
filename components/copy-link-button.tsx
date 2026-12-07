"use client";

import { CopyIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

interface CopyLinkButtonProps {
  joinUrl: string;
  friendName: string;
}

export function CopyLinkButton({ joinUrl, friendName }: CopyLinkButtonProps) {
  async function copyJoinUrl() {
    try {
      await navigator.clipboard.writeText(joinUrl);
      toast.success(`Copied ${friendName}'s link`);
    } catch {
      toast.error("Couldn't copy the link. Try again.");
    }
  }

  return (
    <Button variant="outline" onClick={copyJoinUrl}>
      <CopyIcon strokeWidth={1.6} />
      Copy link
    </Button>
  );
}
