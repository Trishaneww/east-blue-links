const AVATAR_NAMES = {
  luffy: "Luffy",
  zoro: "Zoro",
  chopper: "Chopper",
  nami: "Nami",
  usopp: "Usopp",
  sanji: "Sanji",
  robin: "Robin",
  ace: "Ace",
  buggy: "Buggy",
  bonclay: "Bon Clay",
  laboon: "Laboon",
} as const;

export type AvatarId = keyof typeof AVATAR_NAMES;

export interface AvatarOption {
  id: AvatarId;
  name: string;
  imagePath: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = Object.entries(AVATAR_NAMES).map(([id, name]) => ({
  id: id as AvatarId,
  name,
  imagePath: `/avatars/${id}.webp`,
}));
