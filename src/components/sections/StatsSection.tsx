import { Users, MapPin, Landmark, Flag, UserPlus, Monitor } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { useCountUp } from '../../hooks/useScrollAnimation';
import { useTheme } from '../../hooks/useTheme';
import { civicStats } from '../../data/stats';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, MapPin, Landmark, Flag, UserPlus, Monitor,
};

function StatCard({ stat, index }: { stat: typeof civicStats[0]; index: number }) {
  const { value, ref } = useCountUp(stat.value, 2000);
  const { isDark } = useTheme();
  const Icon = iconMap[stat.icon] || Users;

  return (
    <ScrollReveal delay={index * 100}>
      <GlassCard className="p-6 text-center" glow="blue">
        <Icon className="w-8 h-8 text-tricolor-saffron mx-auto mb-3" />
        <div ref={ref} className={`text-3xl sm:text-4xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {stat.value >= 100 ? Math.round(value).toLocaleString() : value.toFixed(1)}
          <span className="text-tricolor-saffron">{stat.suffix}</span>
        </div>
        <p className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{stat.label}</p>
        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{stat.description}</p>
      </GlassCard>
    </ScrollReveal>
  );
}

export function StatsSection() {
  const { isDark } = useTheme();

  return (
    <section id="stats" className="section-padding relative" aria-label="Civic statistics">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">By The Numbers</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Indian Democracy <span className="text-gradient-tricolor">In Numbers</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              The scale of Indian democracy is staggering. These numbers tell the story.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {civicStats.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
