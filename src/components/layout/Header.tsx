import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Navigation } from "./Navigation";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

export function Header() {
    const { scrollY, scrollYProgress } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Hide while scrolling down, reveal as soon as the user scrolls up.
    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        setScrolled(latest > 24);
        setHidden(latest > previous && latest > 260);
    });

    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

    return (
        <>
            {/* Reading progress */}
            <motion.div
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-primary via-accent to-highlight"
                style={{ scaleX: progress }}
            />

            <motion.header
                className="fixed inset-x-0 top-0 z-50"
                initial={{ y: "-130%" }}
                animate={{ y: hidden ? "-130%" : "0%" }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
                <div className="container-wide pt-3 sm:pt-4">
                    <div
                        className={cn(
                            "flex items-center justify-between gap-4 rounded-full border py-2 pr-2 pl-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
                            scrolled ? "glass border-border shadow-card" : "border-transparent",
                        )}
                    >
                        <Logo />

                        <Navigation className="hidden md:flex" />

                        <div className="flex items-center gap-1.5">
                            <ThemeToggle className="hidden md:flex" />
                            <Button
                                href="/contact"
                                size="sm"
                                className="hidden lg:inline-flex"
                                iconRight={<ArrowUpRight className="size-4" />}
                            >
                                Let's talk
                            </Button>
                            <MobileMenu />
                        </div>
                    </div>
                </div>
            </motion.header>
        </>
    );
}
