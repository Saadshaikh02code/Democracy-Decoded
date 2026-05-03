import { useState, useEffect } from 'react';
import { Menu, X, Vote, User, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

const navLinks = [
  { href: '#timeline', label: 'Timeline' },
  { href: '#myths', label: 'Myths vs Facts' },
  { href: '#checklist', label: 'Checklist' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#readiness', label: 'Readiness' },
  { href: '#stats', label: 'Statistics' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNavClick = (label: string) => {
    setMobileOpen(false);
    trackFeatureUse(`nav-${label.toLowerCase()}`);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group" aria-label="DemocracyDecoded home">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tricolor-saffron via-white to-tricolor-green flex items-center justify-center group-hover:shadow-lg group-hover:shadow-saffron-500/20 transition-shadow">
              <Vote className="w-4 h-4 text-tricolor-navy" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              <span className="text-tricolor-saffron">Democracy</span>
              <span className="text-gradient-india">Decoded</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.label)}
                className={`px-3 py-2 text-sm rounded-lg transition-all ${
                  isDark
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => { toggleTheme(); trackFeatureUse('theme-toggle'); }}
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-white/5'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'
              }`}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                  isDark ? 'bg-white/5' : 'bg-black/5'
                }`}>
                  <User className="w-4 h-4 text-tricolor-saffron" />
                  <span className={`text-sm max-w-[120px] truncate ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}>{user.email}</span>
                </div>
                <button
                  onClick={signOut}
                  className={`p-2 rounded-lg transition-all ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'
                  }`}
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <a
                href="#auth"
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-tricolor-saffron to-tricolor-green rounded-lg hover:opacity-90 transition-opacity"
              >
                Sign In
              </a>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => { toggleTheme(); trackFeatureUse('theme-toggle'); }}
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-white/5'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'
              }`}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-white/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-panel mx-4 mb-4 p-4 animate-slide-down" role="menu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.label)}
              className={`block px-3 py-2.5 rounded-lg transition-all ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-white/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
              role="menuitem"
            >
              {link.label}
            </a>
          ))}
          <div className={`border-t mt-2 pt-2 ${isDark ? 'border-white/5' : 'border-black/5'}`}>
            {user ? (
              <button
                onClick={() => { signOut(); setMobileOpen(false); }}
                className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-lg transition-all ${
                  isDark
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
                }`}
                role="menuitem"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <a
                href="#auth"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg transition-all ${
                  isDark ? 'text-civic-blue' : 'text-tricolor-saffron'
                }`}
                role="menuitem"
              >
                Sign In
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
