import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, ArrowRight } from 'lucide-react';
import { SectionTitle, Badge, Button } from '../../ui';
import { PROJECTS, PROJECT_CATEGORIES } from '../../../data/projects';
import type { ProjectCategory } from '../../../types';
import { cn } from '../../../utils/cn';

// ============================================================
// Projects Section — Filterable grid with hover overlay cards
// ============================================================

type FilterCategory = 'All' | ProjectCategory;

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <SectionTitle
          title="Featured Projects"
          highlight="My Work"
          subtitle="A selection of projects I've built — from idea to deployment."
        />

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat as FilterCategory)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeFilter === cat
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/25'
                  : 'glass-card text-slate-400 hover:text-white hover:border-violet-500/30'
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card-hover rounded-2xl overflow-hidden group"
              >
                {/* Project Image / Gradient Header */}
                <div className="relative h-48 bg-gradient-to-br from-violet-900/50 via-slate-800/50 to-cyan-900/30 overflow-hidden">
                  {/* Animated mesh */}
                  <div className="absolute inset-0 opacity-40">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 30% 40%, rgba(124,58,237,0.4) 0%, transparent 50%),
                          radial-gradient(circle at 70% 60%, rgba(6,182,212,0.3) 0%, transparent 50%)`,
                      }}
                    />
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {project.featured && (
                      <Badge variant="violet">⭐ Featured</Badge>
                    )}
                    <Badge variant="default">{project.category}</Badge>
                  </div>

                  <div className="absolute bottom-3 right-3 text-slate-500 text-xs">
                    {project.year}
                  </div>

                  {/* Hover overlay links */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-500 transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 glass-card text-white text-sm rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Code2 size={14} />
                        Code
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <h3 className="font-display font-bold text-white text-lg leading-tight group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 4 && (
                      <Badge variant="default" size="sm">
                        +{project.tags.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            icon={<ArrowRight size={18} />}
            iconPosition="right"
            as="a"
            href="https://github.com/4LuckMi?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
