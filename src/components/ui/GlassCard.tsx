import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'blue' | 'cyan' | 'emerald' | 'none';
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

export function GlassCard({ children, className = '', hover = true, glow = 'none', onClick, role, tabIndex, ariaLabel }: GlassCardProps) {
  const glowClass = glow === 'blue' ? 'glow-blue' : glow === 'cyan' ? 'glow-cyan' : glow === 'emerald' ? 'glow-emerald' : '';
  const hoverClass = hover ? 'glass-card' : 'glass-panel';

  return (
    <div
      className={`${hoverClass} ${glowClass} ${className}`}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
    >
      {children}
    </div>
  );
}
