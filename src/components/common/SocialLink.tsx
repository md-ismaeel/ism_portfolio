import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { EASE_OUT_EXPO } from "@/motion/ease";

export interface SocialLinkProps {
    name: string;
    href: string;
    icon: LucideIcon;
}

export function SocialLink({ link, index }: { link: SocialLinkProps; index: number }) {
    const opensTab = link.href.startsWith("http");

    return (
        <motion.a
            href={link.href}
            target={opensTab ? "_blank" : undefined}
            rel={opensTab ? "noopener noreferrer" : undefined}
            aria-label={`Visit ${link.name}`}
            title={link.name}
            className="group relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-surface text-foreground-secondary backdrop-blur-md transition-colors duration-500 hover:border-transparent hover:text-background"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.05 * index }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
        >
            {/* Fill that grows from the centre on hover */}
            <span className="absolute inset-0 scale-0 rounded-full bg-foreground transition-transform duration-500 ease-out-expo group-hover:scale-100" />
            <link.icon className="relative z-10 size-[1.1rem] transition-transform duration-500 ease-out-expo group-hover:scale-110" />
        </motion.a>
    );
}
