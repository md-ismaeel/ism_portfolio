import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], input, textarea, select, label, [data-cursor="hover"]';

/**
 * A soft ring that trails the native cursor and swells over interactive
 * elements. Positions live in motion values, so moving the mouse never
 * re-renders React. Only enabled for precise pointers without reduced motion.
 */
export function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [visible, setVisible] = useState(false);
    const [pressed, setPressed] = useState(false);

    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
    const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

    useEffect(() => {
        const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
        const update = () => setEnabled(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const onMove = (e: PointerEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            setVisible(true);
        };
        const onOver = (e: PointerEvent) => {
            const target = e.target as Element | null;
            setHovering(Boolean(target?.closest?.(INTERACTIVE)));
        };
        const onLeave = () => setVisible(false);
        const onDown = () => setPressed(true);
        const onUp = () => setPressed(false);

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);

        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            document.documentElement.removeEventListener("pointerleave", onLeave);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
        };
    }, [enabled, x, y]);

    if (!enabled) return null;

    const size = hovering ? 56 : 30;

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[200] rounded-full border border-white bg-white mix-blend-difference"
            style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
            animate={{
                width: size,
                height: size,
                opacity: visible ? 1 : 0,
                scale: pressed ? 0.85 : 1,
                backgroundColor: hovering ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
            }}
            transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.4 }}
        />
    );
}
