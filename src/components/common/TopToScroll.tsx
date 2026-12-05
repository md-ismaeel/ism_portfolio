import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { scrollToTop } from "@/lib/smooth-scroll";
import { EASE_OUT_EXPO } from "@/motion/ease";

/** Back-to-top button whose ring fills with scroll progress. */
export default function TopToScroll() {
    const { scrollY, scrollYProgress } = useScroll();
    const [visible, setVisible] = useState(false);
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

    useMotionValueEvent(scrollY, "change", (latest) => {
        setVisible(latest > window.innerHeight * 0.9);
    });

    return (
        <AnimatePresence>
            {visible && (
                <motion.button 
                    type="button"
                    onClick={() => scrollToTop()}
                    aria-label="Scroll to top"
                    className="group fixed right-5 bottom-5 z-40 flex size-12 items-center justify-center rounded-full glass shadow-card sm:right-7 sm:bottom-7"
                    initial={{ opacity: 0, scale: 0.6, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6, y: 20 }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="22" fill="none" stroke="var(--border)" strokeWidth="1.5" />
                        <motion.circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            stroke="var(--primary)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            style={{ pathLength: progress }}
                        />
                    </svg>
                    <ArrowUp className="size-4 text-foreground transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
