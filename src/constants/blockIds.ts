export const BLOCK = {
    HOME: 1,
    ABOUT: 2,
    PORTFOLIO: 3,
    CONTACT: 4,
} as const;

export type BlockId = typeof BLOCK[keyof typeof BLOCK];

export const NAVIGATION_DELAY_MS = 500;
