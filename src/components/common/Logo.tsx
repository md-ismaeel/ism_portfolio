import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/data/constants";

export function Logo({ onClick }: { onClick?: () => void }) {
    return (
        <Link
            to="/"
            onClick={onClick}
            aria-label={`${SITE_CONFIG.name}, home`}
            className="group flex items-center gap-3 rounded-full pr-2"
        >
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                <img
                    src={SITE_CONFIG.portfolio}
                    alt=""
                    className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-6"
                />
            </span>
            <span className="flex flex-col gap-1 leading-none">
                <span className="text-[0.95rem] font-semibold tracking-tight text-foreground">{SITE_CONFIG.name}</span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-foreground-muted">
                    Full-stack dev
                </span>
            </span>
        </Link>
    );
}
