import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { navigation } from "@/data/constants";
import { cn } from "@/lib/clsx/cn";
import { SPRING_SNAPPY } from "@/motion/ease";

interface NavigationProps {
    className?: string;
    onItemClick?: () => void;
}

export function Navigation({ className, onItemClick }: NavigationProps) {
    const { pathname } = useLocation();
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <nav
            aria-label="Primary"
            className={cn("relative flex items-center gap-0.5", className)}
            onMouseLeave={() => setHovered(null)}
        >
            {navigation.map((item) => {
                const isActive = pathname === item.href;

                return (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        onClick={onItemClick}
                        onMouseEnter={() => setHovered(item.href)}
                        onFocus={() => setHovered(item.href)}
                        className={cn(
                            "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 lg:px-4",
                            isActive ? "text-foreground" : "text-foreground-muted hover:text-foreground",
                        )}
                    >
                        {/* Hover pill glides between items */}
                        {hovered === item.href && (
                            <motion.span
                                layoutId="nav-hover"
                                className="absolute inset-0 rounded-full bg-foreground/7"
                                transition={SPRING_SNAPPY}
                            />
                        )}
                        {/* Active indicator dot */}
                        {isActive && (
                            <motion.span
                                layoutId="nav-active"
                                className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-primary shadow-glow"
                                transition={SPRING_SNAPPY}
                            />
                        )}
                        <span className="relative z-10">{item.name}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}
