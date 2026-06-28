import { cn } from '../../../utils/cn';

// ============================================================
// Badge Component — Tech tag / skill label
// ============================================================

type BadgeVariant = 'default' | 'violet' | 'cyan' | 'emerald' | 'rose' | 'amber';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-slate-300 border border-white/10',
  violet: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
  cyan: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
  emerald: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  rose: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
  amber: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
};

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium backdrop-blur-sm',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
