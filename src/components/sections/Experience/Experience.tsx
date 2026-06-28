import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Laptop, Calendar } from 'lucide-react';
import { SectionTitle, Badge } from '../../ui';
import { EXPERIENCES } from '../../../data/experience';
import type { Experience } from '../../../types';
import { cn } from '../../../utils/cn';

// ============================================================
// Experience Section — Vertical timeline
// ============================================================

const typeConfig: Record<Experience['type'], { icon: React.ReactNode; color: string; label: string }> = {
  work: {
    icon: <Briefcase size={16} />,
    color: 'bg-violet-500',
    label: 'Work',
  },
  education: {
    icon: <GraduationCap size={16} />,
    color: 'bg-cyan-500',
    label: 'Education',
  },
  freelance: {
    icon: <Laptop size={16} />,
    color: 'bg-emerald-500',
    label: 'Freelance',
  },
};

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial from-cyan-950/10 via-transparent to-transparent pointer-events-none" />

      <div className="container-max relative">
        <SectionTitle
          title="Experience"
          highlight="My Journey"
          subtitle="A timeline of my professional journey and education."
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent -translate-x-1/2" />

          {EXPERIENCES.map((exp, index) => {
            const config = typeConfig[exp.type];
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={cn(
                  'relative flex gap-6 md:gap-0 mb-12',
                  'md:items-start',
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                )}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg',
                      config.color
                    )}
                  >
                    {config.icon}
                  </div>
                </div>

                {/* Card — offset to alternate sides */}
                <div
                  className={cn(
                    'ml-14 md:ml-0 w-full md:w-[calc(50%-3rem)]',
                    isLeft ? 'md:mr-[calc(50%+3rem)]' : 'md:ml-[calc(50%+3rem)]'
                  )}
                >
                  <div className="glass-card rounded-2xl p-5 hover:border-violet-500/20 transition-all duration-300">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display font-bold text-white text-base md:text-lg leading-tight">
                          {exp.role}
                        </h3>
                        <p className="text-violet-400 font-medium text-sm">{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                          <Calendar size={12} />
                          {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                        </div>
                        {exp.current && (
                          <span className="flex items-center gap-1 text-emerald-400 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm mb-3 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.slice(0, 3).map((r) => (
                        <li key={r} className="flex items-start gap-2 text-slate-400 text-xs">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((tech) => (
                        <Badge key={tech} variant="default" size="sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
