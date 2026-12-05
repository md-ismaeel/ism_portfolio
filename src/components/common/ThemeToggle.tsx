import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

export function ThemeToggle({ className }: { className?: string }) {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={cn(
                "relative flex size-10 items-center justify-center overflow-hidden rounded-full text-foreground-secondary transition-colors duration-300 hover:bg-foreground/6 hover:text-foreground",
                className,
            )}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={theme}
                    className="flex"
                    initial={{ y: 22, rotate: -90, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    exit={{ y: -22, rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                >
                    {isDark ? <Moon className="size-[1.1rem]" /> : <Sun className="size-[1.1rem]" />}
                </motion.span>
            </AnimatePresence>
        </button>
    );
}
