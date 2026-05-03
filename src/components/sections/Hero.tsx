import { ArrowDown, Sparkles, Vote, Shield, Brain } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTheme } from '../../hooks/useTheme';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className={`absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-[120px] ${
            isDark ? 'bg-tricolor-saffron/10' : 'bg-tricolor-saffron/15'
          } ${prefersReduced ? '' : 'animate-float'}`}
        />
        <div
          className={`absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-[120px] ${
            isDark ? 'bg-tricolor-green/10' : 'bg-tricolor-green/15'
          } ${prefersReduced ? '' : 'animate-float'}`}
          style={{ animationDelay: '2s' }}
        />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] ${
            isDark ? 'bg-civic-blue/5' : 'bg-civic-blue/8'
          } ${prefersReduced ? '' : 'animate-glow-pulse'}`}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="animate-fade-in">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-8 ${
            isDark
              ? 'glass-light text-civic-cyan'
              : 'bg-white/60 backdrop-blur-sm border border-black/5 text-tricolor-saffron'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Civic Education Platform</span>
          </div>
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 animate-slide-up"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-tricolor-saffron">Democracy</span>
          <br />
          <span className="text-gradient-india">Decoded</span>
        </h1>

        <p
          className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          Your AI-powered guide to understanding Indian elections.
          From first-time voter to informed citizen — we make democracy accessible to everyone.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#timeline"
            className="px-8 py-3.5 bg-gradient-to-r from-tricolor-saffron to-tricolor-green text-white font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-tricolor-saffron/20 flex items-center gap-2"
          >
            <Vote className="w-5 h-5" />
            Explore the Journey
          </a>
          <a
            href="#ai-assistant"
            className={`px-8 py-3.5 font-semibold rounded-xl transition-all flex items-center gap-2 ${
              isDark
                ? 'glass text-white hover:bg-white/10'
                : 'bg-white/70 backdrop-blur-sm border border-black/5 text-slate-700 hover:bg-white/90'
            }`}
          >
            <Brain className="w-5 h-5 text-tricolor-saffron" />
            Ask AI Assistant
          </a>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto animate-slide-up"
          style={{ animationDelay: '0.4s' }}
        >
          {[
            { icon: Brain, label: 'AI Civic Assistant', desc: 'Gemini-powered help', color: 'text-tricolor-saffron' },
            { icon: Shield, label: 'Myth Buster', desc: 'Fact-checked info', color: 'text-tricolor-green' },
            { icon: Vote, label: 'Voter Ready', desc: 'Step-by-step guide', color: 'text-civic-blue' },
          ].map((item) => (
            <div key={item.label} className={`rounded-xl p-4 text-center ${
              isDark ? 'glass-light' : 'bg-white/50 backdrop-blur-sm border border-black/5'
            }`}>
              <item.icon className={`w-5 h-5 mx-auto mb-2 ${item.color}`} />
              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-800'}`}>{item.label}</p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#timeline"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-colors ${
          isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'
        } ${prefersReduced ? '' : 'animate-bounce'}`}
        aria-label="Scroll down to explore"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
}
