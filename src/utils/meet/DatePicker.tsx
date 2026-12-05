import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { getDaysInMonth, getFirstDayOfMonth, months } from "@/utils/index";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface DatePickerProps {
    selectedDate: string;
    onSelect: (date: string) => void;
}

const toKey = (year: number, month: number, day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

export const DatePicker = ({ selectedDate, onSelect }: DatePickerProps) => {
    const today = new Date();
    const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate());

    const [isOpen, setIsOpen] = useState(false);
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth());
    const [direction, setDirection] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();

    const changeMonth = (delta: 1 | -1) => {
        setDirection(delta);
        const next = new Date(viewYear, viewMonth + delta, 1);
        setViewYear(next.getFullYear());
        setViewMonth(next.getMonth());
    };

    const handleDateClick = (day: number) => {
        onSelect(toKey(viewYear, viewMonth, day));
        setIsOpen(false);
    };

    const days = Array.from({ length: getDaysInMonth(viewYear, viewMonth) }, (_, i) => i + 1);
    const emptySlots = Array.from({ length: getFirstDayOfMonth(viewYear, viewMonth) }, (_, i) => i);

    const displayDate = selectedDate
        ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(undefined, {
              weekday: "short",
              month: "short",
              day: "numeric",
          })
        : "Pick a date";

    return (
        <div className={cn("relative w-full", isOpen ? "z-50" : "z-20")} ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-2xl border bg-background/60 px-4 py-3.5 text-sm font-medium transition-all duration-300",
                    isOpen || selectedDate
                        ? "border-primary/60 text-foreground shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
                        : "border-border text-foreground-muted hover:border-border-strong",
                )}
            >
                <span className="flex items-center gap-3">
                    <Calendar className="size-4 text-primary" />
                    {displayDate}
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
                        className="absolute top-full left-0 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-float sm:w-[320px]"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <button
                                type="button"
                                onClick={() => changeMonth(-1)}
                                disabled={isCurrentMonth}
                                aria-label="Previous month"
                                className="rounded-full p-1.5 transition-colors hover:bg-foreground/7 disabled:opacity-30 disabled:hover:bg-transparent"
                            >
                                <ChevronLeft className="size-4" />
                            </button>
                            <span className="text-sm font-semibold text-foreground">
                                {months[viewMonth]} {viewYear}
                            </span>
                            <button
                                type="button"
                                onClick={() => changeMonth(1)}
                                aria-label="Next month"
                                className="rounded-full p-1.5 transition-colors hover:bg-foreground/7"
                            >
                                <ChevronRight className="size-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 pb-1">
                            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                                <div key={i} className="py-1 text-center font-mono text-[10px] text-foreground-muted">
                                    {d}
                                </div>
                            ))}
                        </div>

                        <AnimatePresence mode="wait" initial={false} custom={direction}>
                            <motion.div
                                key={`${viewYear}-${viewMonth}`}
                                custom={direction}
                                initial={{ opacity: 0, x: direction * 24 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: direction * -24 }}
                                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                                className="grid grid-cols-7 gap-1"
                            >
                                {emptySlots.map((i) => (
                                    <div key={`empty-${i}`} />
                                ))}
                                {days.map((day) => {
                                    const key = toKey(viewYear, viewMonth, day);
                                    const isSelected = selectedDate === key;
                                    const isPast = key < todayKey;
                                    const isToday = key === todayKey;

                                    return (
                                        <button
                                            key={day}
                                            type="button"
                                            disabled={isPast}
                                            onClick={() => handleDateClick(day)}
                                            className={cn(
                                                "relative flex aspect-square items-center justify-center rounded-full text-xs font-medium transition-all duration-200",
                                                isSelected
                                                    ? "bg-foreground text-background"
                                                    : "text-foreground hover:bg-foreground/8",
                                                isPast && "cursor-not-allowed text-foreground-muted/50 hover:bg-transparent",
                                            )}
                                        >
                                            {day}
                                            {isToday && !isSelected && (
                                                <span className="absolute bottom-1 size-1 rounded-full bg-primary" />
                                            )}
                                        </button>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
