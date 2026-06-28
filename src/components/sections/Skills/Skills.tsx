import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, Badge } from '../../ui';
import { SKILLS, SKILL_CATEGORIES } from '../../../data/skills';
import type { SkillCategory } from '../../../types';
import { cn } from '../../../utils/cn';

// ============================================================
// Skills Section — Filterable by category
// ============================================================

const levelColors: Record<string, string> = {
  beginner: 'rose',
  intermediate: 'amber',
  advanced: 'cyan',
  expert: 'violet',
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  const categories = ['All', ...SKILL_CATEGORIES] as const;

  return (
    <section id="skills" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-radial from-violet-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="container-max relative">
        <SectionTitle
          title="Skills & Technologies"
          highlight="Tech Stack"
          subtitle="Tools and technologies I use to bring ideas to life."
        />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as SkillCategory | 'All')}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/25'
                  : 'glass-card text-slate-400 hover:text-white hover:border-violet-500/30'
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 cursor-default group"
            >
              {/* Skill Icon placeholder */}
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600/20 to-cyan-500/20 flex items-center justify-center text-lg font-bold text-white/80 group-hover:from-violet-600/40 group-hover:to-cyan-500/40 transition-all duration-300">
                {skill.name.slice(0, 2)}
              </div>

              <span className="text-sm font-medium text-slate-300 text-center leading-tight">
                {skill.name}
              </span>

              {skill.level && (
                <Badge
                  variant={levelColors[skill.level] as 'violet' | 'cyan' | 'amber' | 'rose'}
                  size="sm"
                >
                  {skill.level}
                </Badge>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
