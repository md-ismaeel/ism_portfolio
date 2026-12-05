import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/clsx/cn";

type Variant = "primary" | "secondary" | "outline" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";
type ButtonType = "button" | "submit" | "reset";

interface ButtonProps {
    variant?: Variant;
    size?: Size;
    children: ReactNode;
    className?: string;
    onClick?: (e: MouseEvent<HTMLElement>) => void;
    disabled?: boolean;
    type?: ButtonType;
    loading?: boolean;
    /** Icon rendered before the label. */
    icon?: ReactNode;
    /** Icon rendered after the label; nudges up-right on hover. */
    iconRight?: ReactNode;
    /** Renders a link instead of a button. Internal paths use the router. */
    href?: string;
    "aria-label"?: string;
}

const variantClasses: Record<Variant, string> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "btn-outline",
    danger: "btn-danger",
    ghost: "btn-ghost",
};

const sizeClasses: Record<Size, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-[0.95rem]",
    lg: "px-8 py-4 text-base",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    className,
    onClick,
    disabled = false,
    type = "button",
    loading = false,
    icon,
    iconRight,
    href,
    "aria-label": ariaLabel,
}: ButtonProps) {
    const isDisabled = disabled || loading;

    const classes = cn(
        "btn group",
        variantClasses[variant],
        sizeClasses[size],
        isDisabled && "cursor-not-allowed opacity-50",
        className,
    );

    const content = (
        <>
            {loading ? (
                <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
                icon
            )}
            {children}
            {iconRight && (
                <span className="inline-flex transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    {iconRight}
                </span>
            )}
        </>
    );

    if (href) {
        const isExternal = /^(https?:|mailto:|tel:)/.test(href);
        if (isExternal) {
            const opensTab = href.startsWith("http");
            return (
                <a
                    href={href}
                    className={classes}
                    onClick={onClick}
                    aria-label={ariaLabel}
                    target={opensTab ? "_blank" : undefined}
                    rel={opensTab ? "noopener noreferrer" : undefined}
                >
                    {content}
                </a>
            );
        }
        return (
            <Link to={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
                {content}
            </Link>
        );
    }

    return (
        <button type={type} disabled={isDisabled} onClick={onClick} className={classes} aria-label={ariaLabel}>
            {content}
        </button>
    );
}
