import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion } from "motion/react";
import { roles, SITE_CONFIG } from "@/data/constants";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import { hasSeenIntro, INTRO_STORAGE_KEY, markIntroDone } from "@/lib/intro-store";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/motion/ease";

/** Short counter + name reveal, then a curtain wipe. Shown once per browser session. */
export default function PortfolioIntro() {
    const [show, setShow] = useState(() => !hasSeenIntro());
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!show) return;
        lockScroll();
        let exitTimer: ReturnType<typeof setTimeout>;

        const controls = animate(0, 100, {
            duration: 1.6,
            ease: [0.65, 0, 0.35, 1],
            onUpdate: (v) => setCount(Math.round(v)),
            onComplete: () => {
                exitTimer = setTimeout(() => {
                    setShow(false);
                    markIntroDone(); // hero starts animating as the curtain lifts
                }, 280);
            },
        });

        return () => {
            controls.stop();
            clearTimeout(exitTimer);
            unlockScroll();
        };
    }, [show]);

    const handleExitComplete = () => {
        try {
            sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
        } catch {
            /* ignore */
        }
    };

    const letters = SITE_CONFIG.author.name.split("");

    return (
        <AnimatePresence onExitComplete={handleExitComplete}>
            {show && (
                <motion.div
                    key="intro"
                    className="fixed inset-0 z-[300] flex flex-col justify-between overflow-hidden bg-background p-6 sm:p-10"
                    exit={{ clipPath: "inset(0 0 100% 0)" }}
                    initial={{ clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.95, ease: EASE_IN_OUT }}
                >
                    <div className="pointer-events-none absolute inset-0 bg-mesh opacity-80" />

                    <div className="relative flex items-center justify-between">
                        <span className="eyebrow">Portfolio</span>
                        <span className="eyebrow">©{new Date().getFullYear()}</span>
                    </div>

                    <div className="relative flex flex-col items-center gap-5 text-center">
                        <h1 className="display-xl flex overflow-hidden py-[0.1em]" aria-label={SITE_CONFIG.author.name}>
                            {letters.map((char, i) => (
                                <motion.span
                                    key={i}
                                    aria-hidden="true"
                                    className="inline-block whitespace-pre"
                                    initial={{ y: "110%" }}
                                    animate={{ y: "0%" }}
                                    transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.1 + i * 0.045 }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </h1>
                        <motion.p
                            className="serif-italic text-xl text-foreground-secondary sm:text-2xl"
                            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.55 }}
                        >
                            {roles[0]}
                        </motion.p>
                    </div>

                    <div className="relative flex flex-col gap-4">
                        <div className="flex items-end justify-between">
                            <span className="eyebrow">Loading experience</span>
                            <span className="font-mono text-5xl font-medium tabular-nums tracking-tight text-foreground sm:text-7xl">
                                {count}
                                <span className="text-foreground-muted">%</span>
                            </span>
                        </div>
                        <div className="h-px w-full overflow-hidden bg-border">
                            <div
                                className="h-full origin-left bg-linear-to-r from-primary via-accent to-highlight"
                                style={{ transform: `scaleX(${count / 100})` }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
