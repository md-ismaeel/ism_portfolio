import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { footerLinks, SITE_CONFIG, socialLinks } from "@/data/constants";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import { scrollToTop } from "@/lib/smooth-scroll";

export function Footer() {
    const currentYear = new Date().getFullYear();
    const [copied, setCopied] = useState(false);
    const footerRef = useRef<HTMLElement>(null);

    // The giant name drifts up as the footer scrolls into view.
    const { scrollYProgress } = useScroll({ target: footerRef, offset: ["start end", "end end"] });
    const nameY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(SITE_CONFIG.author.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${SITE_CONFIG.author.email}`;
        }
    };

    return (
        <footer ref={footerRef} className="relative overflow-hidden border-t border-border" role="contentinfo">
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-60" />

            <div className="container-wide relative pt-24 md:pt-32">
                {/* Call to action */}
                <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                    <div className="flex flex-col gap-6">
                        <Reveal blur={false} y={12}>
                            <span className="eyebrow inline-flex items-center gap-3">
                                <span className="pulse-dot" />
                                Have a project in mind?
                            </span>
                        </Reveal>
                        <h2 className="display-xl max-w-4xl">
                            <SplitWords text="Let's work" />{" "}
                            <SplitWords text="together" wordClassName="serif-italic gradient-text pr-[0.08em]" delay={0.14} />
                        </h2>
                    </div>

                    <Reveal delay={0.2} className="shrink-0">
                        <Magnetic strength={0.4}>
                            <NavLink
                                to="/contact"
                                className="group relative flex size-36 items-center justify-center overflow-hidden rounded-full bg-foreground text-background md:size-44"
                            >
                                <span className="absolute inset-0 translate-y-full rounded-full bg-linear-to-br from-primary to-accent transition-transform duration-700 ease-out-expo group-hover:translate-y-0" />
                                <span className="relative flex flex-col items-center gap-1 text-sm font-medium group-hover:text-white">
                                    <ArrowUpRight className="size-6 transition-transform duration-700 ease-out-expo group-hover:rotate-45" />
                                    Get in touch
                                </span>
                            </NavLink>
                        </Magnetic>
                    </Reveal>
                </div>

                {/* Email */}
                <Reveal delay={0.1} className="mt-14 md:mt-20">
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={`mailto:${SITE_CONFIG.author.email}`}
                            className="link-underline heading-md text-foreground-secondary transition-colors hover:text-foreground"
                        >
                            {SITE_CONFIG.author.email}
                        </a>
                        <button
                            type="button"
                            onClick={copyEmail}
                            aria-label="Copy email address"
                            className="chip transition-colors hover:text-foreground"
                        >
                            {copied ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
                            {copied ? "Copied" : "Copy"}
                        </button>
                    </div>
                </Reveal>

                {/* Link columns */}
                <div className="mt-16 grid grid-cols-2 gap-10 border-t border-border pt-10 sm:grid-cols-3">
                    {footerLinks.map((group) => (
                        <div key={group.title} className="flex flex-col gap-4">
                            <span className="eyebrow">{group.title}</span>
                            <ul className="flex flex-col gap-2.5">
                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <NavLink
                                            to={link.href}
                                            className="link-underline text-sm text-foreground-secondary transition-colors hover:text-foreground"
                                        >
                                            {link.name}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="flex flex-col gap-4">
                        <span className="eyebrow">Socials</span>
                        <ul className="flex flex-col gap-2.5">
                            {socialLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        target={link.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 text-sm text-foreground-secondary transition-colors hover:text-foreground"
                                    >
                                        <span className="link-underline">{link.name}</span>
                                        <ArrowUpRight className="size-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
                        <span className="eyebrow">Status</span>
                        <p className="text-sm leading-relaxed text-foreground-secondary">
                            Open to freelance projects and full-time roles. I usually reply within 24 hours.
                        </p>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-foreground-muted">
                        © {currentYear} {SITE_CONFIG.author.name}. Built with React &amp; Motion.
                    </p>
                    <button
                        type="button"
                        onClick={() => scrollToTop()}
                        className="group inline-flex items-center gap-2 text-xs text-foreground-muted transition-colors hover:text-foreground"
                    >
                        Back to top
                        <span className="flex size-7 items-center justify-center rounded-full border border-border transition-colors group-hover:border-border-strong">
                            <ArrowUp className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
                        </span>
                    </button>
                </div>
            </div>

            {/* Giant outlined name */}
            {/* <div aria-hidden="true" className="relative -mb-[1vw] overflow-hidden select-none">
                <motion.p
                    style={{ y: nameY }}
                    className="text-outline text-center text-[4vw] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap"
                >
                    {SITE_CONFIG.author.name}
                </motion.p>
            </div> */}
        </footer>
    );
}
