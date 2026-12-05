import { useSyncExternalStore } from "react";

export const INTRO_STORAGE_KEY = "intro-seen";

export function hasSeenIntro() {
    try {
        return sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
        return false;
    }
}

// Lets the hero hold its entrance animation until the intro curtain lifts.
let introDone = hasSeenIntro();
const listeners = new Set<() => void>();

export function markIntroDone() {
    if (introDone) return;
    introDone = true;
    listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

export function useIntroDone() {
    return useSyncExternalStore(subscribe, () => introDone, () => true);
}
