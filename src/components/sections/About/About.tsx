import { motion } from 'framer-motion';
import { MapPin, Mail, Calendar, Code2 } from 'lucide-react';
import { SectionTitle } from '../../ui';
import { PERSONAL_INFO } from '../../../constants';

// ============================================================
// About Section
// ============================================================

const highlights = [
  { icon: <Code2 size={20} />, label: 'Years of Experience', value: '<1' },
  { icon: <Calendar size={20} />, label: 'Projects Completed', value: '3' },
  { icon: <Mail size={20} />, label: 'Happy Clients', value: '20+' },
  { icon: <MapPin size={20} />, label: 'Location', value: PERSONAL_INFO.location },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <SectionTitle
          title="About Me"
          highlight="Who I Am"
          subtitle="A passionate developer who loves building things that make a difference."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Avatar + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            {/* Avatar placeholder */}
            <div className="relative">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden ring-2 ring-violet-500/30 ring-offset-4 ring-offset-slate-950">
                <div className="w-full h-full bg-gradient-to-br from-violet-600/30 to-cyan-500/30 flex items-center justify-center">
                  <span className="text-6xl font-display font-bold text-gradient">
                    {PERSONAL_INFO.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 blur-2xl -z-10 scale-110" />
            </div>

            {/* Highlight Stats */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 w-full max-w-sm"
            >
              {highlights.map((item) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  className="glass-card rounded-xl p-4 text-center"
                >
                  <div className="text-2xl font-bold font-display text-gradient mb-1">
                    {item.value}
                  </div>
                  <div className="text-slate-500 text-xs">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>

            </div>

            {/* Contact Info Pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm text-slate-300">
                <MapPin size={14} className="text-violet-400" />
                {PERSONAL_INFO.location}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm text-slate-300">
                <Mail size={14} className="text-cyan-400" />
                {PERSONAL_INFO.email}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400">Available for work</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
