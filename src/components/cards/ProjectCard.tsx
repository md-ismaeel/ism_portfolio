import { forwardRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Maximize2, Sparkles } from "lucide-react";
import type { Project } from "@/types/index";
import { trackSpotlight, useTilt } from "@/hooks/use-pointer-effects";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface ProjectCardProps {
  project: Project;
  index: number;
  visible: boolean;
  onOpen: (project: Project) => void;
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(
  ({ project, index, visible, onOpen }, ref) => {
    const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt(4);
    const [imageError, setImageError] = useState(false);

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      onPointerMove(e);
      trackSpotlight(e);
    };

    const visibleTechs = project.technologies.slice(0, 3);
    const remaining = project.technologies.length - visibleTechs.length;

    return (
      <motion.article
        ref={ref}
        layout
        className="perspective-[1400px]"
        initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
        animate={
          visible ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined
        }
        exit={{
          opacity: 0,
          scale: 0.95,
          filter: "blur(6px)",
          transition: { duration: 0.25 },
        }}
        transition={{
          duration: 0.9,
          ease: EASE_OUT_EXPO,
          delay: (index % 3) * 0.08,
        }}
      >
        <motion.div
          style={{ rotateX, rotateY }}
          onPointerMove={handlePointerMove}
          onPointerLeave={onPointerLeave}
          className="spotlight card-modern group flex h-full flex-col gap-5 rounded-3xl p-3"
        >
          {/* Preview */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`Open details for ${project.title}`}
            className="relative z-10 block text-left"
          >
            <motion.div
              layoutId={`project-image-${project.id}`}
              style={{ borderRadius: 16 }}
              className="relative aspect-[16/10] overflow-hidden bg-background-secondary"
            >
              {!imageError ? (
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="size-full object-cover object-top transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-linear-to-br from-primary/20 to-accent/20">
                  <span className="heading-sm">{project.title}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />

              <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 scale-75 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black opacity-0 shadow-float transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
                <Maximize2 className="size-3.5" />
                View details
              </span>

              {project.featured && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[0.7rem] font-medium text-white backdrop-blur-md">
                  <Sparkles className="size-3" />
                  Featured
                </span>
              )}
            </motion.div>
          </button>

          {/* Body */}
          <div className="relative z-10 flex flex-1 flex-col gap-3 px-2 pb-1">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="heading-sm">{project.title}</h3>
              <span className="font-mono text-xs text-foreground-muted">
                {project.createdAt.getFullYear()}
              </span>
            </div>

            <p className="body-md line-clamp-2">{project.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {visibleTechs.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
              {remaining > 0 && (
                <span className="chip text-foreground-muted">+{remaining}</span>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
              <span className="eyebrow text-[0.62rem]">{project.type}</span>
              <div className="flex gap-1.5">
                {project.githubUrl && (
                  <IconLink
                    href={project.githubUrl}
                    label={`${project.title} source code`}
                  >
                    <Github className="size-4" />
                  </IconLink>
                )}
                {project.liveUrl && (
                  <IconLink
                    href={project.liveUrl}
                    label={`${project.title} live site`}
                  >
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover/link:rotate-45" />
                  </IconLink>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.article>
    );
  },
);

ProjectCard.displayName = "ProjectCard";

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group/link flex size-9 items-center justify-center rounded-full border border-border text-foreground-secondary transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
    >
      {children}
    </a>
  );
}
