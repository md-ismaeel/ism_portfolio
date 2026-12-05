import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
    AnimatePresence,
    motion,
    useMotionTemplate,
    useMotionValue,
    useScroll,
    useTransform,
} from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { roles, SITE_CONFIG, socialLinks } from "@/data/constants";
import { experiences } from "@/data/experience";
import { AllProjects } from "@/data/projects";
import { skills } from "@/data/skills";
import { SocialLink, type SocialLinkProps } from "@/components/common/SocialLink";
import { SplitWords } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { TechMarquee } from "@/components/sections/TechMarquee";
import Button from "@/components/ui/Button";
import { useTilt } from "@/hooks/use-pointer-effects";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useIntroDone } from "@/lib/intro-store";
import { isMonochromeIcon } from "@/lib/icons";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

const fadeUp = (ready: boolean, delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 1, ease: EASE_OUT_EXPO, delay },
});

export default function About() {
    const ready = useIntroDone();
    // The scroll-away effect only suits desktop, where the hero fits one screen.
    const isDesktop = useMediaQuery("(min-width: 1024px)");
    const sectionRef = useRef<HTMLElement>(null);

    // Content drifts and fades as the hero scrolls away.
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    // Soft spotlight that follows the cursor across the hero.
    const mx = useMotionValue(-1000);
    const my = useMotionValue(-1000);
    const spotlight = useMotionTemplate`radial-gradient(650px circle at ${mx}px ${my}px, color-mix(in oklab, var(--primary) 11%, transparent), transparent 60%)`;

    const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
    };

    return (
        <section
            ref={sectionRef}
            id="about"
            onPointerMove={handlePointerMove}
            className="relative isolate flex min-h-svh flex-col overflow-hidden pt-28 sm:pt-32"
        >
            {/* Background layers */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-grid" />
                <div className="aurora-blob -top-48 -left-40 size-[34rem]" style={{ background: "var(--aurora-1)" }} />
                <div
                    className="aurora-blob top-1/4 -right-48 size-[30rem]"
                    style={{ background: "var(--aurora-2)", animationDelay: "-7s" }}
                />
                <div
                    className="aurora-blob -bottom-48 left-1/3 size-[26rem]"
                    style={{ background: "var(--aurora-3)", animationDelay: "-14s" }}
                />
                <motion.div className="absolute inset-0" style={{ background: spotlight }} />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-background" />
            </div>

            <motion.div
                style={isDesktop ? { y: contentY, opacity: contentOpacity } : undefined}
                className="container-wide relative grid flex-1 items-center gap-16 pt-2 pb-12 lg:grid-cols-[1.3fr_1fr] lg:gap-10"
            >
                {/* Copy */}
                <div className="flex flex-col items-start gap-6">
                    <motion.span {...fadeUp(ready, 0.15)} className="chip glass bg-surface py-1.5 pr-3.5 pl-2.5">
                        <span className="pulse-dot" />
                        Available for new opportunities
                    </motion.span>

                    <h1 className="display-xl">
                        <SplitWords
                            text="Hi, I'm"
                            play={ready}
                            delay={0.2}
                            wordClassName="serif-italic font-normal text-foreground-secondary pr-[0.06em]"
                        />
                        <br />
                        <SplitWords text={SITE_CONFIG.author.name} play={ready} delay={0.34} />
                    </h1>

                    <motion.div {...fadeUp(ready, 0.55)} className="display-sm flex flex-wrap items-baseline gap-x-3">
                        <span className="text-foreground-secondary">I'm a</span>
                        <RotatingWords words={roles} />
                    </motion.div>

                    <motion.p {...fadeUp(ready, 0.68)} className="body-lg max-w-xl text-pretty">
                        {SITE_CONFIG.description}
                    </motion.p>

                    <motion.div {...fadeUp(ready, 0.8)} className="flex flex-wrap items-center gap-3">
                        <Magnetic>
                            <Button href="/contact" size="lg" iconRight={<ArrowUpRight className="size-[1.1rem]" />}>
                                Get in touch
                            </Button>
                        </Magnetic>
                        <Magnetic>
                            <Button
                                href={SITE_CONFIG.resumeLink}
                                variant="secondary"
                                size="lg"
                                icon={<Download className="size-[1.1rem]" />}
                            >
                                Download CV
                            </Button>
                        </Magnetic>
                    </motion.div>

                    <motion.div {...fadeUp(ready, 0.92)} className="flex items-center gap-4 pt-2">
                        <span className="eyebrow hidden sm:inline">Find me on</span>
                        <span className="hidden h-px w-8 bg-border-strong sm:inline" />
                        <div className="flex gap-2.5">
                            {socialLinks.map((link: SocialLinkProps, i: number) => (
                                <SocialLink key={link.name} link={link} index={i} />
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Portrait */}
                <Portrait ready={ready} />
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : undefined}
                transition={{ duration: 1.2, delay: 1.1 }}
            >
                <TechMarquee className="bg-background/40 backdrop-blur-sm" />
            </motion.div>
        </section>
    );
}

/** Cycles through roles with a masked slide + blur. */
function RotatingWords({ words }: { words: string[] }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2800);
        return () => clearInterval(id);
    }, [words.length]);

    return (
        <>
            <span className="sr-only">{words.join(", ")}</span>
            <span aria-hidden="true" className="relative inline-grid overflow-hidden py-[0.12em] -my-[0.12em]">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={words[index]}
                        className="serif-italic gradient-text gradient-text-animated col-start-1 row-start-1 pr-[0.1em] font-normal whitespace-nowrap"
                        initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                    >
                        {words[index]}
                    </motion.span>
                </AnimatePresence>
            </span>
        </>
    );
}

