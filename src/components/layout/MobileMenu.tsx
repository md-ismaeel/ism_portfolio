import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { navigation, SITE_CONFIG, socialLinks } from "@/data/constants";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import { cn } from "@/lib/clsx/cn";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/motion/ease";

const menuLinks = [...navigation, { name: "Contact", href: "/contact" }];

export function MobileMenu({ className }: { className?: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();

    // Close whenever the route changes (e.g. browser back/forward).
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setIsOpen(false);
    }

    useEffect(() => {
        if (!isOpen) return;
        lockScroll();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        window.addEventListener("keydown", onKey);
        return () => {
            unlockScroll();
            window.removeEventListener("keydown", onKey);
        };
    }, [isOpen]);

    return (
        <div className={cn("md:hidden", className)}>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
                aria-expanded={isOpen}
                className="flex size-10 flex-col items-center justify-center gap-[5px] rounded-full bg-foreground text-background"
            >
                <span className="h-[1.5px] w-4 rounded-full bg-current" />
                <span className="h-[1.5px] w-4 rounded-full bg-current" />
            </button>

            {createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            key="mobile-menu"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Site menu"
                            className="fixed inset-0 z-[70] flex flex-col bg-background"
                            initial={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.4rem)" }}
                            animate={{ clipPath: "circle(150% at calc(100% - 2.6rem) 2.4rem)" }}
                            exit={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.4rem)" }}
                            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
                        >
                            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70" />

                            {/* Top bar mirrors the header so the swap feels seamless */}
                            <div className="container-wide relative flex items-center justify-between pt-3 sm:pt-4">
                                <div className="py-2 pl-2.5">
                                    <Logo onClick={() => setIsOpen(false)} />
                                </div>
                                <div className="flex items-center gap-1.5 pr-2">
                                    <ThemeToggle />
                                    <button
                                        type="button"
                                        onClick={() => setIsOpen(false)}
                                        aria-label="Close menu"
                                        className="flex size-10 items-center justify-center rounded-full bg-foreground text-background"
                                    >
                                        <X className="size-4" />
                                    </button>
                                </div>
                            </div>

                            <nav aria-label="Mobile" className="container-wide relative flex flex-1 flex-col justify-center gap-1">
                                {menuLinks.map((item, i) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <div key={item.href} className="overflow-hidden">
                                            <motion.div
                                                initial={{ y: "110%" }}
                                                animate={{ y: "0%" }}
                                                exit={{ y: "110%", transition: { duration: 0.3 } }}
                                                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.25 + i * 0.06 }}
                                            >
                                                <NavLink
                                                    to={item.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="group flex items-baseline gap-4 py-1.5"
                                                >
                                                    <span className="font-mono text-xs text-foreground-muted">
                                                        {String(i + 1).padStart(2, "0")}
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            "text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.045em] transition-colors duration-300",
                                                            isActive
                                                                ? "serif-italic gradient-text font-normal"
                                                                : "text-foreground group-hover:text-primary",
                                                        )}
                                                    >
                                                        {item.name}
                                                    </span>
                                                </NavLink>
                                            </motion.div>
                                        </div>
                                    );
                                })}
                            </nav>

                            <motion.div
                                className="container-wide relative flex flex-col gap-5 pb-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.55 }}
                            >
                                <a
                                    href={`mailto:${SITE_CONFIG.author.email}`}
                                    className="inline-flex items-center gap-2 text-sm text-foreground-secondary"
                                >
                                    {SITE_CONFIG.author.email}
                                    <ArrowUpRight className="size-4" />
                                </a>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            target={link.href.startsWith("http") ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className="eyebrow transition-colors hover:text-foreground"
                                        >
                                            {link.name}
                                        </a>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body,
            )}
        </div>
    );
}
