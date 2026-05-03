import { useState, useEffect, useMemo } from 'react';
import { Target, Award, TrendingUp, Lightbulb, CheckCircle2, Star, Zap } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { checklistItems } from '../../data/checklist';

interface BadgeData {
  id: string;
  name: string;
  description: string;
  icon: string;
  threshold: number;
  type: 'checklist' | 'quiz' | 'streak';
}

const BADGES: BadgeData[] = [
  { id: 'b1', name: 'First Step', description: 'Completed your first checklist item', icon: 'Zap', threshold: 1, type: 'checklist' },
  { id: 'b2', name: 'Halfway There', description: 'Completed 50% of the checklist', icon: 'TrendingUp', threshold: 0.5, type: 'checklist' },
  { id: 'b3', name: 'Voter Ready', description: 'Completed the entire checklist', icon: 'CheckCircle2', threshold: 1, type: 'checklist' },
  { id: 'b4', name: 'Quiz Starter', description: 'Took the civic quiz', icon: 'Star', threshold: 1, type: 'quiz' },
  { id: 'b5', name: 'Civic Scholar', description: 'Scored 80%+ on the quiz', icon: 'Award', threshold: 0.8, type: 'quiz' },
  { id: 'b6', name: 'Democracy Champion', description: 'Scored 100% on the quiz', icon: 'Target', threshold: 1, type: 'quiz' },
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, TrendingUp, CheckCircle2, Star, Award, Target,
};

const RECOMMENDATIONS = [
  { condition: (c: number, _q: number) => c < 0.3, text: 'Start by checking your voter registration status and gathering required documents.' },
  { condition: (c: number, _q: number) => c >= 0.3 && c < 0.6, text: 'Good progress! Research your constituency candidates and their backgrounds.' },
  { condition: (c: number, _q: number) => c >= 0.6 && c < 1, text: 'Almost there! Find your polling station and plan your voting day route.' },
  { condition: (c: number, q: number) => c >= 1 && q < 0.5, text: 'Checklist complete! Take the civic quiz to test your election knowledge.' },
  { condition: (c: number, q: number) => c >= 1 && q >= 0.5 && q < 0.8, text: 'Great work! Review the myths section to ensure you have accurate information.' },
  { condition: (c: number, q: number) => c >= 1 && q >= 0.8, text: 'You are fully voter-ready! Share this platform with first-time voters you know.' },
];

export function ReadinessSection() {
  const { user, profile } = useAuth();
  const { isDark } = useTheme();
  const [animatedScore, setAnimatedScore] = useState(0);

  const checklistProgress = profile?.checklist_progress ?? {};
  const completedCount = Object.values(checklistProgress).filter(Boolean).length;
  const checklistRatio = checklistItems.length > 0 ? completedCount / checklistItems.length : 0;
  const quizScore = (profile?.readiness_score ?? 0) / 100;
  const overallScore = Math.round((checklistRatio * 60 + quizScore * 40));

  useEffect(() => {
    let start = 0;
    const end = overallScore;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [overallScore]);

  const earnedBadges = useMemo(() => {
    const earned: BadgeData[] = [];
    for (const badge of BADGES) {
      if (badge.type === 'checklist' && checklistRatio >= badge.threshold) earned.push(badge);
      if (badge.type === 'quiz' && quizScore >= badge.threshold) earned.push(badge);
    }
    return earned;
  }, [checklistRatio, quizScore]);

  const recommendation = RECOMMENDATIONS.find((r) => r.condition(checklistRatio, quizScore))?.text ?? 'Start your voter journey by completing the checklist.';

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const scoreColor = overallScore >= 80
    ? isDark ? '#10b981' : '#059669'
    : overallScore >= 50
      ? isDark ? '#f59e0b' : '#d97706'
      : isDark ? '#f43f5e' : '#e11d48';

  return (
    <section id="readiness" className="section-padding relative" aria-label="Voter readiness score">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">Your Journey</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Voter <span className="text-gradient-tricolor">Readiness</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Track your preparation and earn badges as you get ready to vote.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Score Ring */}
          <ScrollReveal>
            <GlassCard className="p-8 text-center" hover={false} glow="blue">
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-40 h-40 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                  <circle
                    cx="60" cy="60" r="54" fill="none"
                    className={isDark ? 'stroke-navy-700' : 'stroke-slate-200'}
                    strokeWidth="8"
                  />
                  <circle
                    cx="60" cy="60" r="54" fill="none"
                    stroke={scoreColor}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold" style={{ color: scoreColor }}>{animatedScore}</span>
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>out of 100</span>
                </div>
              </div>

              <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {overallScore >= 80 ? 'Voter Ready!' : overallScore >= 50 ? 'Getting There' : 'Just Starting'}
              </h3>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {overallScore >= 80 ? 'You are well prepared for election day.' :
                 overallScore >= 50 ? 'Keep going, you are making great progress.' :
                 'Complete the checklist and quiz to improve your score.'}
              </p>

              {!user && (
                <p className="text-xs text-tricolor-saffron mt-3">Sign in to save your progress</p>
              )}
            </GlassCard>
          </ScrollReveal>

          {/* Recommendations + Breakdown */}
          <div className="space-y-4">
            <ScrollReveal delay={100}>
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-tricolor-saffron" />
                  <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>AI Recommendation</h3>
                </div>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {recommendation}
                </p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <GlassCard className="p-6" hover={false}>
                <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Score Breakdown</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Checklist ({completedCount}/{checklistItems.length})</span>
                      <span className="text-tricolor-saffron">{Math.round(checklistRatio * 100)}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-slate-200'}`}>
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-tricolor-saffron to-tricolor-green transition-all duration-700"
                        style={{ width: `${checklistRatio * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Quiz Score</span>
                      <span className="text-civic-blue">{Math.round(quizScore * 100)}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-slate-200'}`}>
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-civic-blue to-civic-cyan transition-all duration-700"
                        style={{ width: `${quizScore * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>

        {/* Badges */}
        <ScrollReveal delay={200}>
          <div className="mt-8">
            <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Award className="w-5 h-5 inline mr-2 text-tricolor-saffron" />
              Achievement Badges
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {BADGES.map((badge) => {
                const isEarned = earnedBadges.some((e) => e.id === badge.id);
                const Icon = iconMap[badge.icon] || Star;
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl text-center transition-all ${
                      isEarned
                        ? `glass-card badge-glow cursor-default ${isDark ? '' : 'bg-white/60'}`
                        : `${isDark ? 'bg-navy-800/30 opacity-40' : 'bg-slate-100/60 opacity-40'} rounded-xl`
                    }`}
                    role="status"
                    aria-label={`${badge.name}: ${isEarned ? 'earned' : 'not yet earned'}`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${
                      isEarned
                        ? 'text-tricolor-saffron'
                        : isDark ? 'text-slate-600' : 'text-slate-300'
                    }`} />
                    <p className={`text-xs font-medium ${
                      isEarned
                        ? isDark ? 'text-white' : 'text-slate-800'
                        : isDark ? 'text-slate-600' : 'text-slate-400'
                    }`}>{badge.name}</p>
                    <p className={`text-[10px] mt-0.5 ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}>{badge.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
