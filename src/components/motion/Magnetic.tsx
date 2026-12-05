import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/clsx/cn";

interface MagneticProps {
    children: ReactNode;
    className?: string;
    /** How far the element follows the cursor, as a fraction of the offset. */
    strength?: number;
}

/** Pulls its child towards the mouse pointer while hovered, then springs back. */
export function Magnetic({ children, className, strength = 0.3 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
    const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

    const handleMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={cn("inline-flex", className)}
            style={{ x: springX, y: springY }}
            onPointerMove={handleMove}
            onPointerLeave={reset}
        >
            {children}
        </motion.div>
    );
}
