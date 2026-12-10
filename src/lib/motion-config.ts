// Centralized MEDORA Motion Design System Tokens

export const MOTION_EASING = {
  expoOut: [0.16, 1, 0.3, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_DURATION = {
  fast: 0.22,
  page: 0.28,
  base: 0.48,
  slow: 0.7,
  ambient: 6,
};

export const MOTION_DISTANCE = {
  subtle: 12,
  standard: 20,
  editorial: 28,
};

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.07,
  editorial: 0.1,
};

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.14,
} as const;

export const PARALLAX_SPEED = {
  subtle: 8,
  medium: 14,
  editorial: 20,
};
