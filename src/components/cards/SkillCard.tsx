// components/cards/SkillCard.tsx
import { type Skill } from '@/types/index';
import { motion, AnimatePresence } from 'motion/react';
import { categoryConfig } from '@/data/skills';
import type { JSX } from 'react';

interface SkillCategoryCardProps {
  category: keyof typeof categoryConfig;
  skills: Skill[];
}

export const SkillCategoryCard = ({ category, skills }: SkillCategoryCardProps): JSX.Element => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={category}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'var(--card)',
          border: '1px solid var(--card-border)',
          borderRadius: '1rem',
          padding: '1.5rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <motion.div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
          variants={{ visible: { transition: { staggerChildren: 0.055 } }, hidden: {} }}
          initial="hidden"
          animate="visible"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, scale: 0.85, y: 12 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
              }}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                width: "6.5rem",
                padding: '1rem 1.25rem',
                background: 'linear-gradient(135deg, rgba(66,133,244,0.12), rgba(6,182,212,0.12))',
                border: '1px solid rgba(66,133,244,0.3)',
                borderRadius: '1rem',
                boxShadow: '0 4px 20px rgba(66,133,244,0.15)',
                minWidth: '80px',
              }}
            >
              <div
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(66,133,244,0.1)',
                }}
                dangerouslySetInnerHTML={{ __html: skill.icon || '' }}
                className="[&>svg]:w-5 [&>svg]:h-5"
              />
              <span style={{
                fontSize: '0.6875rem',
                lineHeight: 1.3,
                textAlign: 'center',
                color: 'var(--foreground)',
                fontWeight: 600,
                whiteSpace: 'nowrap',
              }}>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};