import { useRef, useState } from "react"
import { useInView } from "motion/react"
import { categoryConfig, getSkillsByCategory } from "@/data/skills"
import { SkillCategoryCard } from "@/components/cards/SkillCard"
import type { JSX } from "react"
import { textReveal, textBlurIn, staggerContainer, scaleIn, staggerFastContainer, motion } from "@/motion/motion"
import { BackgroundBlobs } from "@/components/effects/BackgroundBlobs"
import { SkillCategoryButton } from "@/components/ui/SkillCategoryButton"
import { cn } from "@/lib/clsx/cn"

type CategoryKey = keyof typeof categoryConfig

export default function Skills(): JSX.Element {
  const categories = Object.keys(categoryConfig) as CategoryKey[]
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>(categories[0])

  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.3 })

  return (
    <section className="bg-mesh section-y relative overflow-hidden">
      <BackgroundBlobs opacity="normal" blur="normal" />

      {/* Heading */}
      <motion.div
        ref={headerRef}
        className="text-center mb-12 relative z-10"
        variants={staggerContainer}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        <motion.div variants={textBlurIn}>
          <h2 className={cn('display-md', 'gradient-text mb-3')}>Skills & Expertise</h2>
        </motion.div>
        <motion.p
          className="body-lg text-foreground-secondary max-w-2xl mx-auto px-4"
          variants={textReveal}
        >
          Explore my technical proficiencies across different domains
        </motion.p>
      </motion.div>

      {/* Category Buttons */}
      <motion.div
        className="w-full flex flex-col md:flex-row justify-center gap-3 mb-10 relative z-10 px-4"
        variants={staggerFastContainer}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        {categories.map((category, index) => (
          <motion.div
            key={category}
            variants={scaleIn}
            custom={index}
            whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 17 } }}
            whileTap={{ scale: 0.95, transition: { type: "spring", stiffness: 500, damping: 20 } }}
          >
            <SkillCategoryButton
              category={category}
              isSelected={selectedCategory === category}
              onClick={setSelectedCategory}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Card */}
      <div className="container-wide relative z-10">
        <div className="max-w-208 mx-auto">
          <SkillCategoryCard
            category={selectedCategory}
            skills={getSkillsByCategory(selectedCategory)}
          />
        </div>
      </div>

      {/* Decorative blobs */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background/40 pointer-events-none" />
    </section>
  )
}