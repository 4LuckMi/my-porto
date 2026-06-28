import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

// ============================================================
// SectionTitle Component — Consistent section headers
// ============================================================

interface SectionTitleProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  title,
  highlight,
  subtitle,
  align = 'center',
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Accent line */}
        <div
          className={cn(
            'flex items-center gap-3 mb-4',
            align === 'center' ? 'justify-center' : 'justify-start'
          )}
        >
          <span className="h-px w-12 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
            {highlight}
          </span>
          <span className="h-px w-12 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" />
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}
        </h2>

        {subtitle && (
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
