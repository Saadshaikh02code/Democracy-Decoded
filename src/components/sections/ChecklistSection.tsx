import { useState, useEffect, useCallback } from 'react';
import { CheckSquare, Square, ClipboardCheck, Award } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { checklistItems } from '../../data/checklist';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

const categoryLabels: Record<string, string> = {
  registration: 'Registration',
  documents: 'Documents',
  knowledge: 'Knowledge',
  logistics: 'Logistics',
};

const categoryColors: Record<string, string> = {
  registration: 'text-tricolor-saffron',
  documents: 'text-civic-cyan',
  knowledge: 'text-tricolor-green',
  logistics: 'text-civic-amber',
};

const priorityColors: Record<string, string> = {
  high: 'bg-civic-rose/10 text-civic-rose',
  medium: 'bg-civic-amber/10 text-civic-amber',
  low: 'bg-tricolor-green/10 text-tricolor-green',
};

export function ChecklistSection() {
  const { user, profile, updateProfile } = useAuth();
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const { isDark } = useTheme();

  useEffect(() => {
    if (profile?.checklist_progress) {
      setChecked(profile.checklist_progress as Record<string, boolean>);
    }
  }, [profile]);

  const toggleItem = useCallback(async (id: string) => {
    const newChecked = { ...checked, [id]: !checked[id] };
    setChecked(newChecked);
    trackFeatureUse('checklist-toggle');

    if (user) {
      await updateProfile({ checklist_progress: newChecked });
    }
  }, [checked, user, updateProfile]);

  const completedCount = Object.values(checked).filter(Boolean).length;
  const totalCount = checklistItems.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const grouped = checklistItems.reduce<Record<string, typeof checklistItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <section id="checklist" className="section-padding relative" aria-label="Voter checklist">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-green mb-3 tracking-wider uppercase">Be Prepared</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Voter <span className="text-gradient-tricolor">Checklist</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Track your progress and make sure you're ready to vote on election day.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <GlassCard className="p-6 mb-8" hover={false} glow="emerald">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="w-5 h-5 text-tricolor-green" />
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Your Progress</span>
              </div>
              <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{completedCount}/{totalCount} completed</span>
            </div>
            <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-slate-200'}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-tricolor-saffron via-tricolor-green to-tricolor-green transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${completedCount} of ${totalCount} items completed`}
              />
            </div>
            {progress === 100 && (
              <div className="mt-3 flex items-center gap-2 text-tricolor-green animate-fade-in">
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">You're voter ready!</span>
              </div>
            )}
          </GlassCard>
        </ScrollReveal>

        {Object.entries(grouped).map(([category, items], catIndex) => (
          <ScrollReveal key={category} delay={catIndex * 100}>
            <div className="mb-8">
              <h3 className={`text-lg font-semibold mb-4 ${categoryColors[category]}`}>
                {categoryLabels[category]}
              </h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <GlassCard
                    key={item.id}
                    className="p-4 cursor-pointer"
                    onClick={() => toggleItem(item.id)}
                    role="checkbox"
                    tabIndex={0}
                    ariaLabel={`${item.title} - ${checked[item.id] ? 'completed' : 'not completed'}`}
                    aria-checked={checked[item.id] ?? false}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {checked[item.id] ? (
                          <CheckSquare className="w-5 h-5 text-tricolor-green" />
                        ) : (
                          <Square className={`w-5 h-5 ${isDark ? 'text-slate-500' : 'text-slate-300'}`} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className={`text-sm font-medium ${
                            checked[item.id]
                              ? isDark ? 'text-slate-500 line-through' : 'text-slate-400 line-through'
                              : isDark ? 'text-white' : 'text-slate-900'
                          }`}>
                            {item.title}
                          </p>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${priorityColors[item.priority]}`}>
                            {item.priority}
                          </span>
                        </div>
                        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
