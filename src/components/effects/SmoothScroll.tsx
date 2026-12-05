import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenis } from "@/lib/smooth-scroll";

/** Inertia-based smooth scrolling. Disabled for users who prefer reduced motion. */
export function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const instance = new Lenis({
            autoRaf: true,
            lerp: 0.1,
            wheelMultiplier: 1,
            anchors: true,
        });
        setLenis(instance);

        return () => {
            instance.destroy();
            setLenis(null);
        };
    }, []);

    return null;
}
