import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/clsx/cn";
import { SPRING_SNAPPY } from "@/motion/ease";

interface DurationOptionProps {
    value: number;
    label: string;
    isSelected: boolean;
    onClick: (value: number) => void;
}

/** One segment of the duration switch; the highlight slides between options. */
export const DurationOption = ({ value, label, isSelected, onClick }: DurationOptionProps) => (
    <button
        type="button"
        role="radio"
        aria-checked={isSelected}
        onClick={() => onClick(value)}
        className={cn(
            "relative flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-colors duration-300",
            isSelected ? "text-background" : "text-foreground-secondary hover:text-foreground",
        )}
    >
        {isSelected && (
            <motion.span
                layoutId="meet-duration"
                className="absolute inset-0 rounded-full bg-foreground shadow-card"
                transition={SPRING_SNAPPY}
            />
        )}
        <Clock className="relative z-10 size-4" />
        <span className="relative z-10">{label}</span>
    </button>
);
