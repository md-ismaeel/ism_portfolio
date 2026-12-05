import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { categoryConfig, getSkillsByCategory } from "@/data/skills";
import { SkillTile } from "@/components/cards/SkillCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Reveal } from "@/components/motion/Reveal";

type CategoryKey = keyof typeof categoryConfig;

export default function Skills() {
    const categories = Object.keys(categoryConfig) as CategoryKey[];
    const [selected, setSelected] = useState<CategoryKey>(categories[0]);
    const gridRef = useRef<HTMLDivElement>(null);
    const gridInView = useInView(gridRef, { once: true, amount: 0.2 });

    const tabs: TabItem<CategoryKey>[] = categories.map((key) => ({
        value: key,
        label: categoryConfig[key].title,
        icon: categoryConfig[key].icon,
        count: getSkillsByCategory(key).length,
    }));

    const skills = getSkillsByCategory(selected);

    return (
        <section id="skills" className="relative section-y overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="aurora-blob top-1/3 -left-60 size-[28rem] opacity-50" style={{ background: "var(--aurora-2)" }} />
            </div>

            <div className="container-wide">
                <SectionHeading
                    index="01"
                    eyebrow="Skills & expertise"
                    title="The toolkit I use to"
                    accent="build products"
                    description="From pixel-perfect interfaces to the APIs and databases behind them. Here is what I reach for every day."
                />

                <Reveal className="mb-10 flex justify-center md:mb-14" blur={false}>
                    <Tabs items={tabs} value={selected} onChange={setSelected} layoutId="skills-tab" />
                </Reveal>

                <motion.div
                    ref={gridRef}
                    layout
                    className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
                >
                    <AnimatePresence mode="popLayout">
                        {skills.map((skill, index) => (
                            <SkillTile
                                key={`${selected}-${skill.name}`}
                                skill={skill}
                                index={index}
                                visible={gridInView}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
