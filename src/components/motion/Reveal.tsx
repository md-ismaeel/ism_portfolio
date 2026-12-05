import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    blur?: boolean;
    amount?: number;
}

/** Fades, lifts and un-blurs its children the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 28, blur = true, amount = 0.3 }: RevealProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y, filter: blur ? "blur(10px)" : "blur(0px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay }}
        >
            {children}
        </motion.div>
    );
}

interface SplitWordsProps {
    text: string;
    className?: string;
    wordClassName?: string;
    delay?: number;
    stagger?: number;
    /**
     * Controls when the words animate. Leave undefined to play when they
     * scroll into view; pass a boolean to play only once it becomes true.
     */
    play?: boolean;
}

/** Masked word-by-word slide-up reveal, the signature heading animation. */
export function SplitWords({
    text,
    className,
    wordClassName,
    delay = 0,
    stagger = 0.07,
    play,
}: SplitWordsProps) {
    const words = text.split(" ").filter(Boolean);

    // The in-view check lives on the unclipped wrapper: each word starts
    // pushed outside its overflow mask, so it can never "intersect" itself.
    const trigger =
        play === undefined
            ? { whileInView: "shown", viewport: { once: true, amount: 0.4 } }
            : { animate: play ? "shown" : "hidden" };

    return (
        <motion.span className={className} initial="hidden" {...trigger}>
            <span className="sr-only">{text}</span>
            {words.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden="true">
                    <span className="inline-block overflow-hidden py-[0.12em] -my-[0.12em] align-bottom">
                        <motion.span
                            className={cn("inline-block origin-bottom-left will-change-transform", wordClassName)}
                            variants={wordVariants}
                            custom={delay + i * stagger}
                        >
                            {word}
                        </motion.span>
                    </span>
                    {i < words.length - 1 && " "}
                </span>
            ))}
        </motion.span>
    );
}

const wordVariants: Variants = {
    hidden: { y: "115%", rotate: 4 },
    shown: (delay: number) => ({
        y: "0%",
        rotate: 0,
        transition: { duration: 1.05, ease: EASE_OUT_EXPO, delay },
    }),
};
