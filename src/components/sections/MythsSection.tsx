import { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, ChevronDown } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { mythsFacts } from '../../data/myths';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

const categories = [...new Set(mythsFacts.map((m) => m.category))];

export function MythsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const { isDark } = useTheme();

  const filtered = selectedCategory
    ? mythsFacts.filter((m) => m.category === selectedCategory)
    : mythsFacts;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    trackFeatureUse('myth-reveal');
  };

  return (
    <section id="myths" className="section-padding relative" aria-label="Myths vs Facts">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-civic-amber mb-3 tracking-wider uppercase">Fact Check</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Myth vs <span className="text-gradient-amber">Fact</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Don't let misinformation keep you from voting. Tap any card to reveal the truth.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter by category">
            {[null, ...categories].map((cat) => (
              <button
                key={cat ?? 'all'}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-civic-amber/20 text-civic-amber border border-civic-amber/30'
                    : isDark
                      ? 'glass-light text-slate-400 hover:text-white hover:bg-white/5'
                      : 'bg-white/50 text-slate-500 hover:text-slate-800 hover:bg-white/70 border border-black/5'
                }`}
                aria-pressed={selectedCategory === cat}
              >
                {cat || 'All'}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item, index) => {
            const isRevealed = revealedIds.has(item.id);
            return (
              <ScrollReveal key={item.id} delay={index * 60}>
                <GlassCard
                  className="p-5 cursor-pointer"
                  onClick={() => toggleReveal(item.id)}
                  role="button"
                  tabIndex={0}
                  ariaLabel={`${isRevealed ? 'Hide' : 'Reveal'} fact for: ${item.myth}`}
                  glow={isRevealed ? 'emerald' : 'none'}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                      isRevealed ? 'bg-tricolor-green/20' : 'bg-civic-rose/10'
                    }`}>
                      {isRevealed ? (
                        <CheckCircle2 className="w-4 h-4 text-tricolor-green" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-civic-rose" />
                      )}
                    </div>
                    <span className={`text-xs font-medium uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{item.category}</span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm font-medium text-civic-rose/90 line-through decoration-civic-rose/30">
                      {item.myth}
                    </p>
                  </div>

                  {isRevealed ? (
                    <div className="animate-fade-in">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-4 h-4 text-tricolor-green" />
                        <span className="text-xs font-semibold text-tricolor-green uppercase tracking-wider">Fact</span>
                      </div>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{item.fact}</p>
                      <p className={`text-xs mt-3 italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Source: {item.source}</p>
                    </div>
                  ) : (
                    <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      <ChevronDown className="w-3 h-3" />
                      Tap to reveal the truth
                    </div>
                  )}
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
