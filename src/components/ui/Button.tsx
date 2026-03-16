import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/clsx/cn";

type Variant = "primary" | "secondary" | "outline" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";
type ButtonType = "button" | "submit" | "reset";

interface ButtonProps {
    variant?: Variant;
    size?: Size;
    children: React.ReactNode;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    type?: ButtonType;
    loading?: boolean;
    icon?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "btn-outline",
    danger: "btn-danger",
    ghost: "btn-ghost",
};

const sizeClasses: Record<Size, string> = {
    sm: "text-[0.9rem] px-6 py-[0.875rem]",
    md: "text-[0.95rem] px-8 py-4",
    lg: "text-base px-10 py-5",
};

interface Ripple {
    x: number;
    y: number;
    id: number;
}

export default function Button({
    children,
    variant = "primary",
    size = "md",
    className = "",
    onClick,
    disabled = false,
    type = "button",
    loading = false,
    icon,
}: ButtonProps): React.JSX.Element {
    const [ripples, setRipples] = React.useState<Ripple[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
        if (disabled || loading) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const newRipple: Ripple = { x, y, id: Date.now() };

        setRipples((prev) => [...prev, newRipple]);

        setTimeout(() => {
            setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
        }, 600);

        onClick?.(e);
    };

    const isDisabled = disabled || loading;

    return (
        <motion.button
            onClick={handleClick}
            disabled={isDisabled}
            type={type}
            className={cn(
                "btn relative overflow-hidden w-full",
                variantClasses[variant],
                sizeClasses[size],
                isDisabled ? "opacity-60 cursor-not-allowed" : "",
                className
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={!isDisabled ? { y: -4, scale: 1.05 } : undefined}
            whileTap={!isDisabled ? { scale: 0.95 } : undefined}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            {ripples.map((ripple) => (
                <motion.span
                    key={ripple.id}
                    className="absolute rounded-full bg-white/40 pointer-events-none"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        x: "-50%",
                        y: "-50%",
                    }}
                    initial={{ width: 0, height: 0, opacity: 1 }}
                    animate={{ width: 300, height: 300, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />
            ))}

            <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                    <motion.span
                        className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                ) : (
                    icon ?? null
                )}
                {children}
            </span>
        </motion.button>
    );
}