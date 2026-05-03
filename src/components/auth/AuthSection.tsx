import { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

export function AuthSection() {
  const { user, signUp, signIn, signOut, profile } = useAuth();
  const { isDark } = useTheme();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        await signUp(email, password, fullName);
        trackFeatureUse('auth-signup');
      } else {
        await signIn(email, password);
        trackFeatureUse('auth-signin');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    const readinessScore = profile?.readiness_score ?? 0;
    const checklistProgress = profile?.checklist_progress ?? {};
    const completedItems = Object.values(checklistProgress).filter(Boolean).length;

    return (
      <section id="auth" className="section-padding relative" aria-label="Your profile">
        <div className="max-w-lg mx-auto">
          <ScrollReveal>
            <GlassCard className="p-8" glow="blue">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-tricolor-saffron to-tricolor-green flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Welcome Back</h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{user.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className={`p-4 rounded-xl text-center ${isDark ? 'bg-white/5' : 'bg-black/3'}`}>
                  <p className="text-2xl font-bold text-tricolor-saffron">{readinessScore}%</p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Readiness Score</p>
                </div>
                <div className={`p-4 rounded-xl text-center ${isDark ? 'bg-white/5' : 'bg-black/3'}`}>
                  <p className="text-2xl font-bold text-tricolor-green">{completedItems}</p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Checklist Done</p>
                </div>
              </div>

              {profile?.badges && (profile.badges as { name: string }[]).length > 0 && (
                <div className="mb-6">
                  <p className={`text-xs mb-2 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Badges Earned</p>
                  <div className="flex flex-wrap gap-2">
                    {(profile.badges as { name: string; icon: string }[]).map((badge, i) => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-tricolor-saffron/10 text-tricolor-saffron badge-glow">
                        {badge.icon} {badge.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={signOut}
                className={`w-full py-2.5 text-sm rounded-xl transition-all ${
                  isDark
                    ? 'text-slate-400 hover:text-white glass-light'
                    : 'text-slate-500 hover:text-slate-800 bg-white/50 border border-black/5'
                }`}
              >
                Sign Out
              </button>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section id="auth" className="section-padding relative" aria-label="Sign in or register">
      <div className="max-w-md mx-auto">
        <ScrollReveal>
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">Join Us</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Save Your <span className="text-gradient-tricolor">Progress</span>
            </h2>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Sign in to track your voter readiness, save quiz scores, and earn badges.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <GlassCard className="p-6" hover={false}>
            <div className={`flex gap-2 mb-6 p-1 rounded-xl ${isDark ? 'bg-white/5' : 'bg-black/3'}`}>
              <button
                onClick={() => { setIsSignUp(false); setError(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  !isSignUp ? 'bg-tricolor-saffron/20 text-tricolor-saffron' : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
                aria-pressed={!isSignUp}
              >
                Sign In
              </button>
              <button
                onClick={() => { setIsSignUp(true); setError(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  isSignUp ? 'bg-tricolor-saffron/20 text-tricolor-saffron' : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
                aria-pressed={isSignUp}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label htmlFor="fullName" className={`block text-xs mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Full Name</label>
                  <div className="relative">
                    <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-tricolor-saffron/50 transition-all ${
                        isDark
                          ? 'bg-white/5 border-white/10 text-white'
                          : 'bg-white/70 border-black/8 text-slate-900'
                      }`}
                      placeholder="Enter your name"
                      required={isSignUp}
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className={`block text-xs mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Email</label>
                <div className="relative">
                  <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-tricolor-saffron/50 transition-all ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-white'
                        : 'bg-white/70 border-black/8 text-slate-900'
                    }`}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className={`block text-xs mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Password</label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-tricolor-saffron/50 transition-all ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-white'
                        : 'bg-white/70 border-black/8 text-slate-900'
                    }`}
                    placeholder="Min 6 characters"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-civic-rose animate-fade-in" role="alert">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-tricolor-saffron to-tricolor-green text-white font-medium rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {isSignUp ? 'Create Account' : 'Sign In'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
