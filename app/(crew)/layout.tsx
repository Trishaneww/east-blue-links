import { AppShell } from "@/components/app-shell";

export const instant = false;

export default function CrewLayout({ children }: LayoutProps<"/">) {
  return <AppShell>{children}</AppShell>;
}
