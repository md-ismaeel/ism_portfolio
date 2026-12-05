import { forwardRef } from "react";
import { motion } from "motion/react";
import type { Skill } from "@/types/index";
import { getSkillLevelInfo } from "@/data/skills";
import { trackSpotlight } from "@/hooks/use-pointer-effects";
import { isMonochromeIcon } from "@/lib/icons";
import { cn } from "@/lib/clsx/cn";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface SkillTileProps {
  skill: Skill;
  index: number;
  /** Plays the entrance once the grid has scrolled into view. */
  visible: boolean;
}

/** Skill tile with a cursor spotlight and an animated proficiency bar. */
export const SkillTile = forwardRef<HTMLDivElement, SkillTileProps>(
  ({ skill, index, visible }, ref) => {
    const level = getSkillLevelInfo(skill.level);

    return (
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(6px)" }}
        animate={
          visible
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : undefined
        }
        exit={{
          opacity: 0,
          scale: 0.94,
          filter: "blur(6px)",
          transition: { duration: 0.25 },
        }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: index * 0.05 }}
        onPointerMove={trackSpotlight}
        className="spotlight card-modern group flex flex-col gap-5 rounded-2xl p-5"
      >
        <div className="relative z-10 flex items-start justify-between">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-background-secondary transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:-rotate-6">
            <span
              className={cn(
                "size-6 [&>svg]:size-full",
                isMonochromeIcon(skill.icon) && "dark:invert",
              )}
              dangerouslySetInnerHTML={{ __html: skill.icon ?? "" }}
            />
          </span>
          <span className="font-mono text-xs text-foreground-muted tabular-nums">
            {skill.level}%
          </span>
        </div>

        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {skill.name}
            </h3>
            <span className="eyebrow text-[0.62rem]">{level.label}</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/8">
            <motion.div
              className="h-full rounded-full bg-linear-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={visible ? { width: `${skill.level}%` } : undefined}
              transition={{
                duration: 1.4,
                ease: EASE_OUT_EXPO,
                delay: 0.25 + index * 0.05,
              }}
            />
          </div>
        </div>
      </motion.div>
    );
  },
);

SkillTile.displayName = "SkillTile";
