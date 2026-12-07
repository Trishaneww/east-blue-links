export const AVATAR_SIZES = {
  xs: { pixels: 22, className: "size-[22px] text-[10px]" },
  sm: { pixels: 26, className: "size-[26px] text-[10px]" },
  md: { pixels: 36, className: "size-9 text-sm" },
  lg: { pixels: 56, className: "size-14 text-xl" },
};

export type AvatarSize = keyof typeof AVATAR_SIZES;
