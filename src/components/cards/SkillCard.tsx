import { type Skill } from '@/types/index';
import { motion, AnimatePresence } from 'motion/react';
import { categoryConfig } from '@/data/skills';
import type { JSX } from 'react';

interface SkillCategoryCardProps {
  category: keyof typeof categoryConfig;
  skills: Skill[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.82, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const SkillCategoryCard = ({
  category,
  skills,
}: SkillCategoryCardProps): JSX.Element => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={category}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        style={{
          background: 'var(--card)',
          border: '1px solid var(--card-border)',
          borderRadius: '1rem',
          padding: '1.7rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))',
            gap: '0.75rem',
          }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{
                scale: 1.07,
                y: -4,
                boxShadow: '0 8px 24px rgba(66,133,244,0.2)',
                transition: { type: 'spring', stiffness: 320, damping: 18 },
              }}
              whileTap={{
                scale: 0.94,
                transition: { type: 'spring', stiffness: 400, damping: 20 },
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '1rem 0.5rem',
                background:
                  'linear-gradient(135deg, rgba(66,133,244,0.1), rgba(6,182,212,0.1))',
                border: '1px solid rgba(66,133,244,0.25)',
                borderRadius: '0.875rem',
                boxShadow: '0 2px 8px rgba(66,133,244,0.08)',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Shine on hover */}
              <motion.div
                initial={{ opacity: 0, x: '-100%' }}
                whileHover={{ opacity: 1, x: '100%' }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />

              {/* Icon */}
              <motion.div
                whileHover={{
                  scale: 1.18,
                  rotate: [0, -6, 6, 0],
                  transition: { duration: 0.4, ease: 'easeInOut' },
                }}
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '0.625rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(66,133,244,0.1)',
                  flexShrink: 0,
                  position: 'relative',
                  zIndex: 1,
                }}
                dangerouslySetInnerHTML={{ __html: skill.icon ?? '' }}
                className="[&>svg]:w-5 [&>svg]:h-5"
              />

              {/* Label */}
              <span
                style={{
                  fontSize: '0.6875rem',
                  lineHeight: 1.3,
                  textAlign: 'center',
                  color: 'var(--foreground)',
                  fontWeight: 600,
                  position: 'relative',
                  zIndex: 1,
                  wordBreak: 'break-word',
                  width: '100%',
                }}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};