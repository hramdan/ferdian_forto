export const VIEWPORT_CARD = {
  once: true,
  amount: 0.15,
} as const;

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_TOY_POP = {
  type: "spring" as const,
  stiffness: 300,
  damping: 24,
  mass: 0.85,
};

export const SPRING_STICKER_SLAP = {
  type: "spring" as const,
  stiffness: 340,
  damping: 20,
  mass: 0.8,
};

export const SPRING_STAMP_DROP = {
  type: "spring" as const,
  stiffness: 380,
  damping: 22,
  mass: 0.75,
};
