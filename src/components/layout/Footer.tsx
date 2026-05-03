import { Vote, Heart, ExternalLink } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`relative z-10 border-t ${isDark ? 'border-white/5' : 'border-black/5'}`} role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tricolor-saffron via-white to-tricolor-green flex items-center justify-center">
                <Vote className="w-4 h-4 text-tricolor-navy" />
              </div>
              <span className="font-bold">
                <span className="text-tricolor-saffron">Democracy</span>
                <span className="text-gradient-india">Decoded</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Making civic education accessible, engaging, and AI-powered for every Indian voter.
            </p>
          </div>

          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Resources</h4>
            <ul className="space-y-2">
              {[
                { label: 'Election Commission of India', url: 'https://eci.gov.in' },
                { label: 'National Voter Service Portal', url: 'https://nvsp.in' },
                { label: 'Voter Helpline App', url: 'https://voterportal.eci.gov.in' },
              ].map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-sm transition-colors flex items-center gap-1 ${
                      isDark ? 'text-slate-400 hover:text-tricolor-saffron' : 'text-slate-500 hover:text-tricolor-saffron'
                    }`}
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Built With</h4>
            <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <li>React + TypeScript</li>
              <li>Supabase (Auth + Database)</li>
              <li>Google Gemini AI</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>

        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${isDark ? 'border-white/5' : 'border-black/5'}`}>
          <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Built for Hack2Skill PromptWars. Not affiliated with the Election Commission of India.
          </p>
          <p className={`text-xs flex items-center gap-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Made with <Heart className="w-3 h-3 text-tricolor-saffron" /> for Indian democracy
          </p>
        </div>
      </div>
    </footer>
  );
}
