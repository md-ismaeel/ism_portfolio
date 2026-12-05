// Shared easing curves for the redesigned UI.
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

export const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 34 } as const;
export const SPRING_SOFT = { type: "spring", stiffness: 160, damping: 20, mass: 0.6 } as const;
