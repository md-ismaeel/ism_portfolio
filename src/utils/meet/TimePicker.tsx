import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Clock } from "lucide-react";
import { generateTimeSlots } from "@/utils/index";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface TimePickerProps {
    selectedTime: string;
    onSelect: (time: string) => void;
}

const timeSlots = generateTimeSlots();

export const TimePicker = ({ selectedTime, onSelect }: TimePickerProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={cn("relative w-full", isOpen ? "z-50" : "z-20")} ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-2xl border bg-background/60 px-4 py-3.5 text-sm font-medium transition-all duration-300",
                    isOpen || selectedTime
                        ? "border-primary/60 text-foreground shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
                        : "border-border text-foreground-muted hover:border-border-strong",
                )}
            >
                <span className="flex items-center gap-3">
                    <Clock className="size-4 text-primary" />
                    {selectedTime || "Pick a time"}
                </span>
                <ChevronDown className={cn("size-4 transition-transform duration-300", isOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        className="absolute top-full left-0 mt-2 w-full origin-top rounded-2xl border border-border bg-card p-2 shadow-float"
                    >
                        <div className="eyebrow px-2 pt-1 pb-2 text-[0.62rem]">Available slots</div>
                        <div data-lenis-prevent className="grid max-h-56 grid-cols-3 gap-1 overflow-y-auto overscroll-contain">
                            {timeSlots.map((time) => (
                                <button
                                    key={time}
                                    type="button"
                                    onClick={() => {
                                        onSelect(time);
                                        setIsOpen(false);
                                    }}
                                    className={cn(
                                        "rounded-xl px-2 py-2 font-mono text-xs transition-colors",
                                        selectedTime === time
                                            ? "bg-foreground text-background"
                                            : "text-foreground-secondary hover:bg-foreground/8 hover:text-foreground",
                                    )}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
