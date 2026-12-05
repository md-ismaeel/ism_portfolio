import type { ReactNode } from "react";
import { cn } from "@/lib/clsx/cn";
import { Reveal, SplitWords } from "@/components/motion/Reveal";

interface SectionHeadingProps {
    index?: string;
    eyebrow: string;
    title: string;
    /** Rendered in italic serif with the brand gradient after the title. */
    accent?: string;
    description?: ReactNode;
    align?: "center" | "left";
    className?: string;
    as?: "h1" | "h2";
}

export function SectionHeading({
    index,
    eyebrow,
    title,
    accent,
    description,
    align = "center",
    className,
    as: Heading = "h2",
}: SectionHeadingProps) {
    const titleWords = title.split(" ").length;

    return (
        <div
            className={cn(
                "relative z-10 mb-14 flex flex-col gap-6 md:mb-20",
                align === "center" ? "items-center text-center" : "items-start text-left",
                className,
            )}
        >
            <Reveal blur={false} y={12}>
                <span className="eyebrow inline-flex items-center gap-3">
                    {index && <span className="text-primary">{index}</span>}
                    <span className="h-px w-8 bg-border-strong" />
                    {eyebrow}
                </span>
            </Reveal>

            <Heading className="display-md max-w-4xl text-balance">
                <SplitWords text={title} />
                {accent && (
                    <>
                        {" "}
                        <SplitWords
                            text={accent}
                            wordClassName="serif-italic gradient-text pr-[0.08em]"
                            delay={titleWords * 0.07}
                        />
                    </>
                )}
            </Heading>

            {description && (
                <Reveal delay={0.25} className={cn("max-w-2xl", align === "center" && "mx-auto")}>
                    <p className="body-lg text-pretty">{description}</p>
                </Reveal>
            )}
        </div>
    );
}
