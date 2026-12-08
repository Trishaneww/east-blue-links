const AVATAR_CHARACTERS = {
  luffy: { name: "Luffy", tint: "#E8EEF9" },
  zoro: { name: "Zoro", tint: "#E6F4EC" },
  chopper: { name: "Chopper", tint: "#FBE9EC" },
  nami: { name: "Nami", tint: "#FDEFE6" },
  usopp: { name: "Usopp", tint: "#F4EFE4" },
  sanji: { name: "Sanji", tint: "#FBF4DC" },
  robin: { name: "Robin", tint: "#EFEAF8" },
  ace: { name: "Ace", tint: "#FDEEE4" },
  buggy: { name: "Buggy", tint: "#FBE9E9" },
  bonclay: { name: "Bon Clay", tint: "#F1ECFB" },
  laboon: { name: "Laboon", tint: "#E6F0FA" },
  marco: { name: "Marco", tint: "#E3F4F7" },
  law: { name: "Law", tint: "#EEF0F3" },
} as const;

export type AvatarId = keyof typeof AVATAR_CHARACTERS;

export interface AvatarOption {
  id: AvatarId;
  name: string;
  tint: string;
  imagePath: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = Object.entries(AVATAR_CHARACTERS).map(([id, character]) => ({
  id: id as AvatarId,
  name: character.name,
  tint: character.tint,
  imagePath: `/avatars/${id}.webp`,
}));

export const AVATAR_OPTIONS_BY_ID = new Map(AVATAR_OPTIONS.map((avatar) => [avatar.id, avatar]));

export const AVATAR_IDS = AVATAR_OPTIONS.map((avatar) => avatar.id) as [AvatarId, ...AvatarId[]];
