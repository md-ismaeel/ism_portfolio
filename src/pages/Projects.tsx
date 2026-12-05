import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { LayoutGrid } from "lucide-react";
import type { Project } from "@/types/index";
import { AllProjects, getProjectsByCategory, projectConfig } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ProjectModal } from "@/components/cards/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Reveal } from "@/components/motion/Reveal";

type CategoryKey = keyof typeof projectConfig;
type Filter = "all" | CategoryKey;

// Featured work first in the "All" view.
const allSorted = [...AllProjects].sort((a, b) => Number(b.featured) - Number(a.featured));

export default function Projects() {
    const [filter, setFilter] = useState<Filter>("all");
    const [selected, setSelected] = useState<Project | null>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

    // Only offer categories that actually contain projects.
    const categories = (Object.keys(projectConfig) as CategoryKey[]).filter(
        (key) => getProjectsByCategory(key).length > 0,
    );

    const tabs: TabItem<Filter>[] = [
        { value: "all", label: "All", icon: LayoutGrid, count: AllProjects.length },
        ...categories.map((key) => ({
            value: key,
            label: projectConfig[key].title,
            icon: projectConfig[key].icon,
            count: getProjectsByCategory(key).length,
        })),
    ];

    const projects = filter === "all" ? allSorted : getProjectsByCategory(filter);
    const closeModal = useCallback(() => setSelected(null), []);

    return (
        <section id="projects" className="relative section-y overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="aurora-blob top-20 -right-60 size-[30rem] opacity-60" style={{ background: "var(--aurora-1)" }} />
            </div>

            <div className="container-wide">
                <SectionHeading
                    index="02"
                    eyebrow="Selected work"
                    title="Things I've designed"
                    accent="& shipped"
                    description="Production apps, client work and side projects. Open any card for the full story, stack and links."
                />

                <Reveal className="mb-10 flex justify-center md:mb-14" blur={false}>
                    <Tabs items={tabs} value={filter} onChange={setFilter} layoutId="projects-tab" />
                </Reveal>

                <motion.div
                    ref={gridRef}
                    layout
                    className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                visible={gridInView}
                                onOpen={setSelected}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <ProjectModal project={selected} onClose={closeModal} />
        </section>
    );
}