const findSkill = (name: string) => skills.find((s) => s.name === name);

function Portrait({ ready }: { ready: boolean }) {
    const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt(7);
    const current = experiences.find((e) => e.current) ?? experiences[0];

    return (
        <motion.div
            className="relative mx-auto w-full max-w-[19rem] perspective-[1200px] sm:max-w-[23rem] lg:mr-0"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay: 0.45 }}
        >
            <motion.div
                className="relative transform-3d"
                style={{ rotateX, rotateY }}
                onPointerMove={onPointerMove}
                onPointerLeave={onPointerLeave}
            >
                {/* Glow + spinning gradient border */}
                <div className="conic-ring absolute -inset-4 rounded-[2.6rem] opacity-35 blur-2xl" />
                <div className="conic-ring relative rounded-[2rem] p-[1.5px]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-card">
                        <img
                            src={SITE_CONFIG.avatar}
                            alt={`Portrait of ${SITE_CONFIG.author.name}`}
                            className="size-full scale-105 object-cover object-[50%_25%]"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/5 to-transparent" />

                        {current && (
                            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/35 p-2.5 text-white backdrop-blur-md">
                                <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                                    <img src={current.logo} alt="" className="size-full object-contain" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block truncate text-sm font-semibold">{current.position}</span>
                                    <span className="block truncate text-xs text-white/70">@ {current.company}</span>
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Floating chips sit in front of the card for depth */}
                <FloatingChip ready={ready} delay={1} className="top-8 -left-8 sm:-left-14" depth={60} duration={6}>
                    <SkillIcon name="React" />
                    React
                </FloatingChip>
                <FloatingChip ready={ready} delay={1.12} className="top-[38%] -right-6 sm:-right-12" depth={80} duration={7.5}>
                    <SkillIcon name="Node.js" />
                    Node.js
                </FloatingChip>
                <FloatingChip ready={ready} delay={1.24} className="bottom-24 -left-6 sm:-left-16" depth={50} duration={8}>
                    <span className="font-mono text-base font-semibold text-foreground">{AllProjects.length}+</span>
                    projects shipped
                </FloatingChip>
            </motion.div>
        </motion.div>
    );
}

function SkillIcon({ name }: { name: string }) {
    const skill = findSkill(name);
    if (!skill?.icon) return null;
    return (
        <span
            className={cn("size-4 [&>svg]:size-full", isMonochromeIcon(skill.icon) && "dark:invert")}
            dangerouslySetInnerHTML={{ __html: skill.icon }}
        />
    );
}

interface FloatingChipProps {
    children: ReactNode;
    className?: string;
    ready: boolean;
    delay: number;
    depth: number;
    duration: number;
}

function FloatingChip({ children, className, ready, delay, depth, duration }: FloatingChipProps) {
    return (
        <div className={cn("absolute z-10", className)} style={{ transform: `translateZ(${depth}px)` }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
            >
                <div
                    className="chip animate-float border-border-strong bg-card/90 backdrop-blur-md gap-2 py-2 pr-3.5 pl-2.5 text-[0.8rem] text-foreground-secondary shadow-float"
                    style={{ animationDuration: `${duration}s`, animationDelay: `-${duration / 3}s` }}
                >
                    {children}
                </div>
            </motion.div>
        </div>
    );
}
