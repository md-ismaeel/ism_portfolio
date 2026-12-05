import type { PointerEvent } from "react";
import { useMotionValue, useSpring, useTransform } from "motion/react";

/** Writes the pointer position into --mx / --my so `.spotlight` can follow it. */
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

/** Spring-smoothed 3D tilt that follows the pointer across an element. */
export function useTilt(maxDegrees = 8) {
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const springConfig = { stiffness: 180, damping: 18, mass: 0.5 };

    const rotateX = useSpring(useTransform(py, [0, 1], [maxDegrees, -maxDegrees]), springConfig);
    const rotateY = useSpring(useTransform(px, [0, 1], [-maxDegrees, maxDegrees]), springConfig);

    const onPointerMove = (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
    };

    const onPointerLeave = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
