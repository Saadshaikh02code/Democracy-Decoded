import { useTheme } from './useTheme';

export function useThemeClasses() {
  const { isDark } = useTheme();

  return {
    isDark,
    text: {
      primary: isDark ? 'text-white' : 'text-slate-900',
      secondary: isDark ? 'text-slate-300' : 'text-slate-600',
      muted: isDark ? 'text-slate-400' : 'text-slate-500',
      dimmed: isDark ? 'text-slate-500' : 'text-slate-400',
    },
    bg: {
      subtle: isDark ? 'bg-white/5' : 'bg-black/5',
      muted: isDark ? 'bg-navy-700' : 'bg-slate-200',
      input: isDark ? 'bg-white/5' : 'bg-white/70',
    },
    border: {
      subtle: isDark ? 'border-white/5' : 'border-black/5',
      muted: isDark ? 'border-white/10' : 'border-black/8',
    },
    hover: {
      subtle: isDark ? 'hover:bg-white/5' : 'hover:bg-black/5',
    },
  };
}
