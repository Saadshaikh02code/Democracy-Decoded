import { useState } from 'react';
import { ClipboardList, Calendar, FileText, Megaphone, Vote, BarChart3, Landmark, ChevronDown, ChevronUp } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { timelineEvents } from '../../data/timeline';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ClipboardList, Calendar, FileText, Megaphone, Vote, BarChart3, Landmark,
};

const phaseColors: Record<string, { bg: string; text: string; border: string }> = {
  'pre-election': { bg: 'bg-civic-blue/10', text: 'text-civic-blue', border: 'border-civic-blue/30' },
  'campaign': { bg: 'bg-tricolor-saffron/10', text: 'text-tricolor-saffron', border: 'border-tricolor-saffron/30' },
  'voting': { bg: 'bg-tricolor-green/10', text: 'text-tricolor-green', border: 'border-tricolor-green/30' },
  'results': { bg: 'bg-civic-cyan/10', text: 'text-civic-cyan', border: 'border-civic-cyan/30' },
};

const phaseLabels: Record<string, string> = {
  'pre-election': 'Pre-Election',
  'campaign': 'Campaign',
  'voting': 'Voting',
  'results': 'Results',
};

export function TimelineSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterPhase, setFilterPhase] = useState<string | null>(null);
  const { isDark } = useTheme();

  const filteredEvents = filterPhase
    ? timelineEvents.filter((e) => e.phase === filterPhase)
    : timelineEvents;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    trackFeatureUse('timeline-expand');
  };

  return (
    <section id="timeline" className="section-padding relative" aria-label="Election timeline">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">The Journey</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Election <span className="text-gradient-tricolor">Roadmap</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Follow the complete journey of an Indian general election — from voter roll revision to government formation.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter by phase">
            {[null, 'pre-election', 'campaign', 'voting', 'results'].map((phase) => (
              <button
                key={phase ?? 'all'}
                onClick={() => { setFilterPhase(phase); trackFeatureUse('timeline-filter'); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filterPhase === phase
                    ? 'bg-tricolor-saffron/20 text-tricolor-saffron border border-tricolor-saffron/30'
                    : isDark
                      ? 'glass-light text-slate-400 hover:text-white hover:bg-white/5'
                      : 'bg-white/50 text-slate-500 hover:text-slate-800 hover:bg-white/70 border border-black/5'
                }`}
                aria-pressed={filterPhase === phase}
              >
                {phase ? phaseLabels[phase] : 'All Phases'}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="timeline-line relative">
          {filteredEvents.map((event, index) => {
            const Icon = iconMap[event.icon] || Vote;
            const colors = phaseColors[event.phase];
            const isExpanded = expandedId === event.id;

            return (
              <ScrollReveal key={event.id} delay={index * 80} direction={index % 2 === 0 ? 'left' : 'right'}>
                <div className="flex gap-4 sm:gap-6 mb-8 relative">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full ${colors.bg} ${colors.border} border flex items-center justify-center z-10`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>

                  <GlassCard className="flex-1 p-5" hover={true} glow={isExpanded ? 'blue' : 'none'}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colors.bg} ${colors.text} mb-2`}>
                          {phaseLabels[event.phase]}
                        </span>
                        <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{event.title}</h3>
                      </div>
                      <span className={`text-xs whitespace-nowrap mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{event.date}</span>
                    </div>

                    <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{event.description}</p>

                    {isExpanded && (
                      <div className={`mt-4 pt-4 border-t animate-fade-in ${isDark ? 'border-white/5' : 'border-black/5'}`}>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{event.detail}</p>
                      </div>
                    )}

                    <button
                      onClick={() => toggleExpand(event.id)}
                      className="mt-3 flex items-center gap-1 text-xs text-tricolor-saffron hover:text-tricolor-green transition-colors"
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? `Collapse ${event.title}` : `Expand ${event.title}`}
                    >
                      {isExpanded ? (
                        <>Less detail <ChevronUp className="w-3 h-3" /></>
                      ) : (
                        <>More detail <ChevronDown className="w-3 h-3" /></>
                      )}
                    </button>
                  </GlassCard>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
