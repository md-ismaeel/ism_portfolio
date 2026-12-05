import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Calendar } from "lucide-react";
import type { Experience } from "@/types/index";
import { trackSpotlight } from "@/hooks/use-pointer-effects";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const PREVIEW_COUNT = 3;

export function ExperienceCard({
  experience,
  index,
  isExpanded,
  onToggle,
}: ExperienceCardProps) {
  const preview = experience.description.slice(0, PREVIEW_COUNT);
  const extra = experience.description.slice(PREVIEW_COUNT);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: index * 0.05 }}
      onPointerMove={trackSpotlight}
      className="spotlight card-modern rounded-3xl p-6 sm:p-8"
    >
      <div className="relative z-10 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-2">
              <img
                src={experience.logo}
                alt={`${experience.company} logo`}
                loading="lazy"
                className="size-full object-contain"
              />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="heading-sm">{experience.position}</h3>
              <p className="text-sm font-medium text-foreground-secondary">
                {experience.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
            {experience.current && (
              <span className="chip border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400">
                <span className="pulse-dot size-1.5" />
                Current role
              </span>
            )}
            <span className="chip">
              <Calendar className="size-3" />
              {experience.duration}
            </span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="flex flex-col gap-3">
          {preview.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          <AnimatePresence initial={false}>
            {isExpanded &&
              extra.map((item, i) => (
                <motion.li
                  key={item}
                  className="overflow-hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                    delay: i * 0.04,
                  }}
                >
                  <BulletContent>{item}</BulletContent>
                </motion.li>
              ))}
          </AnimatePresence>
        </ul>

        {extra.length > 0 && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
          >
            {isExpanded ? "Show less" : `Show ${extra.length} more`}
            <ArrowDown
              className={cn(
                "size-3.5 transition-transform duration-500 ease-out-expo",
                isExpanded && "rotate-180",
              )}
            />
          </button>
        )}

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 border-t border-border pt-5">
          {experience.technologies.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Bullet({ children }: { children: string }) {
  return (
    <li>
      <BulletContent>{children}</BulletContent>
    </li>
  );
}

function BulletContent({ children }: { children: string }) {
  return (
    <span className="flex gap-3">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-linear-to-br from-primary to-accent" />
      <span className="body-md">{children}</span>
    </span>
  );
}
