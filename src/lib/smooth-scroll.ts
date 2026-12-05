import type Lenis from "lenis";

// One Lenis instance for the whole app, created by <SmoothScroll />.
let lenis: Lenis | null = null;
let lockCount = 0;

export const setLenis = (instance: Lenis | null) => {
    lenis = instance;
    // Honour a lock taken before Lenis existed (e.g. by the intro screen).
    if (instance && lockCount > 0) instance.stop();
};

export const getLenis = () => lenis;

export function scrollToTop(immediate = false) {
    if (lenis) {
        lenis.scrollTo(0, { immediate, force: true });
    } else {
        window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
    }
}

/** Freeze page scrolling (modals, menus, intro). Calls are reference-counted. */
export function lockScroll() {
    lockCount += 1;
    if (lockCount === 1) {
        lenis?.stop();
        document.documentElement.style.overflow = "hidden";
    }
}

export function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
        lenis?.start();
        document.documentElement.style.overflow = "";
    }
}

