import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Calendar, Github, X } from "lucide-react";
import type { Project } from "@/types/index";
import Button from "@/components/ui/Button";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/** Detail view; its hero image is shared with the card so it morphs into place. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const date = project
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "numeric",
      }).format(project.createdAt)
    : "";

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          key={project.id}
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
        >
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[1.75rem] border border-border bg-card shadow-float sm:rounded-[1.75rem]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
            transition={{ duration: 0.3 }}
          >
            <div
              data-lenis-prevent
              className="overflow-y-auto overscroll-contain"
            >
              <motion.div
                layoutId={`project-image-${project.id}`}
                style={{ borderRadius: 0 }}
                className="relative aspect-[16/9] overflow-hidden bg-background-secondary"
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="size-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-card to-transparent" />
              </motion.div>

              <motion.div
                className="flex flex-col gap-6 p-6 sm:p-8"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.15 }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">{project.type}</span>
                    <span className="chip">
                      <Calendar className="size-3" />
                      {date}
                    </span>
                  </div>
                  <h3 id="project-modal-title" className="display-sm">
                    {project.title}
                  </h3>
                </div>

                <p className="body-md">
                  {project.longDescription || project.description}
                </p>

                <div className="flex flex-col gap-3">
                  <span className="eyebrow">Built with</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      iconRight={<ArrowUpRight className="size-4" />}
                    >
                      Visit live site
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      href={project.githubUrl}
                      variant="secondary"
                      icon={<Github className="size-4" />}
                    >
                      Source code
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-transform duration-300 hover:scale-105 hover:rotate-90"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
