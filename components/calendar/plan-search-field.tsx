import { Search } from 'lucide-react';

import { Input } from '@/components/ui/input';

export function PlanSearchField() {
  return (
    <div className="relative w-full max-w-[420px]">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
      />
      <Input
        type="search"
        placeholder="Search links"
        aria-label="Search links"
        autoComplete="off"
        className="h-10 border-transparent bg-panel pl-[38px] text-ink placeholder:text-ink-muted focus-visible:border-[#d5dbe1] focus-visible:ring-0 md:text-sm"
      />
    </div>
  );
}
