import type { ChangeEvent, RefObject } from 'react';

interface PhotoFileInputProps {
  ref: RefObject<HTMLInputElement | null>;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function PhotoFileInput({ ref, onChange }: PhotoFileInputProps) {
  return <input ref={ref} type="file" accept="image/*" multiple hidden onChange={onChange} />;
}
