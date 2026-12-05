import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experiences } from "@/data/experience";
import { ExperienceCard } from "@/components/cards/ExperienceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT_EXPO } from "@/motion/ease";

export default function Experience() {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const timelineRef = useRef<HTMLDivElement>(null);

    // The timeline line draws itself as you scroll through the section.
    const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

    const toggleExpanded = (id: string) => setExpandedId((prev) => (prev === id ? null : id));

    return (
        <section id="experience" className="relative section-y overflow-hidden">
            <div className="container-wide">
                <SectionHeading
                    index="03"
                    eyebrow="Experience"
                    title="Where I've been"
                    accent="building"
                    description="A journey through my career so far: the teams I've worked with, what I shipped and what I learned."
                />

                <div ref={timelineRef} className="relative mx-auto max-w-4xl">
                    {/* Track + animated progress */}
                    <div className="absolute top-2 bottom-2 left-[11px] w-px bg-border md:left-[15px]" />
                    <motion.div
                        className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-linear-to-b from-primary via-accent to-highlight md:left-[15px]"
                        style={{ scaleY: lineScale }}
                    />

                    <div className="flex flex-col gap-10 md:gap-14">
                        {experiences.map((experience, index) => (
                            <div key={experience.id} className="relative pl-10 md:pl-16">
                                {/* Node */}
                                <motion.span
                                    className="absolute top-8 left-0 flex size-[23px] items-center justify-center rounded-full border border-border bg-background md:size-[31px]"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true, amount: 1 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <span
                                        className={
                                            experience.current
                                                ? "pulse-dot bg-primary"
                                                : "size-2 rounded-full bg-foreground-muted"
                                        }
                                    />
                                </motion.span>

                                <motion.span
                                    className="eyebrow mb-3 block"
                                    initial={{ opacity: 0, y: 8 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                                >
                                    {String(index + 1).padStart(2, "0")} · {experience.current ? "Now" : "Previously"}
                                </motion.span>

                                <ExperienceCard
                                    experience={experience}
                                    index={index}
                                    isExpanded={expandedId === experience.id}
                                    onToggle={() => toggleExpanded(experience.id)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
