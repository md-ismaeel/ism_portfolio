import type { CSSProperties } from "react";
import { skills } from "@/data/skills";
import { isMonochromeIcon } from "@/lib/icons";
import { cn } from "@/lib/clsx/cn";

/** Endless, hover-to-pause strip of the tech stack. */
export function TechMarquee({ className }: { className?: string }) {
    // Two identical runs; the track slides by exactly one run (-50%).
    const runs = [0, 1];

    return (
        <div
            className={cn("marquee border-y border-border py-5", className)}
            style={{ "--marquee-duration": "50s" } as CSSProperties}
        >
            <div className="marquee-track">
                {runs.map((run) =>
                    skills.map((skill) => (
                        <div
                            key={`${run}-${skill.name}`}
                            aria-hidden={run === 1}
                            className="flex items-center gap-3 pr-12 text-foreground-secondary"
                        >
                            <span
                                className={cn(
                                    "size-6 shrink-0 [&>svg]:size-full",
                                    isMonochromeIcon(skill.icon) && "dark:invert",
                                )}
                                dangerouslySetInnerHTML={{ __html: skill.icon ?? "" }}
                            />
                            <span className="text-lg font-medium tracking-tight whitespace-nowrap">{skill.name}</span>
                            <span className="pl-9 text-sm text-foreground-muted">✦</span>
                        </div>
                    )),
                )}
            </div>
        </div>
    );
}
