import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/clsx/cn";
import { SPRING_SNAPPY } from "@/motion/ease";

export interface TabItem<T extends string> {
    value: T;
    label: string;
    icon?: LucideIcon;
    count?: number;
}

interface TabsProps<T extends string> {
    items: TabItem<T>[];
    value: T;
    onChange: (value: T) => void;
    /** Unique per tab group so the sliding pill animates within its own group. */
    layoutId: string;
    className?: string;
}

/** Segmented control with a pill that slides to the active tab. */
export function Tabs<T extends string>({ items, value, onChange, layoutId, className }: TabsProps<T>) {
    return (
        <div
            role="tablist"
            className={cn("glass inline-flex max-w-full flex-wrap justify-center gap-1 rounded-3xl p-1.5 sm:rounded-full", className)}
        >
            {items.map((item) => {
                const active = item.value === value;
                const Icon = item.icon;

                return (
                    <button
                        key={item.value}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(item.value)}
                        className={cn(
                            "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 sm:px-5",
                            active ? "text-background" : "text-foreground-secondary hover:text-foreground",
                        )}
                    >
                        {active && (
                            <motion.span
                                layoutId={layoutId}
                                className="absolute inset-0 rounded-full bg-foreground shadow-card"
                                transition={SPRING_SNAPPY}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                            {Icon && <Icon className="size-4" />}
                            {item.label}
                            {item.count !== undefined && (
                                <span
                                    className={cn(
                                        "font-mono text-[0.7rem] tabular-nums transition-opacity",
                                        active ? "opacity-60" : "opacity-50",
                                    )}
                                >
                                    {String(item.count).padStart(2, "0")}
                                </span>
                            )}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
