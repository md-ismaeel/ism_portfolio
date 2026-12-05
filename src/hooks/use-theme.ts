import { useCallback, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";

export type Theme = "light" | "dark";

// The <html> class is the single source of truth (index.html sets it before
// first paint), so every component that calls useTheme stays in sync.
const getTheme = (): Theme =>
    document.documentElement.classList.contains("dark") ? "dark" : "light";

const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
};

const applyTheme = (theme: Theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
        localStorage.setItem("theme", theme);
    } catch {
        /* storage unavailable: theme still applies for this visit */
    }
};

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);

    // Circular reveal from the click point using the View Transitions API,
    // falling back to an instant switch where unsupported.
    const toggleTheme = useCallback((event?: MouseEvent) => {
        const next: Theme = getTheme() === "dark" ? "light" : "dark";
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!("startViewTransition" in document) || reduceMotion) {
            applyTheme(next);
            return;
        }

        const x = event?.clientX ?? window.innerWidth - 40;
        const y = event?.clientY ?? 40;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = document.startViewTransition(() => applyTheme(next));
        transition.ready
            .then(() => {
                document.documentElement.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    {
                        duration: 700,
                        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                        pseudoElement: "::view-transition-new(root)",
                    },
                );
            })
            .catch(() => {
                /* transition skipped: the theme is already applied */
            });
    }, []);

    return { theme, toggleTheme, mounted: true };
}
